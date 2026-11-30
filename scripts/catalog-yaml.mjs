import { parse } from "yaml"

export const isMapping = value => value !== null && typeof value === "object" && !Array.isArray(value)

export function readDefinition(file, source) {
  const document = parse(source)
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

export const referenceSurfaces = ["api", "mcp", "cli", "events", "channel"]

const credentialTypes = ["oauth", "oauth_discovered", "secret", "client_credentials"]
const settingId = /^[a-z][a-z0-9_]*$/u
const gapCapability = /^[a-z]+(?:\.[a-z0-9_]+)+$/u

function validateSettingReferences(value, declared, path) {
  if (typeof value === "string") {
    for (const [, id] of value.matchAll(/\{settings\.([^{}]*)\}/gu)) {
      if (!declared.has(id)) throw new Error(`${path}: refers to an undeclared setting`)
    }
  } else if (value !== null && typeof value === "object") {
    for (const [key, field] of Object.entries(value)) {
      validateSettingReferences(field, declared, `${path}.${key}`)
    }
  }
}

function validateSettings(reference) {
  const declared = new Set()
  if (reference.settings !== undefined) {
    if (!Array.isArray(reference.settings)) throw new Error("reference.settings: expected an array")
    for (const [index, field] of reference.settings.entries()) {
      const path = `reference.settings.${index}`
      if (!isMapping(field) || typeof field.id !== "string" || !settingId.test(field.id) ||
          typeof field.label !== "string" || field.label.trim() === "" || field.secret === true) {
        throw new Error(`${path}: expected a named non-secret setting`)
      }
      if (declared.has(field.id)) throw new Error(`${path}.id: duplicate setting`)
      declared.add(field.id)
      if (field.choices !== undefined && (
        !Array.isArray(field.choices) || field.choices.length === 0 ||
        field.choices.some(choice => !isMapping(choice) || typeof choice.value !== "string" ||
          typeof choice.label !== "string" || !isMapping(choice.hosts))
      )) throw new Error(`${path}.choices: expected named host choices`)
      if (field.host !== undefined && !isMapping(field.host)) {
        throw new Error(`${path}.host: expected host rules`)
      }
    }
  }
  if (reference.gaps !== undefined && (
    !Array.isArray(reference.gaps) || reference.gaps.some(gap => !isMapping(gap) ||
      ![...referenceSurfaces, "sign-in", "settings"].includes(gap.surface) ||
      typeof gap.needs !== "string" || !gapCapability.test(gap.needs) ||
      typeof gap.detail !== "string" || gap.detail.trim() === "")
  )) throw new Error("reference.gaps: expected capability caveats")
  for (const key of ["credentials", "surfaces", "speaks", "models"]) {
    validateSettingReferences(reference[key], declared, `reference.${key}`)
  }
}

function validateCredentialReferences(value, credentials) {
  if (value === null || typeof value !== "object") return
  for (const [key, field] of Object.entries(value)) {
    if (key === "credential") {
      if (typeof field !== "string" || !Object.hasOwn(credentials, field)) {
        throw new Error(`Unknown credential ${String(field)}`)
      }
    } else {
      validateCredentialReferences(field, credentials)
    }
  }
}

export function validateReference(reference, folder, file) {
  if (reference === undefined) return
  const provider = folder === "providers"
  const expectedPath = `catalog/${provider ? "providers" : "checked"}/${file}`
  if (
    !isMapping(reference) ||
    typeof reference.revision !== "string" ||
    !/^[a-f0-9]{40}$/u.test(reference.revision) ||
    reference.path !== expectedPath ||
    typeof reference.domain !== "string" ||
    reference.domain.trim() === "" ||
    !isMapping(reference.credentials) ||
    !isMapping(reference.sources) ||
    Object.keys(reference.sources).length === 0
  ) {
    throw new Error("Invalid reference provenance, domain, credentials, or sources")
  }

  for (const [name, credential] of Object.entries(reference.credentials)) {
    if (!isMapping(credential) || !credentialTypes.includes(credential.type)) {
      throw new Error(`Invalid credential ${name}`)
    }
  }
  for (const [name, source] of Object.entries(reference.sources)) {
    if (
      !isMapping(source) ||
      !/^\d{4}-\d{2}-\d{2}$/u.test(source.read) ||
      !Array.isArray(source.from) ||
      source.from.length === 0 ||
      source.from.some(url => typeof url !== "string" || !/^https:\/\//u.test(url) || !URL.canParse(url))
    ) {
      throw new Error(`Invalid sources for ${name}`)
    }
  }
  validateSettings(reference)
  if (provider) {
    if (
      (reference.kind !== "direct" && reference.kind !== "gateway") ||
      !Array.isArray(reference.speaks) ||
      reference.speaks.length === 0 ||
      reference.speaks.some(protocol =>
        !isMapping(protocol) ||
        typeof protocol.format !== "string" ||
        typeof protocol.base_url !== "string",
      ) ||
      (reference.models !== undefined && !isMapping(reference.models))
    ) {
      throw new Error("Invalid provider protocols")
    }
    validateCredentialReferences({ speaks: reference.speaks, models: reference.models }, reference.credentials)
    return
  }

  if (
    !Array.isArray(reference.categories) ||
    reference.categories.some(category => typeof category !== "string") ||
    !isMapping(reference.surfaces) ||
    Object.keys(reference.surfaces).length === 0
  ) {
    throw new Error("Invalid service categories or surfaces")
  }
  for (const [name, surface] of Object.entries(reference.surfaces)) {
    if (
      !referenceSurfaces.includes(name) ||
      (name === "cli"
        ? !Array.isArray(surface) || surface.length === 0 || !surface.every(isMapping)
        : !isMapping(surface)) ||
      (name === "mcp" && typeof surface.url !== "string")
    ) {
      throw new Error(`Invalid service surface ${name}`)
    }
  }
  validateCredentialReferences(reference.surfaces, reference.credentials)
}
