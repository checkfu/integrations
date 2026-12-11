import { readFile, rename, writeFile } from "node:fs/promises"
import { parseArgs } from "node:util"
import { addressKey, registryOwnsAddress } from "./index-records.mjs"
import { classifyMcp, makeProbeRequest, qualifiedObservation } from "./mcp-probe.mjs"

const { positionals, values } = parseArgs({
	args: process.argv.slice(2),
	allowPositionals: true,
	options: { id: { type: "string" }, limit: { type: "string" }, sample: { type: "boolean" } },
})
const limit = values.limit === undefined ? Number.POSITIVE_INFINITY : Number(values.limit)
if (
	positionals.length !== 0 ||
	values.id === "" ||
	(limit !== Number.POSITIVE_INFINITY && (!Number.isSafeInteger(limit) || limit < 1))
) {
	throw new Error(
		"Usage: node scripts/probe-index.mjs [--id registry-id] [--limit positive-integer] [--sample]",
	)
}

const folder = new URL("../catalog/index/", import.meta.url)
async function read(file, missing) {
	try {
		return await readFile(new URL(file, folder), "utf8")
	} catch (error) {
		if (missing && error instanceof Error && "code" in error && error.code === "ENOENT") {
			return ""
		}
		throw error
	}
}
const rowsOf = (text) =>
	text
		.split("\n")
		.filter(Boolean)
		.map((line) => JSON.parse(line))
const input = rowsOf(
	await read("official-candidates.jsonl", values.id !== undefined && values.sample === true),
)
const previous = new Map(
	rowsOf(await read("official.jsonl", true)).map((row) => [addressKey(row.url), row]),
)
const candidates = new Map(
	[...previous.values(), ...input].map((row) => [addressKey(row.url), row]),
)
const targets = [...candidates.entries()]
	.filter(([, row]) => values.id === undefined || row.id === values.id)
	.slice(0, limit)
if (values.id !== undefined && targets.length === 0) {
	throw new Error(`No registry entries for ${values.id}`)
}
const send = makeProbeRequest()
const date = new Date().toISOString().slice(0, 10)
const counts = {}
const outcomes = new Map()
let next = 0
const wait = Array.from({ length: Math.min(24, targets.length) }, async () => {
	while (next < targets.length) {
		const [key, row] = targets[next++]
		if (
			key === null ||
			row.source !== "official" ||
			!registryOwnsAddress(row.id, new URL(row.url).hostname)
		) {
			continue
		}
		const {
			checked: _checked,
			failedWeeks: _failedWeeks,
			lastFailureWeek: _lastFailureWeek,
			registration: _registration,
			status: _status,
			...candidate
		} = row
		const registration = await classifyMcp(candidate, send).catch(() => null)
		const observed = registration ?? "unconfirmed"
		counts[observed] = (counts[observed] ?? 0) + 1
		outcomes.set(key, { url: row.url, registration: observed })
		const result = qualifiedObservation(candidate, registration, date, previous.get(key))
		if (result !== null) {
			previous.set(key, result)
		}
	}
})
await Promise.all(wait)
console.log(
	JSON.stringify({
		checked: date,
		addresses: targets.length,
		observations: counts,
		retained: previous.size,
	}),
)
if (values.id !== undefined) {
	for (const [key] of targets) {
		const outcome = outcomes.get(key)
		if (outcome !== undefined) {
			console.log(JSON.stringify(outcome))
		}
	}
}
if (!values.sample) {
	const output = new URL("official.jsonl", folder)
	const nextFile = new URL(output.href + "." + process.pid)
	const sorted = [...previous.values()].sort(
		(left, right) =>
			left.id.localeCompare(right.id, "en") || left.url.localeCompare(right.url, "en"),
	)
	await writeFile(nextFile, sorted.map((row) => JSON.stringify(row)).join("\n") + "\n")
	await rename(nextFile, output)
}
