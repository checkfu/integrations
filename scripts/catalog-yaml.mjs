import { parse } from "yaml"

import { isMapping } from "../src/validation.ts"

export { validateReference } from "../src/validation.ts"

export function readDefinition(file, source) {
  // Omit warning excerpts while still rejecting invalid YAML.
  const document = parse(source, { logLevel: "error" })
  if (
    !isMapping(document) ||
    document.format !== 1 ||
    typeof document.id !== "string" ||
    !/^[a-z][a-z0-9-]*$/u.test(document.id) ||
    file !== `${document.id}.yaml` ||
    typeof document.name !== "string" ||
    document.name.trim() === ""
  ) {
    throw new Error(`${file}: Expected format 1, a name, and an id matching the filename`)
  }
  const referenceSurfaces = isMapping(document.reference) ? document.reference.surfaces : undefined
  const events = isMapping(referenceSurfaces) ? referenceSurfaces.events : undefined
  if (isMapping(events) && events.examples !== undefined &&
      (!isMapping(document.surfaces) || document.surfaces.webhook === undefined)) {
    throw new Error(`${file}: reference.surfaces.events.examples requires surfaces.webhook`)
  }
  return document
}

export function definitionSources(path, definition) {
  return Object.entries(definition.reference?.sources ?? {}).flatMap(([area, { read, from }]) =>
    from.map(url => ({ path, area, read, url })))
}

export function staleSourceLines(sources, cutoff) {
  return sources.filter(({ read }) => Date.parse(read) < cutoff)
    .map(({ path, area, read, url }) => `${read} ${path} ${area} ${url}`)
    .sort()
}
