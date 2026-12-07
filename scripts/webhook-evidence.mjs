// Keep this in step with test/vendor.test.mjs and test/vendor-gaps.mjs.
export const nativeWebhookEvidence = Object.freeze({
  clerk: "sdk",
  github: "sdk",
  linear: "sdk",
  notion: "unverified",
  paddle: "sdk",
  polar: "sdk",
  resend: "sdk",
  stripe: "sdk",
})

export function webhookEvidence(id, definition) {
  const examples = definition.reference.surfaces.events?.examples
  return nativeWebhookEvidence[id] ?? (examples?.length > 0 ? "example" : undefined)
}
