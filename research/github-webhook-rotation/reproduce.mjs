import { createHmac, randomBytes } from "node:crypto"
import { realpathSync } from "node:fs"
import { pathToFileURL } from "node:url"
import { verifyNativeWebhook } from "@checkfu/integrations/webhooks"

export async function characterizeRotation() {
  const firstKey = randomBytes(32).toString("base64url")
  const secondKey = randomBytes(32).toString("base64url")
  const body = Buffer.from(JSON.stringify({
    action: "opened", issue: { number: 1 }, repository: { id: 42 },
  }))
  const sign = key => new Headers({
    "x-hub-signature-256": "sha256=" + createHmac("sha256", key).update(body).digest("hex"),
    "x-github-delivery": "synthetic-delivery",
    "x-github-event": "issues",
  })
  const verify = (key, headers) => verifyNativeWebhook("github", body, headers, key)
  const before = await verify(firstKey, sign(firstKey))
  const repeated = await verify(firstKey, sign(firstKey))
  const rekeyed = await verify(secondKey, sign(secondKey))
  const changedHeaders = sign(firstKey)
  changedHeaders.set("x-github-delivery", "different-synthetic-delivery")
  changedHeaders.set("x-github-event", "pull_request")
  const changed = await verify(firstKey, changedHeaders)
  const allAuthenticated = [before, repeated, rekeyed, changed].every(receipt => receipt.type === "event")
  return {
    allAuthenticated,
    sameSecretSameId: allAuthenticated && before.id === repeated.id,
    differentSecretDifferentId: allAuthenticated && before.id !== rekeyed.id,
    unsignedHeadersDoNotChangeId: allAuthenticated && before.id === changed.id && before.event === changed.event,
  }
}

if (process.argv[1] && pathToFileURL(realpathSync(process.argv[1])).href === import.meta.url) {
  console.log(JSON.stringify(await characterizeRotation()))
}
