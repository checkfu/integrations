// Keep this in step with the webhook vendor tests.
export const nativeWebhookEvidence = Object.freeze({
  agentmail: "sdk",
  beehiiv: "sdk",
  bigcommerce: "sdk",
  brandfetch: "sdk",
  clerk: "sdk",
  docusign: "example",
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

// Services whose credential check and actions test/vendor-requests.test.mjs compares with the vendor's SDK.
export const apiSdkEvidence = Object.freeze(["github", "linear", "polar", "stripe"])

// The strongest evidence a capability has. Order: sdk > example > openapi > probe > none.
export function capabilityEvidence(id, definition, surface, { conformance = {}, probes = {} } = {}) {
  const surfaces = definition.reference?.surfaces ?? {}
  if (surface === "webhook") {
    const evidence = webhookEvidence(id, definition)
    return evidence === "sdk" || evidence === "example" ? evidence : "none"
  }
  if (surface === "poll") return (surfaces.poll ?? []).some((recipe) => recipe.examples?.length > 0) ? "example" : "none"
  if (surface === "api") {
    if (apiSdkEvidence.includes(id)) return "sdk"
    const api = surfaces.api ?? {}
    // Only an example that names the vendor page it was copied from counts.
    const copied = (examples) => (examples ?? []).some((example) => example.source !== undefined)
    if (copied(api.check?.examples) || (api.actions ?? []).some((action) => copied(action.examples))) return "example"
    if (Object.values(conformance[id]?.operations ?? {}).some((result) => result === "ok")) return "openapi"
  }
  return probes[id]?.[surface]?.ok === true ? "probe" : "none"
}
