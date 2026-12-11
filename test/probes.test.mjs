import assert from "node:assert/strict"
import { readdirSync, readFileSync } from "node:fs"
import { test } from "node:test"
import { parse } from "yaml"

// Lower this when a suspect result is fixed in the YAML or explained. It never goes up.
const knownFailures = 6

const probes = JSON.parse(readFileSync(new URL("../catalog/probes.json", import.meta.url), "utf8"))
const servicesDirectory = new URL("../catalog/services/", import.meta.url)
const definitions = readdirSync(servicesDirectory)
	.filter((file) => file.endsWith(".yaml"))
	.map((file) => parse(readFileSync(new URL(file, servicesDirectory), "utf8")))

void test("every service with a credential check has an api probe result", () => {
	const missing = definitions
		.filter(
			(definition) =>
				definition.reference?.surfaces?.api?.check !== undefined &&
				definition.reference.probe !== false,
		)
		.filter((definition) => probes[definition.id]?.api === undefined)
		.map((definition) => definition.id)
	assert.deepEqual(missing, [])
})

void test("a service that opts out is not probed", () => {
	for (const definition of definitions.filter(
		(candidate) => candidate.reference?.probe === false,
	)) {
		assert.deepEqual(probes[definition.id], { skipped: "opted out" }, definition.id)
	}
})

void test("every result is ok, suspect, unconfirmed or skipped", () => {
	for (const [id, entry] of Object.entries(probes)) {
		for (const [surface, result] of Object.entries(entry)) {
			if (surface === "skipped") {
				continue
			}
			assert.ok(["api", "mcp", "oauth"].includes(surface), `${id}.${surface}`)
			assert.ok(
				typeof result.skipped === "string" || [true, false, null].includes(result.ok),
				`${id}.${surface}`,
			)
		}
	}
})

void test("suspect probe results do not grow", () => {
	const suspect = Object.entries(probes).flatMap(([id, entry]) =>
		Object.entries(entry)
			.filter(([, result]) => result?.ok === false)
			.map(([surface]) => `${id}.${surface}`),
	)
	assert.ok(
		suspect.length <= knownFailures,
		`${suspect.length} suspect results: ${suspect.join(", ")}`,
	)
})
