import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { test } from "node:test"
import { evaluateCatalogConformance } from "../scripts/catalog-conformance.mjs"
import { emulatorRuntimeEvidence } from "../scripts/evidence.mjs"

void test("full-catalog YAML conformance checks curated and custom parity and preserves roadmap floors", () => {
	const { summary, rows } = evaluateCatalogConformance()
	assert.equal(summary.failedRows, 0)
	assert.equal(summary.curatedPassed, summary.rowsTotal)
	assert.equal(summary.customParityPassed, summary.rowsTotal)
	assert.ok(
		summary.sourcedDefinitions >= 500,
		`Expected >= 500 sourced definitions, got ${summary.sourcedDefinitions}`,
	)
	assert.ok(
		summary.vendorCheckedWebhooks >= 68,
		`Expected >= 68 vendor-checked webhooks, got ${summary.vendorCheckedWebhooks}`,
	)
	assert.ok(summary.pollRecipes >= 20, `Expected >= 20 poll recipes, got ${summary.pollRecipes}`)
	assert.ok(summary.pollServices >= 12, `Expected >= 12 poll services, got ${summary.pollServices}`)

	for (const row of rows) {
		if (!row.supported) {
			assert.ok(
				typeof row.gapReason === "string" && row.gapReason.length > 0,
				`${row.id}.${row.surface} must record a protocol-level gap reason`,
			)
		}
		assert.equal(
			row.authorizedLive,
			false,
			`${row.id}.${row.surface} must keep live evidence separate from package checks`,
		)
	}
	assert.equal(summary.evidenceTiers.authorizedLive, 0)
	assert.ok(summary.evidenceTiers.observedProbe > 0)
	assert.ok(summary.evidenceTiers.scriptedContract.sdk > 0)
	assert.ok(summary.evidenceTiers.scriptedRuntime.emulateDev >= 2)
})

void test("every service credited with emulate.dev runtime evidence is exercised in vendor-delivery tests", () => {
	const deliveryTests = readFileSync(new URL("./vendor-delivery.test.mjs", import.meta.url), "utf8")
	for (const id of Object.keys(emulatorRuntimeEvidence)) {
		assert.ok(
			deliveryTests.includes(`"${id}"`),
			`${id} is missing from test/vendor-delivery.test.mjs`,
		)
	}
})
