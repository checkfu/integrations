import { parse } from "yaml"
import { planReferenceUpdate } from "./reference-import.mjs"

const groups = ["endpoints", "credential-schema", "capabilities", "settings", "provenance", "other"]
const keyFor = ({ folder, file }) => `${folder}/${file}`
const isObject = value => value !== null && typeof value === "object"
const pathLabel = key => /^(?:[a-zA-Z][a-zA-Z0-9_-]{0,63}|[0-9]{1,6})$/u.test(key) ? key : "[field]"

function pathsOf(before, after, prefix = "") {
  if (Object.is(before, after)) return []
  if (prefix === "reference" && before === undefined) before = {}
  if (isObject(before) && isObject(after) && Array.isArray(before) === Array.isArray(after)) {
    const keys = [...new Set([...Object.keys(before), ...Object.keys(after)])].sort()
    return keys.flatMap(key => pathsOf(
      Object.hasOwn(before, key) ? before[key] : undefined,
      Object.hasOwn(after, key) ? after[key] : undefined,
      prefix === "" ? pathLabel(key) : `${prefix}.${pathLabel(key)}`,
    ))
  }
  return [prefix]
}

function groupFor(path) {
  if (/^reference\.(?:revision|path|sources)(?:\.|$)/u.test(path)) return "provenance"
  if (/^reference\.(?:settings|gaps)(?:\.|$)/u.test(path)) return "settings"
  if (/^reference\.credentials(?:\.|$)|\.(?:accepts|send)(?:\.|$)/u.test(path)) return "credential-schema"
  if (/\.(?:url|base|base_url|discover|authorization_url|token_url)$/u.test(path) ||
      path === "reference.surfaces.api.description") return "endpoints"
  if (/^(?:reference\.)?(?:surfaces|speaks|models|endpoints|auth)(?:\.|$)/u.test(path)) return "capabilities"
  return "other"
}

function summarizeFields(before, after) {
  const fields = Object.fromEntries(groups.map(group => [group, []]))
  for (const path of [...new Set(pathsOf(before, after))].sort()) fields[groupFor(path)].push(path)
  return fields
}

const millisecondsPerDay = 86_400_000
function utcDay(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/u.test(value)) {
    throw new Error("Expected a UTC calendar date")
  }
  const parsed = new Date(`${value}T00:00:00.000Z`)
  if (!Number.isFinite(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== value) {
    throw new Error("Expected a valid UTC calendar date")
  }
  return parsed.getTime() / millisecondsPerDay
}

function sourceAgeFor(upstream, { asOf, maxAgeDays }) {
  const day = utcDay(asOf)
  if (!Number.isFinite(maxAgeDays) || maxAgeDays < 0) throw new Error("Expected a nonnegative review-age threshold")
  const sources = [...upstream].sort((left, right) => {
    const a = keyFor(left)
    const b = keyFor(right)
    return a < b ? -1 : a > b ? 1 : 0
  }).flatMap(({ folder, file, input }) =>
    Object.keys(input.sources).sort().map(section => {
      const { read } = input.sources[section]
      const ageDays = day - utcDay(read)
      const status = ageDays < 0 ? "future-dated" : ageDays > maxAgeDays ? "older-than-threshold" : "recent"
      return { folder, file, section: pathLabel(section), read, ageDays, status }
    }))
  return { asOf, maxAgeDays, sources }
}

export function previewReferenceUpdate(inputs, { revision, age } = {}) {
  if (typeof revision !== "string" || !/^[a-f0-9]{40}$/u.test(revision)) {
    throw new Error("Expected a full reference revision")
  }
  if (inputs.upstream.some(record => record.revision !== revision)) {
    throw new Error("Upstream records must match the reviewed revision")
  }
  const plan = planReferenceUpdate(inputs)
  const local = new Map(inputs.current.map(record => [keyFor(record), record.source]))
  const changes = plan.changes.map(({ folder, file, action, contents }) => {
    const source = local.get(keyFor({ folder, file }))
    const before = source === undefined ? {} : parse(source, { logLevel: "error" })
    const after = parse(contents, { logLevel: "error" })
    return {
      folder,
      id: file.slice(0, -5),
      action,
      fields: summarizeFields(before, after),
    }
  })
  const conflicts = plan.conflicts.map(({ folder, file, code, runtime, existingFolder }) => ({
    folder,
    id: file.slice(0, -5),
    code,
    ...(runtime === undefined ? {} : { runtime }),
    ...(existingFolder === undefined ? {} : { existingFolder }),
  }))
  const notices = plan.notices.map(({ folder, file, code }) => ({ folder, id: file.slice(0, -5), code }))
  return {
    revision,
    changes,
    conflicts,
    notices,
    ...(age === undefined ? {} : { sourceAge: sourceAgeFor(inputs.upstream, age) }),
  }
}

export function renderReferencePreviewText(report) {
  const lines = [
    `Reference ${report.revision}`,
    `${report.changes.length} changes, ${report.conflicts.length} conflicts, ${report.notices.length} notices`,
  ]
  for (const { folder, id, action, fields } of report.changes) {
    lines.push(`${action} ${folder}/${id}`)
    for (const group of groups) {
      if (fields[group].length > 0) lines.push(`  ${group}: ${fields[group].join(", ")}`)
    }
  }
  for (const { folder, id, code, runtime, existingFolder } of report.conflicts) {
    const detail = existingFolder !== undefined ? ` (existing in ${existingFolder})`
      : runtime ? " (runtime overlay)" : ""
    lines.push(`${folder}/${id} ${code}${detail}`)
  }
  for (const { folder, id, code } of report.notices) {
    lines.push(`${folder}/${id} ${code}`)
  }
  if (report.sourceAge !== undefined) {
    const { asOf, maxAgeDays, sources } = report.sourceAge
    lines.push(`Source review age as of ${asOf} with a ${maxAgeDays}-day threshold`)
    for (const { folder, file, section, read, ageDays, status } of sources) {
      lines.push(`${folder}/${file} ${section} ${read} ${ageDays} days ${status}`)
    }
  }
  return lines.join("\n")
}
