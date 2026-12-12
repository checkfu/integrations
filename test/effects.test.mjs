import assert from "node:assert/strict"
import { readdirSync, readFileSync } from "node:fs"
import { test } from "node:test"
import { actions, operationEffect } from "@checkfu/integrations/api"
import { toolEffect } from "@checkfu/integrations/connectors"
import { api } from "../dist/generated/api.js"

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8")

void test("an HTTP method decides the effect of an operation", () => {
	for (const method of ["GET", "HEAD", "OPTIONS", "TRACE", "get"]) {
		assert.equal(operationEffect(method), "read", method)
	}
	for (const method of ["POST", "PUT", "PATCH", "QUERY", "CONNECT", "", "x"]) {
		assert.equal(operationEffect(method), "write", method)
	}
	assert.equal(operationEffect("DELETE"), "destructive")
	assert.equal(operationEffect("delete", {}), "destructive")
})

void test("only a documented extension changes the label, never the words of an operation", () => {
	assert.equal(operationEffect("POST", { "x-openai-isConsequential": false }), "read")
	assert.equal(operationEffect("PUT", { "x-openai-isConsequential": false }), "read")
	assert.equal(operationEffect("GET", { "x-openai-isConsequential": true }), "write")
	assert.equal(operationEffect("POST", { "x-openai-isConsequential": true }), "write")
	assert.equal(operationEffect("DELETE", { "x-openai-isConsequential": false }), "destructive")
	// A value that is not a boolean declares nothing.
	assert.equal(operationEffect("POST", { "x-openai-isConsequential": "false" }), "write")
	assert.equal(operationEffect("GET", { "x-openai-isConsequential": 1 }), "read")
	// A search or GraphQL POST stays a write unless declared.
	assert.equal(
		operationEffect("POST", {
			operationId: "searchIssues",
			summary: "Search issues (read-only)",
			description: "This operation is read-only and safe.",
			"x-readonly": true,
			"x-read-only": true,
		}),
		"write",
	)
	for (const operation of [null, undefined, [], "x", 1, { __proto__: null }]) {
		assert.equal(operationEffect("POST", operation), "write")
	}
})

void test("tool annotations follow the specification's defaults on a trusted server", () => {
	const trusted = { trusted: true }
	const effect = (annotations, options = trusted) => toolEffect({ name: "t", annotations }, options)
	assert.equal(effect({ readOnlyHint: true }), "read")
	// destructiveHint is meaningful only when the tool is not read-only.
	assert.equal(effect({ readOnlyHint: true, destructiveHint: true }), "read")
	assert.equal(effect({ destructiveHint: false }), "write")
	assert.equal(effect({ readOnlyHint: false, destructiveHint: false }), "write")
	assert.equal(effect({ readOnlyHint: false }), "destructive")
	assert.equal(effect({ destructiveHint: true }), "destructive")
	assert.equal(effect({ idempotentHint: true, openWorldHint: false }), "destructive")
	assert.equal(effect({}), "destructive")
	assert.equal(effect(undefined), "destructive")
	// Only the boolean the specification names counts.
	assert.equal(effect({ readOnlyHint: "true" }), "destructive")
	assert.equal(effect({ readOnlyHint: 1, destructiveHint: 0 }), "destructive")
	for (const tool of [null, undefined, "x", [], { annotations: null }, { annotations: [] }]) {
		assert.equal(toolEffect(tool, trusted), "destructive")
	}
})

void test("annotations from a server the host does not trust decide nothing", () => {
	for (const annotations of [
		{ readOnlyHint: true },
		{ destructiveHint: false },
		{ readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
		{},
	]) {
		assert.equal(toolEffect({ annotations }), "destructive")
		assert.equal(toolEffect({ annotations }, {}), "destructive")
		assert.equal(toolEffect({ annotations }, { trusted: false }), "destructive")
	}
})

void test("every written-out action and every OpenAPI document in the repository gets a label", () => {
	const counts = { read: 0, write: 0, destructive: 0 }
	let services = 0
	let total = 0
	// The generated definitions are the YAML catalog, already parsed.
	for (const [id, definition] of Object.entries(/** @type {Record<string, any>} */ (api))) {
		const written = definition.api?.actions ?? []
		if (written.length === 0) {
			continue
		}
		services++
		const tools = actions(id)
		assert.equal(tools.length, written.length, id)
		for (const [index, action] of written.entries()) {
			const effect = operationEffect(action.request.split(" ")[0], action)
			assert.equal(tools[index]?.effect, effect, `${id} ${action.name}`)
			counts[effect]++
			total++
		}
	}
	const fixtures = new URL("./fixtures/openapi/", import.meta.url)
	let documents = 0
	for (const file of readdirSync(fixtures)) {
		documents++
		/** @type {any} */
		const document = JSON.parse(read(`./fixtures/openapi/${file}`))
		for (const item of Object.values(document.paths ?? {})) {
			for (const [method, operation] of Object.entries(item ?? {})) {
				counts[operationEffect(method, operation)]++
				total++
			}
		}
	}
	assert.ok(documents >= 3)
	assert.ok(services > 300)
	// On 2026-12-12: 344 read, 32 write and 8 destructive over 322 services.
	assert.equal(counts.read + counts.write + counts.destructive, total)
	assert.ok(counts.read >= 344 && counts.write >= 32 && counts.destructive >= 8)
})
