import { isIP } from "node:net"

export function addressKey(value) {
  if (value.includes("{") || value.includes("}")) return null
  const url = new URL(value)
  return url.host.toLowerCase() + url.pathname.toLowerCase().replace(/\/+$/u, "")
}

export function registryOwnsAddress(id, domain) {
  const namespace = id.split("/")[0].toLowerCase()
  if (namespace.startsWith("io.github.") || !namespace.includes(".") || isIP(domain)) return false
  const verified = namespace.split(".").reverse().join(".")
  return domain === verified || domain.endsWith("." + verified)
}

function date(value) {
  return (
    typeof value === "string" &&
    /^\d{4}-\d\d-\d\d$/u.test(value) &&
    Number.isFinite(Date.parse(value)) &&
    new Date(value).toISOString().slice(0, 10) === value
  )
}

function qualify(row) {
  const {
    id,
    name,
    domain,
    url,
    transport,
    auth,
    source,
    source_id,
    found,
    checked,
    registration,
    status,
    failedWeeks,
  } = row
  const address = URL.parse(url)
  if (
    address === null ||
    address.href !== url ||
    address.protocol !== "https:" ||
    address.port !== "" ||
    address.username !== "" ||
    address.password !== "" ||
    /[?#{}]/u.test(url) ||
    address.hostname !== domain ||
    typeof id !== "string" ||
    typeof name !== "string" ||
    name.trim().length === 0 ||
    name.length > 128 ||
    source !== "official" ||
    source_id !== id ||
    !registryOwnsAddress(id, domain) ||
    !["streamable-http", "sse"].includes(transport) ||
    !["key", "unknown"].includes(auth) ||
    !["client_id_document", "dynamic", "preregistered", "key", "none"].includes(registration) ||
    !date(found) ||
    !date(checked) ||
    checked < found ||
    !Number.isSafeInteger(failedWeeks) ||
    failedWeeks < 0 ||
    status !== (failedWeeks === 0 ? "active" : failedWeeks < 4 ? "stale" : "gone")
  ) {
    throw new Error(
      "Expected source, public HTTPS address, observed registration, and probe date for an indexed connector",
    )
  }
  return {
    id,
    name,
    domain,
    url,
    transport,
    auth,
    tier: "indexed",
    source,
    source_id,
    found,
    checked,
    registration,
    status,
  }
}

export function verifiedIndex(text, curatedAddresses) {
  const curated = new Set(curatedAddresses.map(addressKey).filter(Boolean))
  const indexed = new Map()
  for (const [line, input] of text.split("\n").entries()) {
    if (input === "") continue
    let row
    try {
      row = qualify(JSON.parse(input))
    } catch (error) {
      throw new Error(`Invalid indexed connector on line ${line + 1}`, { cause: error })
    }
    const key = addressKey(row.url)
    if (curated.has(key)) continue
    const previous = indexed.get(key)
    if (previous !== undefined) throw new Error(`Duplicate indexed address: ${key}`)
    indexed.set(key, row)
  }
  return [...indexed.values()].sort(
    (left, right) => left.id.localeCompare(right.id, "en") || left.url.localeCompare(right.url, "en"),
  )
}
