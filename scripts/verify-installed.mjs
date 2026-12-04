import assert from "node:assert/strict"
import { execFileSync } from "node:child_process"
import { createHash } from "node:crypto"
import { copyFile, lstat, mkdir, mkdtemp, readFile, readdir, realpath, rm, writeFile } from "node:fs/promises"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { fileURLToPath } from "node:url"

const [path] = process.argv.slice(2)
if (path === undefined) throw new Error("Supply the npm tarball to install and verify.")

const archive = await realpath(path)
const sha256 = createHash("sha256").update(await readFile(archive)).digest("hex")
const root = await mkdtemp(join(tmpdir(), "integrations-installed-"))
const mcpClient = "@modelcontextprotocol/client@2.4.0"
const tsc = fileURLToPath(new URL("../node_modules/.bin/tsc", import.meta.url))
const environments = [
  { name: "Node", runtime: process.execPath, installer: "npm", args: ["install", "--ignore-scripts", "--no-audit", "--no-fund"] },
  { name: "Bun", runtime: "bun", installer: "bun", args: ["add", "--ignore-scripts"] },
]
const run = (command, args, cwd) =>
  execFileSync(command, args, { cwd, encoding: "utf8", stdio: ["ignore", "pipe", "inherit"], timeout: 120_000 })

try {
  for (const { name, runtime, installer, args } of environments) {
    const consumer = join(root, name.toLowerCase())
    await mkdir(consumer)
    await writeFile(join(consumer, "package.json"), '{"name":"integration-example","private":true,"type":"module"}\n')
    run(installer, [...args, archive, mcpClient], consumer)
    const scope = join(consumer, "node_modules", "@checkfu")
    assert.deepEqual(await readdir(scope), ["integrations"])
    const installed = join(scope, "integrations")
    assert.equal((await lstat(installed)).isSymbolicLink(), false)
    for (const file of ["installed-exports.mjs", "installed-types.ts"]) {
      await copyFile(new URL(`../test/${file}`, import.meta.url), join(consumer, file))
    }
    run(tsc, [
      "--noEmit", "--strict", "--noUncheckedIndexedAccess", "--exactOptionalPropertyTypes",
      "--target", "ES2022", "--module", "NodeNext", "installed-types.ts",
    ], consumer)
    run(runtime, ["installed-exports.mjs"], consumer)
    const report = JSON.parse(run(runtime, [join(installed, "examples", "mcp-catalog.mjs")], consumer))
    assert.deepEqual(report.results.map(({ route, listedPages }) => [route, listedPages]), [
      ["authenticated", 2],
      ["public", 2],
    ])
    assert.equal(report.toolCalls, 0)
    process.stdout.write(`${name} ${run(runtime, ["--version"], consumer).trim()} verified types, exports, signed delivery, and two catalog pages per authorization mode.\n`)
  }
  process.stdout.write(`Verified archive SHA-256 ${sha256}\n`)
} finally {
  await rm(root, { recursive: true, force: true })
}
