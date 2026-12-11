import assert from "node:assert/strict"
import { readFileSync, readdirSync } from "node:fs"
import { test } from "node:test"
import slack from "@checkfu/integrations/services/slack"
import { validateDefinition } from "@checkfu/integrations/validate"
import { readDefinition } from "../scripts/catalog-yaml.mjs"

const definitionsPerTest = 64
for (const folder of ["services", "providers"]) {
	const directory = new URL(`../catalog/${folder}/`, import.meta.url)
	const files = readdirSync(directory)
		.filter((file) => file.endsWith(".yaml"))
		.sort()
	for (let start = 0; start < files.length; start += definitionsPerTest) {
		const batch = files.slice(start, start + definitionsPerTest)
		void test(`${folder} definitions ${start + 1}–${start + batch.length} match their typed modules`, async () => {
			for (const file of batch) {
				const original = readDefinition(file, readFileSync(new URL(file, directory), "utf8"))
				const { default: definition } = await import(
					`@checkfu/integrations/${folder}/${original.id}`
				)
				assert.deepEqual(definition, original, file)
				assert.doesNotThrow(() => validateDefinition(definition), file)
			}
		})
	}
}

void test("custom definitions use the catalog credential and verifier checks", () => {
	const definition = /** @type {any} */ (structuredClone(slack))
	delete definition.reference.credentials[
		definition.reference.surfaces.events.accepts[0].credential
	]
	assert.throws(() => validateDefinition(definition), /expected a declared credential/u)
	assert.throws(() => validateDefinition({ ...slack, id: "Not An Id" }), /needs format 1/u)
})

void test("the format document describes every declared field", () => {
	const types = readFileSync(new URL("../src/definition.ts", import.meta.url), "utf8")
	const docs = readFileSync(new URL("../docs/format.md", import.meta.url), "utf8")
	const keys = new Set(
		[...types.matchAll(/\breadonly ([a-z_][a-z_\d]*)\??:/giu)].map(([, key]) => key),
	)
	for (const key of keys) {
		assert.ok(docs.includes("`" + key + "`"), key)
	}
})
