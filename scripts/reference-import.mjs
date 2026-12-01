export function projectReference(input, { revision, path, folder }) {
  const sources = Object.fromEntries(
    Object.entries(input.sources).map(([key, { read, from }]) => [key, { read, from }]),
  )
  const publicDefinition = folder === "services"
    ? { categories: input.categories, surfaces: input.surfaces }
    : { kind: input.kind, speaks: input.speaks, models: input.models }
  // Keep the event caveats that the retained setup instructions explicitly point to.
  const setup = input.surfaces?.events?.setup
  const refersToEventGaps = Array.isArray(setup) &&
    setup.some(step => typeof step === "string" && /\bsee the gap on events\b/iu.test(step))
  const gaps = input.gaps?.filter(gap => gap.surface === "settings" ||
    gap.needs.startsWith("settings.") || (refersToEventGaps && gap.surface === "events"))
  return {
    revision,
    path,
    domain: input.domain,
    ...publicDefinition,
    ...(input.settings === undefined ? {} : { settings: input.settings }),
    ...(gaps?.length ? { gaps } : {}),
    credentials: input.credentials,
    sources,
  }
}
import { execFileSync, spawnSync } from "node:child_process"
import { readdir, readFile } from "node:fs/promises"
import { Document, parseDocument } from "yaml"
import { readDefinition, validateReference } from "./catalog-yaml.mjs"

const folders = ["providers", "services"]
const fileName = /^[a-z][a-z0-9-]*\.yaml$/u
const fullRevision = /^[0-9a-f]{40}$/u
const keyFor = ({ folder, file }) => `${folder}/${file}`


function indexRecords(records, label) {
  const paths = new Map()
  const files = new Map()
  for (const record of records) {
    const { folder, file, input } = record
    if (!folders.includes(folder) || !fileName.test(file) ||
        (input !== undefined && file !== `${input.id}.yaml`)) {
      throw new Error(`Invalid ${label} catalog record`)
    }
    const key = keyFor(record)
    if (files.has(file)) throw new Error(`Duplicate ${label} catalog id or path at ${key}`)
    paths.set(key, record)
    files.set(file, record)
  }
  return { paths, files }
}

function reservedTriggerFiles(records) {
  const files = new Set()
  for (const { folder, file } of records) {
    if (folder !== "triggers" || typeof file !== "string" || !fileName.test(file)) {
      throw new Error("Invalid reserved catalog record")
    }
    if (files.has(file)) throw new Error(`Duplicate reserved catalog id at ${folder}/${file}`)
    files.add(file)
  }
  return files
}

function parseDefinition(record, source) {
  try {
    return readDefinition(record.file, source)
  } catch {
    throw new Error(`${keyFor(record)}: expected a valid YAML definition matching its filename`)
  }
}

function checkReference(reference, record) {
  try {
    validateReference(reference, record.folder, record.file)
  } catch (error) {
    throw new Error(`${keyFor(record)}: ${error.message}`, { cause: error })
  }
}

export function planReferenceUpdate({ upstream, current, previous, reserved = [] }) {
  const incoming = indexRecords(upstream, "upstream").paths
  const local = indexRecords(current, "local")
  const old = indexRecords(previous, "previous").paths
  const reservedFiles = reservedTriggerFiles(reserved)
  const changes = []
  const conflicts = []
  const notices = []

  const inventory = [...new Set([...incoming.keys(), ...local.paths.keys()])].sort()
  for (const key of inventory) {
    const next = incoming.get(key)
    const existing = local.paths.get(key)
    const definition = existing === undefined ? undefined : parseDefinition(existing, existing.source)
    if (definition?.reference !== undefined) checkReference(definition.reference, existing)

    if (next === undefined) {
      if (definition.reference !== undefined) {
        const { folder, file } = existing
        const runtime = folder === "services"
          ? Object.hasOwn(definition, "surfaces")
          : Object.hasOwn(definition, "endpoints") || Object.hasOwn(definition, "auth")
        conflicts.push({ code: "removed-reference", folder, file, runtime })
      }
      continue
    }

    const { folder, file, input } = next
    const reference = projectReference(input, next)
    checkReference(reference, next)
    const existingFolder = reservedFiles.has(file) ? "triggers" : local.files.get(file)?.folder
    if ((definition !== undefined && definition.reference === undefined) ||
        (existingFolder !== undefined && existingFolder !== folder)) {
      conflicts.push({ code: "local-id-collision", folder, file, existingFolder })
      continue
    }

    const document = existing === undefined
      ? new Document({ format: 1, id: input.id, name: input.name })
      : parseDocument(existing.source)
    if (definition !== undefined && definition.name !== input.name) {
      const previousName = old.get(key)?.input.name
      if (previousName === undefined) {
        conflicts.push({ code: "previous-name-unavailable", folder, file })
        continue
      }
      if (definition.name === previousName) document.set("name", input.name)
      else notices.push({ code: "local-name-preserved", folder, file })
    }
    document.set("reference", reference)
    const contents = document.toString({ lineWidth: 100 })
    if (contents !== existing?.source) {
      changes.push({ folder, file, action: existing === undefined ? "add" : "update", contents })
    }
  }
  return { changes, conflicts, notices }
}

async function readCatalogFolder(catalog, folder) {
  const directory = new URL(`${folder}/`, catalog)
  const files = (await readdir(directory)).filter(file => file.endsWith(".yaml")).sort()
  return Promise.all(files.map(async file => ({
    folder, file, source: await readFile(new URL(file, directory), "utf8"),
  })))
}

/** Read the committed upstream and local snapshots without changing either checkout. */
export async function readReferenceInputs({ checkout, revision, catalog, offline = false }) {
  if (!checkout || !fullRevision.test(revision)) throw new Error("Expected a reference checkout and full commit SHA")
  const gitOptions = {
    encoding: "utf8",
    ...(offline ? {
      stdio: ["ignore", "pipe", "pipe"],
      env: { ...process.env, GIT_NO_LAZY_FETCH: "1", GIT_OPTIONAL_LOCKS: "0" },
    } : {}),
  }
  const git = (...args) => execFileSync("git", ["-C", checkout, ...args], gitOptions)
  const sourceFolders = { checked: "services", providers: "providers" }
  const tree = git("ls-tree", "-rz", "--name-only", revision, "catalog/checked", "catalog/providers")
  const upstream = tree.split("\0").filter(path => path.endsWith(".yaml")).sort().map(path => {
    const [, source, file, extra] = path.split("/")
    const folder = sourceFolders[source]
    if (extra !== undefined || folder === undefined || !fileName.test(file)) {
      throw new Error("Upstream YAML must have a catalog folder and an ID filename")
    }
    return { folder, file, path, revision, input: parseDefinition({ folder, file }, git("show", `${revision}:${path}`)) }
  })
  for (const folder of folders) {
    if (!upstream.some(record => record.folder === folder)) throw new Error(`No upstream YAML for ${folder} at ${revision}`)
  }
  const [managed, triggerRecords] = await Promise.all([
    Promise.all(folders.map(folder => readCatalogFolder(catalog, folder))),
    readCatalogFolder(catalog, "triggers"),
  ])
  const current = managed.flat()
  const reserved = triggerRecords.map(({ folder, file, source }) => {
    parseDefinition({ folder, file }, source)
    return { folder, file }
  })
  const incoming = indexRecords(upstream, "upstream").paths
  const previous = []
  for (const record of current) {
    const candidate = incoming.get(keyFor(record))
    if (candidate === undefined) continue
    const definition = parseDefinition(record, record.source)
    const { reference } = definition
    if (reference === undefined || definition.name === candidate.input.name) continue
    checkReference(reference, record)
    const result = spawnSync("git", ["-C", checkout, "show", `${reference.revision}:${reference.path}`],
      gitOptions)
    if (result.error !== undefined) throw result.error
    if (result.status === 0) {
      previous.push({ folder: record.folder, file: record.file, input: parseDefinition(record, result.stdout) })
    }
  }
  return { upstream, current, previous, reserved }
}
