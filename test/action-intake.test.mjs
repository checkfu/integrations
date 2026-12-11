import assert from "node:assert/strict"
import { test } from "node:test"
import { evaluateActionIntake, intakeActions } from "../scripts/action-intake.mjs"

test("all 86 intake actions are audited with exact projection parity and protocol-level gap reasons", () => {
  assert.equal(intakeActions.length, 86)
  const { summary, rows } = evaluateActionIntake()
  assert.equal(summary.total, 86)
  assert.equal(summary.projected, summary.advertised)
  assert.ok(summary.projected >= 79, `Expected >= 79 projected intake actions, got ${summary.projected}`)
  for (const row of rows) {
    if (!row.projected) {
      assert.ok(
        row.gapReason === "bodyless_media_header" || row.gapReason === "form_encoded_write",
        `Unexpected gap reason on ${row.id}.${row.name}: ${row.gapReason}`,
      )
    }
  }
})
