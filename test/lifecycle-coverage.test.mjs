import assert from "node:assert/strict"
import { test } from "node:test"
import { evaluateLifecycleCoverage } from "../scripts/lifecycle-coverage.mjs"

void test("executable lifecycle coverage accounts for all documented webhook registrations and polling cursor shapes", () => {
	const { summary, registrations, polls } = evaluateLifecycleCoverage()
	assert.ok(
		summary.registrationsTotal >= 44,
		`Expected >= 44 registration recipes, got ${summary.registrationsTotal}`,
	)
	assert.equal(summary.registrationsWithCreateReceipt, summary.registrationsTotal)
	assert.equal(summary.registrationsWithCreateRequest, summary.registrationsTotal)
	assert.ok(summary.registrationsWithRenewal > 0)
	assert.ok(summary.registrationsWithCleanup > 0)
	assert.ok(registrations.every((row) => row.customParity))

	assert.ok(summary.pollsTotal >= 20, `Expected >= 20 poll recipes, got ${summary.pollsTotal}`)
	assert.ok(summary.pollServices >= 12, `Expected >= 12 poll services, got ${summary.pollServices}`)
	assert.ok(summary.cursorKinds.watermark > 0)
	assert.ok(summary.cursorKinds.opaque > 0)
	assert.ok(summary.cursorKinds.sequence > 0)
	assert.ok(summary.cursorKinds.window_offset > 0)
	assert.ok(polls.every((row) => row.examples > 0 && row.customParity))
})
