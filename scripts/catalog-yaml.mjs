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
  return document
}
