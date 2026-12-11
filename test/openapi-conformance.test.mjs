import assert from "node:assert/strict"
import { readdirSync, readFileSync } from "node:fs"
import { test } from "node:test"
import { parse } from "yaml"

// Lower this when a finding is fixed. It never goes up: a new action must agree with the vendor's document.
const knownFindings = 5

const conformance = JSON.parse(
	readFileSync(new URL("../catalog/openapi-conformance.json", import.meta.url), "utf8"),
)
const servicesDirectory = new URL("../catalog/services/", import.meta.url)
const linked = readdirSync(servicesDirectory)
	.filter((file) => file.endsWith(".yaml"))
	.map((file) => parse(readFileSync(new URL(file, servicesDirectory), "utf8")))
	.filter(
		(definition) =>
			definition.reference?.surfaces?.api?.type === "openapi" &&
			definition.reference.surfaces.api.description !== undefined,
	)

const requestsOf = (definition) => {
	const api = definition.reference.surfaces.api
	return [
		...new Set([
			...(api.check === undefined ? [] : [api.check.request]),
			...(api.actions ?? []).map((action) => action.request),
		]),
	]
}

void test("every service with a linked OpenAPI document has a conformance entry", () => {
	assert.deepEqual(
		linked
			.filter((definition) => conformance[definition.id] === undefined)
			.map((definition) => definition.id),
		[],
	)
})

void test("every credential check and action of those services was checked", () => {
	for (const definition of linked) {
		const entry = conformance[definition.id]
		if (entry === undefined || entry.error !== undefined) {
			continue
		}
		assert.deepEqual(
			requestsOf(definition).filter((request) => entry.operations[request] === undefined),
			[],
			definition.id,
		)
	}
})

void test("findings against the vendors' documents do not grow", () => {
	const findings = linked.flatMap((definition) => {
		const entry = conformance[definition.id]
		if (entry === undefined) {
			return []
		}
		return requestsOf(definition)
			.filter((request) => entry.error !== undefined || entry.operations[request] !== "ok")
			.map((request) => `${definition.id} ${request}`)
	})
	assert.ok(
		findings.length <= knownFindings,
		`${findings.length} findings, at most ${knownFindings} allowed:\n${findings.join("\n")}`,
	)
})
