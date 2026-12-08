import assert from "node:assert/strict"
import { test } from "node:test"
import { sign } from "@octokit/webhooks-methods"
import published from "@octokit/webhooks-examples" with { type: "json" }
import { verifyWebhook } from "@checkfu/integrations/webhooks"

// The package's CommonJS declaration file describes the JSON array as a default export.
const examples = /** @type {Array<{ name: string, examples: any[] }>} */ (/** @type {unknown} */ (published))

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

test("signed webhook shapes classify comment threads independently of the claimed event", async () => {
  const comments = examples.find(example => example.name === "issue_comment")
  const payload = comments.examples.find(example => example.action === "created")
  const receipt = await verifyGitHub("push", payload)
  assert.equal(receipt.ok, true)
  assert.equal(receipt.event, "issue_comment.created")
  assert.equal(receipt.claimed.event, "push.created")
  assert.equal(receipt.account, String(payload.repository.id))
  const withoutIssue = { ...payload, issue: null }
  const unclassified = await verifyGitHub("issue_comment", withoutIssue)
  assert.ok(unclassified.ok)
  assert.equal(unclassified.event, null)
})

test("signed event inference leaves overlapping issue relationship payloads unclassified", async () => {
  const issues = examples.find(example => example.name === "issues")
  const issue = issues.examples.find(example => example.action === "opened")
  const opened = await verifyGitHub("unrelated-claim", issue)
  assert.ok(opened.ok)
  assert.equal(opened.event, "issues.opened")
  for (const action of ["relates_to_added", "relates_to_removed"]) {
    const crossRepository = { action, issue: issue.issue, repository: issue.repository, sender: issue.sender }
    const sameRepository = { ...crossRepository, related_issue_id: 2, related_issue: { id: 2 } }
    for (const payload of [crossRepository, sameRepository]) {
      const receipt = await verifyGitHub("issue_relates_to", payload)
      assert.equal(receipt.ok, true)
      assert.equal(receipt.event, null)
      assert.equal(receipt.claimed.event, `issue_relates_to.${action}`)
    }
  }
})

test("a custom shape needs the original body under every delivery proof", async () => {
  const { defineService } = await import("@checkfu/integrations/validate")
  /** @type {import("@checkfu/integrations/validate").ServiceDefinition} */
  const source = {
    format: 1, id: "private-events", name: "Private events",
    surfaces: { webhook: { setup: "import" } },
    reference: { domain: "sender.example", categories: [], sources: {}, credentials: {}, surfaces: {
      events: {
        verify: { type: "hmac_sha256", encoding: "hex", header: "X-Signature",
          header_format: "{signature}", signed_content: "{body}" },
        event_type: "{header.x-event}",
        event_shapes: [{ value: "comment.{body.action}", objects: ["thread", "comment"], absent: ["review"],
          when: { action: ["add", "edit"] } }],
      },
    } },
  }
  const definition = defineService(source)
  const sample = { action: "add", thread: { id: "thread-one" }, comment: { id: "comment-one" } }
  const verify = async payload => {
    const body = JSON.stringify(payload)
    const signature = (await sign(secret, body)).slice("sha256=".length)
    const headers = new Headers({ "x-signature": signature, "x-event": "sender-claim" })
    return verifyWebhook(definition, { body: Buffer.from(body), headers }, secret)
  }
  const receipt = await verify(sample)
  assert.ok(receipt.ok)
  assert.equal(receipt.event, "comment.add")
  assert.equal(receipt.claimed.event, "sender-claim")
  const edited = await verify({ ...sample, action: "edit" })
  assert.ok(edited.ok)
  assert.equal(edited.event, "comment.edit")
  for (const invalid of [
    { comment: null }, { comment: [] }, { review: null }, { action: undefined },
    { action: 1 }, { action: "ADD" }, { action: " add " }, { action: "delete" },
  ]) {
    const unshaped = await verify({ ...sample, ...invalid })
    assert.ok(unshaped.ok)
    assert.equal(unshaped.event, null)
  }
  for (const patch of [
    { event_shapes: [{ value: "{header.x-event}", objects: ["comment"] }] },
    { event_shapes: [{ value: "{BODY.action}", objects: ["comment"] }] },
    { event_shapes: [{ value: "comment.{body.action", objects: ["comment"] }] },
    { event_shapes: [{ value: "comment.{}", objects: ["comment"] }] },
    { event_shapes: [{ value: "  ", objects: ["comment"] }] },
    { event_shapes: new Array(1) },
    { event_shapes: [{ value: "comment", objects: new Array(1) }] },
    { event_shapes: [{ value: "comment", objects: ["comment"], absent: new Array(1) }] },
    { event_shapes: [{ value: "comment", objects: ["comment"], absent: ["comment"] }] },
    { event_shapes: [{ value: "comment", objects: ["comment"], when: { action: [] } }] },
    { event_shapes: [{ value: "comment", objects: ["comment"], when: { action: new Array(1) } }] },
    { event_shapes: [{ value: "comment", objects: ["comment"], when: { "body.action": ["add"] } }] },
    { event_shapes: [{ value: "comment", objects: ["comment"], when: { action: [1] } }] },
    { body_formats: ["json", "form"] },
    { batch: "body.events" },
    { event_type: "{body.action}" },
    { verify: { type: "token", header: "x-token" } },
  ]) {
    const invalid = /** @type {any} */ (structuredClone(source))
    Object.assign(invalid.reference.surfaces.events, patch)
    assert.throws(() => defineService(invalid), /event shapes/u)
  }

  const partial = /** @type {any} */ (structuredClone(source))
  partial.reference.surfaces.events.more_verify = [
    { ...source.reference.surfaces.events.verify, signed_content: "{body.action}" },
  ]
  assert.throws(() => defineService(partial), /exact body bytes/u)
})
