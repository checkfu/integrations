import { mkdir, writeFile } from "node:fs/promises"
import { join } from "node:path"
import { pathToFileURL } from "node:url"
import { catalog } from "@checkfu/integrations/catalog"
import { connectors, mcpUrl } from "@checkfu/integrations/connectors"
import { mcpSetup } from "@checkfu/integrations/mcp-setup"
import { makeProbeRequest, mcpProbeAddress, probeMcpRegistrationMethods } from "./mcp-probe.mjs"

const maxConcurrent = 12

function curatedMcpVariants(setup) {
	const match = /^https:\/\/\{([A-Za-z][A-Za-z0-9_-]*)\.mcp\}(?:\/[^{}]*)?$/u.exec(setup.url)
	if (match === null) {
		return []
	}
	const setting = setup.settings.find(({ id }) => id === match[1])
	if (setting?.choices === undefined) {
		return []
	}
	const choices = setting.choices.filter(
		({ hosts, surfaces }) =>
			typeof hosts?.mcp === "string" && (surfaces === undefined || surfaces.includes("mcp")),
	)
	const connector = {
		name: setup.name,
		mcp: { url: setup.url },
		credentials: {},
		settings: setup.settings,
	}
	return choices.map(({ value }) => {
		const variant = { setting: setting.id, value }
		try {
			const url = mcpProbeAddress(mcpUrl(connector, { [setting.id]: value }))?.href ?? null
			return { variant, url }
		} catch {
			return { variant, url: null }
		}
	})
}

/**
 * @param {ReadonlyArray<{
 *   readonly id: string,
 *   readonly capabilities: ReadonlyArray<{ readonly kind: string, readonly surface: string, readonly supported: boolean }>,
 * }>} [entries]
 * @param {Readonly<Record<string, { readonly mcp: { readonly url?: string, readonly registration?: string } }>>} [definitions]
 */
export function curatedMcpInputs(entries = catalog, setupFor = mcpSetup, definitions = connectors) {
	return entries
		.flatMap(({ id, capabilities }) => {
			const capability = capabilities.find(
				(item) => item.kind === "connector" && item.surface === "mcp",
			)
			if (capability === undefined) {
				return []
			}
			const setup = setupFor(id)
			const rawAddress = setup?.url
			const template =
				typeof rawAddress === "string" &&
				rawAddress.startsWith("https://") &&
				/\{[^{}]+\}/u.test(rawAddress)
			const url = template ? rawAddress : (mcpProbeAddress(rawAddress)?.href ?? null)
			const declaredAuthentication = [
				...new Set(
					(setup?.authentication ?? []).map((method) =>
						method.kind === "header" && method.format === "bearer" ? "bearer" : method.kind,
					),
				),
			].sort()
			const declaredRegistration = definitions[id]?.mcp?.registration ?? null
			const skipReason = !capability.supported
				? "unsupported"
				: setup === undefined
					? "missing_setup"
					: template
						? "address_template"
						: url === null
							? "address_refused"
							: null
			const row = { id, url, declaredAuthentication, declaredRegistration, skipReason }
			const variants = skipReason === "address_template" ? curatedMcpVariants(setup) : []
			return variants.length === 0
				? [row]
				: variants.map((variant) => ({
						...row,
						...variant,
						skipReason: variant.url === null ? "address_refused" : null,
					}))
		})
		.sort((left, right) => (left.id < right.id ? -1 : left.id > right.id ? 1 : 0))
}

async function observe(url, send) {
	let isFirst = true
	let initialHttpStatus = null
	let requestFailed = false
	const observedRegistrations = await probeMcpRegistrationMethods(
		{ url, transport: "streamable-http", auth: "unknown" },
		async (target, request) => {
			try {
				const response = await send(target, request)
				if (isFirst) {
					initialHttpStatus = response?.status ?? null
				}
				isFirst = false
				return response
			} catch (error) {
				requestFailed = true
				throw error
			}
		},
		{ strictDiscovery: true },
	).catch(() => [])
	const observedRegistration = observedRegistrations[0] ?? null
	return {
		observedRegistration,
		observedRegistrations,
		initialHttpStatus,
		status: observedRegistration === null ? "inconclusive" : "observed",
		reason:
			observedRegistration === null
				? requestFailed
					? "request_failed"
					: "no_discovery_evidence"
				: null,
	}
}

export async function reportCuratedMcp(inputs, send, { now = new Date() } = {}) {
	if (inputs.length === 0) {
		throw new Error("No curated MCP connectors found")
	}
	const targets = [
		...new Set(inputs.filter(({ skipReason }) => skipReason === null).map(({ url }) => url)),
	]
	const observations = new Map()
	let next = 0
	await Promise.all(
		Array.from({ length: Math.min(maxConcurrent, targets.length) }, async () => {
			while (next < targets.length) {
				const url = targets[next++]
				observations.set(url, await observe(url, send))
			}
		}),
	)
	const curated = new Set(inputs.map(({ id }) => id)).size
	const summary = {
		curated,
		uniqueTargets: targets.length,
		observed: 0,
		inconclusive: 0,
		unprobed: 0,
		mismatches: 0,
	}
	const entries = inputs.map(({ skipReason, ...input }) => {
		const observed =
			skipReason === null
				? observations.get(input.url)
				: {
						status: "unprobed",
						reason: skipReason,
						observedRegistration: null,
						observedRegistrations: [],
						initialHttpStatus: null,
					}
		const declarationDiffers =
			input.declaredRegistration !== null &&
			observed.observedRegistration !== null &&
			!observed.observedRegistrations.includes(input.declaredRegistration)
		summary[observed.status]++
		if (declarationDiffers) {
			summary.mismatches++
		}
		return { ...input, ...observed, declarationDiffers }
	})
	return { checkedAt: now.toISOString(), summary, entries }
}

const unprobedReasons = {
	address_template: "address template",
	address_refused: "address outside public HTTPS policy",
	unsupported: "catalog capability unsupported",
	missing_setup: "installed setup missing",
}

function summaryResult({ status, reason, initialHttpStatus, declarationDiffers }) {
	if (status === "unprobed") {
		return `unprobed (${unprobedReasons[reason]})`
	}
	if (status === "observed") {
		return declarationDiffers ? "declaration differs" : "observed"
	}
	if (reason === "request_failed") {
		return "inconclusive (request failed)"
	}
	return initialHttpStatus === null
		? "inconclusive (no discovery evidence)"
		: `inconclusive (HTTP ${initialHttpStatus})`
}

export function formatCuratedMcpSummary({ checkedAt, summary, entries }) {
	const results = entries.map((entry) => {
		const connector =
			entry.variant === undefined
				? entry.id
				: `${entry.id} (${entry.variant.setting}=${entry.variant.value})`
		const registrations =
			entry.observedRegistrations?.join(", ") || entry.observedRegistration || "—"
		return `| ${connector} | ${entry.declaredAuthentication.join(", ") || "—"} | ${entry.declaredRegistration ?? "—"} | ${registrations} | ${summaryResult(entry)} |`
	})
	return [
		"## Curated MCP discovery",
		"",
		`Checked at ${checkedAt} with ${summary.uniqueTargets} distinct public addresses for ${summary.curated} curated entries.`,
		`The report has ${summary.observed} observed, ${summary.inconclusive} inconclusive, ${summary.unprobed} unprobed results, and ${summary.mismatches} differing registration declarations.`,
		"",
		"This report uses anonymous Streamable HTTP initialization and public metadata. `none` records a public handshake and absent conventional OAuth resource metadata. Client registration, authorization, and tool access require separate verification.",
		"",
		"| Connector | Declared authentication | Declared registration | Observed registration methods | Result |",
		"| --- | --- | --- | --- | --- |",
		...results,
		"",
	].join("\n")
}

export async function writeCuratedMcpReport(directory, report) {
	await mkdir(directory, { recursive: true })
	await Promise.all([
		writeFile(
			join(directory, "curated-mcp-discovery.json"),
			JSON.stringify(report, null, 2) + "\n",
		),
		writeFile(join(directory, "curated-mcp-discovery.md"), formatCuratedMcpSummary(report)),
	])
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
	const [directory, ...extra] = process.argv.slice(2)
	if (!directory || extra.length > 0) {
		throw new Error("Usage: node scripts/curated-mcp-discovery.mjs <output-directory>")
	}
	await writeCuratedMcpReport(
		directory,
		await reportCuratedMcp(curatedMcpInputs(), makeProbeRequest()),
	)
}
