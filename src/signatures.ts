const utf8 = new TextEncoder()

export function decodeHex(value: string, byteLength: number): Uint8Array<ArrayBuffer> | null {
  if (value.length !== byteLength * 2 || !/^[\da-f]+$/iu.test(value)) return null
  const bytes = new Uint8Array(byteLength)
  for (let i = 0; i < byteLength; i++) bytes[i] = Number.parseInt(value.slice(i * 2, i * 2 + 2), 16)
  return bytes
}

export function encodeHex(bytes: Uint8Array): string {
  return Array.from(bytes, byte => byte.toString(16).padStart(2, "0")).join("")
}

export function signedBytes(prefix: string, body: Uint8Array): Uint8Array<ArrayBuffer> {
  const header = utf8.encode(prefix)
  const bytes = new Uint8Array(header.length + body.length)
  bytes.set(header)
  bytes.set(body, header.length)
  return bytes
}

export function isFreshTimestamp(value: string, toleranceSeconds: number, nowMs: number): boolean {
  if (!/^\d{1,16}$/u.test(value)) return false
  const seconds = Number(value)
  return Number.isSafeInteger(seconds) &&
    Math.abs(Math.floor(nowMs / 1000) - seconds) <= toleranceSeconds
}

export function decodeBase64(value: string): Uint8Array<ArrayBuffer> | null {
  try {
    return Uint8Array.from(atob(value), character => character.charCodeAt(0))
  } catch {
    return null
  }
}
