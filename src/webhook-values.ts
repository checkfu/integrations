const decoder = new TextDecoder("utf-8", { fatal: true })

export function isRecord(value: unknown): value is Readonly<Record<string, unknown>> {
  return value !== null && typeof value === "object" && !Array.isArray(value)
}

export function parsePayload(body: Uint8Array, allowForm = false): unknown {
  try {
    const text = decoder.decode(body)
    if (!allowForm || /^\s*[{[]/u.test(text)) return JSON.parse(text)
    if (!/^[a-zA-Z0-9_.-]+=/u.test(text)) return null
    const fields = new URLSearchParams(text)
    const payload = Object.fromEntries(fields)
    return Object.keys(payload).length === fields.size ? payload : null
  } catch {
    return null
  }
}

export function nonempty(value: unknown): string | null {
  return typeof value === "string" && value !== "" ? value : null
}

export function bodyValue(payload: unknown, path: string): unknown {
  let value = payload
  for (const field of path.split(".")) {
    if (!isRecord(value) || !Object.hasOwn(value, field)) return undefined
    value = value[field]
  }
  return value
}

export function readValue(input: string, headers: Headers, payload: unknown): unknown {
  if (input.startsWith("header.")) return headers.get(input.slice("header.".length))
  if (input.startsWith("body.")) return bodyValue(payload, input.slice("body.".length))
  return undefined
}

export function renderValue(template: string, value: (input: string) => string | null): string | null {
  let complete = true
  const output = template.replace(/\{([^{}]+)\}/gu, (_, name: string) => {
    const part = value(name)
    if (part !== null) return part
    complete = false
    return ""
  })
  return complete ? output : null
}

export function eventName(type: string | null, action: string | null): string | null {
  return type === null || action === null ? type : `${type}.${action}`
}

export function normalizedUuid(value: unknown): string | null {
  const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/iu
  return typeof value === "string" && uuid.test(value) ? value.toLowerCase() : null
}

export function isOpaqueId(value: string): boolean {
  return /^[a-z\d_-]{1,256}$/iu.test(value)
}
