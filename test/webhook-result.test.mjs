import assert from "node:assert/strict"
import { test } from "node:test"
import { sign } from "@octokit/webhooks-methods"
import examples from "@octokit/webhooks-examples" with { type: "json" }
import { verifyWebhook } from "@checkfu/integrations/webhooks"

const secret = "example-github-webhook-secret"

async function verifyGitHub(event, payload) {
  const json = JSON.stringify(payload)
  const headers = new Headers({
    "x-hub-signature-256": await sign(secret, json),
    "x-github-event": event,
    "x-github-delivery": "claimed-id",
  })
  return verifyWebhook("github", { body: Buffer.from(json), headers }, ["previous-example-secret", secret])
}

test("GitHub event inference agrees with every published example it classifies", async () => {
  assert.equal(examples.length, 58)
  let classified = 0
  for (const { name, examples: payloads } of examples) {
    for (const payload of payloads) {
      const receipt = await verifyGitHub(name, payload)
      assert.equal(receipt.ok, true, name)
      assert.equal(receipt.claimed.id, "claimed-id")
      const advertised = payload.action ? `${name}.${payload.action}` : name
      assert.equal(receipt.claimed.event, advertised)
      if (receipt.event !== null) {
        assert.equal(receipt.event, advertised)
        classified++
      }
    }
  }
  assert.ok(classified > 0)
})

test("GitHub push succeeds with signed payload and claimed metadata", async () => {
  const payload = examples.find(example => example.name === "push").examples[0]
  const receipt = await verifyGitHub("push", payload)
  assert.equal(receipt.ok, true)
  assert.equal(receipt.proof, "signature")
  assert.equal(receipt.event, null)
  assert.match(receipt.id, /^[0-9a-f]{64}$/u)
  assert.equal(receipt.account, String(payload.repository.id))
  assert.deepEqual(receipt.claimed, { event: "push", id: "claimed-id" })
  assert.deepEqual(receipt.payload, payload)
})

test("unknown source IDs return a reason even when they name Object prototype properties", async () => {
  for (const source of ["no-such-source", "__proto__", "constructor"]) {
    const receipt = await verifyWebhook(source, { body: Buffer.alloc(0), headers: new Headers() }, secret)
    assert.deepEqual(receipt, { ok: false, reason: "unknown_source" })
  }
})
