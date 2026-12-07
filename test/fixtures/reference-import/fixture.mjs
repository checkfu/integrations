import { execFileSync, spawnSync } from "node:child_process"
import { cp, mkdir, mkdtemp, readdir, readFile, rm, symlink, writeFile } from "node:fs/promises"
import { tmpdir } from "node:os"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"
import { stringify } from "yaml"

const repository = fileURLToPath(new URL("../../../", import.meta.url))
const sources = { api: { read: "2026-11-30", from: ["https://docs.example.com"], note: "Source notes stay upstream." } }

export function service(id, name = id) {
  return {
    format: 1, id, name, domain: "example.com", categories: ["communications"],
    credentials: { secret: { type: "secret", label: "Signing token", fields: [{ id: "token", label: "Token" }] } },
    surfaces: { mcp: { url: "https://example.com/mcp", accepts: [{ credential: "secret" }] } },
    sources,
  }
}

export function provider(id) {
  return {
    format: 1, id, name: "Fixture Provider", domain: "example.com", kind: "direct",
    credentials: {},
    speaks: [{ format: "openai-completions", base_url: "https://example.com/{account_id}/v1" }],
    settings: [{ id: "account_id", label: "Account ID" }],
    sources,
  }
}

export const inputRecord = (input, revision = "a".repeat(40), folder = "services") => ({
  folder,
  file: `${input.id}.yaml`,
  input,
  revision,
  path: `catalog/${folder === "services" ? "checked" : "providers"}/${input.id}.yaml`,
})

export async function writeFiles(root, files) {
  for (const [path, data] of Object.entries(files)) {
    const target = join(root, path)
    await mkdir(dirname(target), { recursive: true })
    await writeFile(target, typeof data === "string" ? data : stringify(data))
  }
}

export async function snapshot(directory) {
  const paths = (await readdir(directory, { recursive: true, withFileTypes: true }))
    .filter(entry => entry.isFile())
    .map(entry => join(entry.parentPath, entry.name).slice(directory.length + 1))
    .sort()
  return Object.fromEntries(await Promise.all(
    paths.map(async path => [path, await readFile(join(directory, path), "utf8")]),
  ))
}

export async function withReferenceFixture(run) {
  const root = await mkdtemp(join(tmpdir(), "checkfu-reference-fixture-"))
  try {
    const checkout = join(root, "upstream")
    const destination = join(root, "destination")
    await Promise.all([
      mkdir(checkout),
      mkdir(join(destination, "catalog", "services"), { recursive: true }),
      mkdir(join(destination, "catalog", "providers"), { recursive: true }),
      mkdir(join(destination, "catalog", "triggers"), { recursive: true }),
    ])
    await cp(join(repository, "scripts"), join(destination, "scripts"), { recursive: true })
    await symlink(join(repository, "node_modules"), join(destination, "node_modules"), "junction")
    const git = (...args) => execFileSync("git", [
      "-C", checkout, "-c", "user.name=Fixture", "-c", "user.email=fixture@example.com",
      "-c", "commit.gpgSign=false", "-c", "core.hooksPath=/dev/null", ...args,
    ], { encoding: "utf8" })
    git("init", "--quiet")
    const commit = () => {
      git("add", "--all")
      git("commit", "--quiet", "-m", "Update fixture catalog")
      return git("rev-parse", "HEAD").trim()
    }
    const runImport = revision => spawnSync(
      "bun", ["scripts/import-reference.mjs", checkout, revision], { cwd: destination, encoding: "utf8" },
    )
    return await run({ checkout, destination, commit, runImport })
  } finally {
    await rm(root, { recursive: true, force: true })
  }
}
