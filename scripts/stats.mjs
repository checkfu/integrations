import { readFile, readdir, writeFile } from "node:fs/promises"
import { readDefinition } from "./catalog-yaml.mjs"
import { evaluateCatalogConformance } from "./catalog-conformance.mjs"
import { webhookEvidence } from "./evidence.mjs"
import { catalog } from "@checkfu/integrations/catalog"
import { indexedConnectors, indexedProviders } from "@checkfu/integrations/index"
import { forms } from "@checkfu/integrations/validate"

const catalogDirectory = new URL("../catalog/", import.meta.url)
const targetsFile = await readFile(new URL("targets.csv", catalogDirectory), "utf8")
const [targetHeader, ...targets] = targetsFile.trimEnd().split(/\r?\n/u)
const expectedHeader = "rank,service,group,directories_listing_it,catalog_id_today"
if (targetHeader !== expectedHeader) {
	throw new Error("Unexpected targets.csv columns.")
}

async function definitions(folder) {
	const directory = new URL(`${folder}/`, catalogDirectory)
	const names = (await readdir(directory)).filter((name) => name.endsWith(".yaml"))
	return Promise.all(
		names.map(async (name) =>
			readDefinition(name, await readFile(new URL(name, directory), "utf8")),
		),
	)
}

const [services, providers] = await Promise.all([definitions("services"), definitions("providers")])
const serviceSurfaces = services.map((service) => service.reference?.surfaces ?? {})
const probes = Object.values(
	JSON.parse(await readFile(new URL("probes.json", catalogDirectory), "utf8")),
)
const probeResults = probes
	.flatMap((entry) => Object.values(entry))
	.filter((result) => result.skipped === undefined)
const capabilities = catalog.flatMap((entry) => entry.capabilities)
const supported = (surface) =>
	capabilities.filter((item) => item.surface === surface && item.supported).length
const nativeWebhooks = catalog.filter(
	(entry) =>
		entry.id !== "webhook" &&
		entry.capabilities.some((item) => item.surface === "webhook" && item.supported),
).length
const listed = (surface) =>
	serviceSurfaces.filter((definition) => definition[surface] !== undefined).length
const withFields = (surface, field) =>
	serviceSurfaces.filter((definition) => definition[surface]?.[field] !== undefined).length
const pollingServices = serviceSurfaces.filter(({ poll }) => (poll?.length ?? 0) > 0)
const pollCount = pollingServices.reduce((sum, { poll }) => sum + poll.length, 0)
const explicitlyListedActions = serviceSurfaces.reduce(
	(sum, definition) => sum + (definition.api?.actions?.length ?? 0),
	0,
)
const catalogIds = new Set(catalog.map((entry) => entry.id))
const ranked = targets
	.filter((row) => /^\d+,/u.test(row))
	.map((row) => {
		const [rank, ...columns] = row.split(",")
		const name = columns.slice(0, -3).join(",").replaceAll(/^"|"$/gu, "").replaceAll('""', '"')
		return { rank, name, id: columns.at(-1) }
	})
const assigned = ranked.map((row) => row.id).filter(Boolean)
const registered = new Set(assigned)
if (registered.size !== assigned.length || [...registered].some((id) => !catalogIds.has(id))) {
	throw new Error("Ranked targets must refer to unique definitions in the catalog.")
}

const missingAssignments = ranked
	.filter((row) => !row.id)
	.flatMap(({ rank, name }) => {
		const matches = catalog.filter(
			(entry) => !registered.has(entry.id) && entry.name.toLowerCase() === name.toLowerCase(),
		)
		return matches.length === 1 ? [`${rank} ${name} → ${matches[0].id}`] : []
	})
if (missingAssignments.length > 0) {
	throw new Error(
		"Assign the reviewed matching definitions in catalog/targets.csv:\n" +
			missingAssignments.join("\n"),
	)
}
const matched = registered.size
const conformanceSummary = evaluateCatalogConformance().summary
const tiers = conformanceSummary.evidenceTiers
const rows = [
	["Ranked definitions", ranked.length, matched, `${ranked.length - matched} remaining`],
	["Curated services", services.length, "—", "Vendor sources in definitions"],
	["Model providers", providers.length, supported("inference"), ""],
	[
		"Indexed model providers",
		indexedProviders.length,
		indexedProviders.filter((entry) => entry.status === "active").length,
		"Unreviewed; credential-free probes",
	],
	["Curated MCP servers", listed("mcp"), supported("mcp"), ""],
	[
		"Indexed MCP servers",
		indexedConnectors.length,
		indexedConnectors.filter((entry) => entry.status === "active").length,
		"Credential-free probes",
	],
	[
		"Vendor webhook sources",
		listed("events"),
		nativeWebhooks,
		"Vendor SDK and documentation-based checks",
	],
	["Standard Webhooks", 1, supported("webhook") - nativeWebhooks, "Reference implementation check"],
	[
		"Webhook subscriptions",
		withFields("events", "subscribe"),
		serviceSurfaces.filter(({ events }) => events?.subscribe?.response_example !== undefined)
			.length,
		"Documented create receipts",
	],
	[
		"Subscription request fixtures",
		serviceSurfaces.filter(({ events }) => events?.subscribe?.request !== undefined).length,
		serviceSurfaces.filter(
			({ events }) => events?.subscribe?.response_example?.request !== undefined,
		).length,
		"Exact HTTP method, destination, and body",
	],
	["Polling recipes", pollCount, pollCount, "Vendor response fixtures"],
	[
		"Polling services",
		pollingServices.length,
		pollingServices.length,
		"Distinct services with a recipe",
	],
	["Services with an API base", withFields("api", "base_url"), supported("api"), ""],
	[
		"Credential checks",
		withFields("api", "check"),
		withFields("api", "check"),
		"Request and response fixtures",
	],
	["API actions", explicitlyListedActions, explicitlyListedActions, "Request builders"],
	[
		"Credential-free catalog probes",
		probeResults.length,
		probeResults.filter((result) => result.ok === true).length,
		`${probeResults.filter((result) => result.ok === false).length} suspect, ${services.filter((service) => service.reference?.probe === false).length} opted out`,
	],
	[
		"Linked OpenAPI documents",
		serviceSurfaces.filter(({ api }) => api?.type === "openapi").length,
		serviceSurfaces.filter(({ api }) => api?.type === "openapi" && api.description !== undefined)
			.length,
		"Import metadata",
	],
	["Channels", listed("channel"), supported("channel"), "Vendor SDK and message examples"],
	[
		"Guided custom surfaces",
		Object.keys(forms).length,
		Object.keys(forms).length,
		"Package forms for MCP, polls, channels, providers, and webhooks",
	],
	[
		"Executable catalog conformance",
		conformanceSummary.rowsTotal,
		conformanceSummary.customParityPassed,
		`probe ${tiers.observedProbe}, contract ${tiers.scriptedContract.sdk + tiers.scriptedContract.example + tiers.scriptedContract.openapi}, runtime ${tiers.scriptedRuntime.emulateDev + tiers.scriptedRuntime.localFixture}, live ${tiers.authorizedLive}`,
	],
	...[
		["inference", "Model provider"],
		["api", "API"],
		["mcp", "MCP"],
		["cli", "CLI"],
		["webhook", "Webhook"],
		["poll", "Polling"],
		["channel", "Channel"],
	].map(([surface, label]) => {
		const onSurface = capabilities.filter((item) => item.surface === surface)
		const levels = ["sdk", "example", "openapi", "probe", "none"]
			.map((level) => `${level} ${onSurface.filter((item) => item.evidence === level).length}`)
			.join(", ")
		return [`${label} evidence`, onSurface.length, "—", levels]
	}),
]

const sortedEvidence = services
	.map((definition) => [definition.id, webhookEvidence(definition.id, definition)])
	.sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))
const checked = sortedEvidence
	.filter(([, evidence]) => evidence === "sdk")
	.map(([id]) => id)
	.join(", ")
const examples = sortedEvidence
	.filter(([, evidence]) => evidence === "example")
	.map(([id]) => id)
	.join(", ")
const gaps = sortedEvidence
	.filter(([, evidence]) => evidence === "unverified")
	.map(([id]) => id)
	.join(", ")
const start = "<!-- catalog-coverage:start -->"
const end = "<!-- catalog-coverage:end -->"
const table = [
	"| Surface | Listed | Supported | Evidence |",
	"| --- | ---: | ---: | --- |",
	...rows.map((row) => `| ${row.join(" | ")} |`),
	"",
	`SDK checks cover ${checked}.`,
	...(examples === "" ? [] : [`Documentation-based checks cover ${examples}.`]),
	`Sources awaiting vendor evidence include ${gaps}.`,
].join("\n")

const [command, ...extra] = process.argv.slice(2)
if (
	extra.length !== 0 ||
	(command !== undefined && command !== "--check" && command !== "--write")
) {
	throw new Error("Usage: bun run stats [--check|--write]")
}
if (command === undefined) {
	console.log(table)
} else {
	const readmePath = new URL("../README.md", import.meta.url)
	const readme = await readFile(readmePath, "utf8")
	const startIndex = readme.indexOf(start)
	const endIndex = readme.indexOf(end)
	if (startIndex === -1 || endIndex < startIndex) {
		throw new Error("README catalog coverage markers are missing.")
	}
	const updated =
		readme.slice(0, startIndex + start.length) + "\n" + table + "\n" + readme.slice(endIndex)
	if (command === "--write") {
		await writeFile(readmePath, updated)
	} else if (readme !== updated) {
		throw new Error("README catalog coverage is stale. Run bun run stats --write.")
	}
}
