import { safePath } from "./api-document.js"
import type { ChannelFileRule, JsonObject } from "./definition.js"
import { channelFileBase } from "./validation.js"
import { bodyValue, isOpaqueId, isRecord } from "./webhook-values.js"

export interface ChannelFile {
  readonly id: string
  readonly name: string | null
  readonly mediaType: string | null
  readonly size: number | null
  readonly credential: string
  readonly scopes?: readonly string[]
  readonly request: Request
}

function matchesAny(conditions: JsonObject | undefined, value: unknown): boolean {
  return Object.entries(conditions ?? {}).some(([path, expected]) => bodyValue(value, path) === expected)
}

function fileUrl(value: unknown, base: URL): URL | null {
  if (
    typeof value !== "string" ||
    value.length > 2048 ||
    !value.startsWith(base.href) ||
    value.endsWith("/") ||
    !safePath(value.slice(base.origin.length)) ||
    !URL.canParse(value)
  )
    return null
  const url = new URL(value)
  return url.origin === base.origin && url.pathname.startsWith(base.pathname) ? url : null
}

/** The caller supplies the payload of a signature-verified delivery. */
export function channelFiles(rule: ChannelFileRule, payload: unknown): readonly ChannelFile[] {
  const items = bodyValue(payload, rule.items)
  if (!Array.isArray(items) || items.length > 20 || matchesAny(rule.skip_delivery_when, payload)) return []
  const base = channelFileBase(rule.base_url)
  if (base === null) return []
  const files = new Map<string, ChannelFile>()
  for (const item of items) {
    if (
      !isRecord(item) ||
      matchesAny(rule.skip_when, item) ||
      !Object.entries(rule.when ?? {}).every(([path, value]) => bodyValue(item, path) === value)
    )
      continue
    const id = bodyValue(item, rule.id)
    if (typeof id !== "string" || !isOpaqueId(id) || files.has(id)) continue
    const get = (path: string | undefined) => (path === undefined ? undefined : bodyValue(item, path))
    const selected = rule.url.map(get).find(value => value !== undefined && value !== null)
    const url = fileUrl(selected, base)
    if (url === null) continue
    const name = get(rule.name)
    const mediaType = get(rule.media_type)
    const size = get(rule.size)
    files.set(id, {
      id,
      name:
        typeof name === "string" &&
        name.length <= 255 &&
        name.trim() !== "" &&
        name !== "." &&
        name !== ".." &&
        !/[\\/\u0000-\u001f\u007f]/u.test(name)
          ? name
          : null,
      mediaType:
        typeof mediaType === "string" &&
        mediaType.length <= 127 &&
        /^[a-z0-9!#$&^_.+-]+\/[a-z0-9!#$&^_.+-]+$/iu.test(mediaType)
          ? mediaType
          : null,
      size: typeof size === "number" && Number.isSafeInteger(size) && size >= 0 ? size : null,
      credential: rule.credential,
      ...(rule.scopes === undefined ? {} : { scopes: [...rule.scopes] }),
      request: new Request(url, { method: "GET", redirect: "manual", credentials: "omit" }),
    })
  }
  return [...files.values()]
}
