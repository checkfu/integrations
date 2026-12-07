export const signatureHeaders = {
  "github-hmac": "x-hub-signature-256",
  "linear-hmac": "linear-signature",
  "notion-hmac": "x-notion-signature",
} as const

export const endpointSignature = {
  "stripe-hmac": { header: "stripe-signature", separator: ",", time: "t", signature: "v1", join: ".", tolerance: 300 },
  "paddle-hmac": { header: "paddle-signature", separator: ";", time: "ts", signature: "h1", join: ":", tolerance: 5 },
} as const
