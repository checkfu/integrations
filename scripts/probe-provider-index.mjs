import { readFile, rename, writeFile } from "node:fs/promises"
import { parseArgs } from "node:util"
import { makeProbeRequest } from "./mcp-probe.mjs"
import {
	answersAsApi,
	probeAddress,
	providerObservation,
	readRows,
	writeRows,
} from "./provider-index-records.mjs"

const { positionals, values } = parseArgs({
	args: process.argv.slice(2),
	allowPositionals: true,
	options: { id: { type: "string" }, sample: { type: "boolean" } },
})
if (positionals.length !== 0 || values.id === "") {
	throw new Error("Usage: node scripts/probe-provider-index.mjs [--id provider-id] [--sample]")
}

const file = new URL("../catalog/index/providers.jsonl", import.meta.url)
const rows = readRows(await readFile(file, "utf8"))
const targets = rows.filter((row) => values.id === undefined || row.id === values.id)
if (values.id !== undefined && targets.length === 0) {
	throw new Error(`No indexed provider named ${values.id}`)
}

// One credential-free GET per entry. The request carries no key, follows no redirect, and is
// pinned to a DNS answer already checked to be public.
const send = makeProbeRequest()
const date = new Date().toISOString().slice(0, 10)
const answers = {}
const results = new Map()
let next = 0
await Promise.all(
	Array.from({ length: Math.min(24, targets.length) }, async () => {
		while (next < targets.length) {
			const row = targets[next++]
			let status = "unreachable"
			try {
				const response = await send(probeAddress(row), {
					method: "GET",
					headers: { accept: "application/json" },
				})
				status = response?.status ?? status
			} catch (error) {
				// Only a successful answer has its body read, so a body past the limit is a long list.
				if (error instanceof Error && error.message === "Response exceeded its byte limit") {
					status = 200
				}
			}
			answers[status] = (answers[status] ?? 0) + 1
			results.set(row.id, providerObservation(row, answersAsApi(status), date))
		}
	}),
)
const probed = rows.flatMap((row) => {
	if (!results.has(row.id)) {
		return [row]
	}
	const result = results.get(row.id)
	return result === null ? [] : [result]
})
console.log(
	JSON.stringify({
		checked: date,
		addresses: targets.length,
		answers,
		retained: probed.length,
		active: probed.filter((row) => row.status === "active").length,
	}),
)
if (!values.sample) {
	const staging = new URL(file.href + "." + process.pid)
	await writeFile(staging, writeRows(probed))
	await rename(staging, file)
}
