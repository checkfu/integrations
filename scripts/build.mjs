import { rm } from "node:fs/promises"
import { fileURLToPath } from "node:url"

const directory = new URL("../", import.meta.url)
await rm(new URL("dist/", directory), { recursive: true, force: true })
const compiler = Bun.spawn(["bun", "run", "tsc", "--project", "tsconfig.build.json"], {
  cwd: fileURLToPath(directory),
  stdout: "inherit",
  stderr: "inherit",
})
process.exit(await compiler.exited)
