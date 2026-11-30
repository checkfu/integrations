import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { test } from "node:test"
import { characterizeRotation } from "./reproduce.mjs"

test("authenticated GitHub receipt identity depends on the signing key", async () => {
  assert.deepEqual(await characterizeRotation(), {
    allAuthenticated: true,
    sameSecretSameId: true,
    differentSecretDifferentId: true,
    unsignedHeadersDoNotChangeId: true,
  })
})

test("the evidence packet separates provider observations from offline code facts", async () => {
  const packet = JSON.parse(readFileSync(new URL("./evidence.json", import.meta.url), "utf8"))
  const { allAuthenticated, ...facts } = await characterizeRotation()
  assert.equal(allAuthenticated, true)
  assert.deepEqual(packet.codeFacts, facts)
  assert.match(packet.plannedAt, /^[a-f0-9]{7,40}$/u)
  assert.ok(["inconclusive", "confirmed-rekeys", "confirmed-preserves"].includes(packet.providerStatus))
  assert.equal(packet.liveExperimentPerformed, false)
  assert.ok(packet.providerEvidence.trim())
  assert.ok(packet.recommendation.trim())
  assert.ok(packet.sources.length > 0)
  for (const { url, retrievedAt, supports } of packet.sources) {
    assert.equal(new URL(url).origin, "https://docs.github.com")
    assert.match(retrievedAt, /^\d{4}-\d{2}-\d{2}$/u)
    assert.ok(supports.trim())
  }
  if (packet.providerStatus !== "inconclusive") {
    assert.ok(packet.sources.some(({ supports }) => supports.startsWith("Direct evidence of historical redelivery after a secret change:")))
  }
})
