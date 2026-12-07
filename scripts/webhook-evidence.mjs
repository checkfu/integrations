// Keep this in step with the webhook vendor tests.
export const nativeWebhookEvidence = Object.freeze({
  agentmail: "sdk",
  beehiiv: "sdk",
  bigcommerce: "sdk",
  bitbucket: "example",
  brandfetch: "sdk",
  clerk: "sdk",
  github: "sdk",
  "hugging-face": "example",
  linear: "sdk",
  notion: "unverified",
  paddle: "sdk",
  polar: "sdk",
  resend: "sdk",
  shopify: "sdk",
  square: "example",
  stripe: "sdk",
  telegram: "example",
  twilio: "example",
  typeform: "example",
})

export function webhookEvidence(id, definition) {
  const examples = definition.reference.surfaces.events?.examples
  return nativeWebhookEvidence[id] ?? (examples?.length > 0 ? "example" : undefined)
}
