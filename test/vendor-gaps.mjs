export const vendorGaps = {
  notion: {
    documentation: "https://developers.notion.com/reference/webhooks#step-3-validating-payloads-recommended",
    reason:
      "Notion documents the HMAC recipe and provides an unsigned example payload. Its SDK does not expose an incoming delivery verifier.",
  },
}
