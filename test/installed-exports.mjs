import assert from "node:assert/strict"
import { createHash, createHmac, randomBytes } from "node:crypto"
import { catalogByKind } from "@checkfu/integrations/catalog"
import { discordReplyRequest } from "@checkfu/integrations/channels"
import { connectors } from "@checkfu/integrations/connectors"
import { providers } from "@checkfu/integrations/providers"
import { searchToolCatalog } from "@checkfu/integrations/tool-catalog"
import { triggers } from "@checkfu/integrations/triggers"
import { verifyNativeWebhook } from "@checkfu/integrations/webhooks"

assert.ok(Object.values(providers).some(provider => Object.keys(provider.endpoints).length > 0))
assert.equal(connectors.linear.mcp.transport, "streamable-http")
assert.ok(catalogByKind.channel.some(entry => entry.id === "discord"))
assert.equal(discordReplyRequest("123", "fixture", "reply").redirect, "manual")
assert.equal(searchToolCatalog([{ name: "listIssues" }], "list issues").items[0]?.name, "listIssues")
assert.equal(triggers.webhook.protocol, "standard-webhooks")

const organizationId = "ae69a7ad-9d20-459f-9d46-152f5376b8a3"
const event = { organizationId, type: "Issue", action: "create", data: { id: "fixture-issue" } }
const now = Date.now()
const body = Buffer.from(JSON.stringify({ ...event, webhookTimestamp: now }))
const secret = randomBytes(32).toString("hex")
const signature = createHmac("sha256", secret).update(body).digest("hex")
const headers = new Headers({ "linear-signature": signature })
const expected = {
  type: "event",
  event: "Issue.create",
  account: organizationId,
  id: createHash("sha256").update(JSON.stringify(event)).digest("hex"),
}
assert.deepEqual(await verifyNativeWebhook("linear", body, headers, secret, now), expected)
assert.deepEqual(await verifyNativeWebhook("linear", body.subarray(0, -1), headers, secret, now), { type: "invalid" })
