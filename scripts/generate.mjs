import { mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises"
import {
	definitionSources,
	readDefinition,
	staleSourceLines,
	validateReference,
} from "./catalog-yaml.mjs"
import { capabilityEvidence, webhookEvidence } from "./evidence.mjs"
import { webhookPlan } from "../src/webhook-plan.ts"
import { configuredWebhookSetup } from "../src/webhook-setup-plan.ts"
import { verifiedIndex } from "./index-records.mjs"
import { curatedProviders, verifiedProviderIndex } from "./provider-index-records.mjs"
import { readAuthorizationOptions } from "./oauth-authorization.mjs"

const [flag, days, ...extra] = process.argv.slice(2)
const check = flag === "--check"
const stale = flag === "--stale"
if (
	stale &&
	(!/^\d+$/u.test(days ?? "") || !Number.isSafeInteger(Number(days)) || extra.length > 0)
) {
	throw new Error("Usage: bun run generate --stale <days>")
}
const source = new URL("../catalog/", import.meta.url)
const output = new URL("../src/generated/", import.meta.url)
// Written by scripts/openapi-conformance.mjs, which reads the vendors' documents over the network.
const conformance = JSON.parse(await readFile(new URL("openapi-conformance.json", source), "utf8"))
// Written by scripts/probe-catalog.mjs, which sends credential-free requests to the vendors.
const probes = JSON.parse(await readFile(new URL("probes.json", source), "utf8"))

async function readFolder(folder) {
	const directory = new URL(`${folder}/`, source)
	const files = (await readdir(directory)).filter((file) => file.endsWith(".yaml")).sort()
	return Promise.all(
		files.map(async (file) => {
			const path = `catalog/${folder}/${file}`
			try {
				const document = readDefinition(file, await readFile(new URL(file, directory), "utf8"))
				const { format: _format, id, ...definition } = document
				validateReference(definition.reference, folder)
				return [id, definition]
			} catch (error) {
				throw new Error(`${path}: ${error.message}`, { cause: error })
			}
		}),
	)
}

async function emit(exportName, contents) {
	const target = new URL(`${exportName}.ts`, output)
	if (check) {
		let current = null
		try {
			current = await readFile(target, "utf8")
		} catch (error) {
			if (!(error instanceof Error && "code" in error && error.code === "ENOENT")) {
				throw error
			}
		}
		if (current !== contents) {
			throw new Error(`src/generated/${exportName}.ts is out of date. Run bun run generate.`)
		}
		return
	}
	await writeFile(target, contents)
}

function render(entries, folder, exportName, typeName, project) {
	const projected = entries.map(([id, definition]) => [id, project(definition, id)])
	const data = JSON.stringify(
		Object.fromEntries(projected.filter(([, entry]) => entry !== null)),
		null,
		2,
	)
	return emit(
		exportName,
		[
			`// Generated from catalog/${folder}/ by bun run generate.`,
			`import type { ${typeName} } from "../${exportName}.js"`,
			"",
			`export const ${exportName.replaceAll("-", "_")} = ${data} as const satisfies Readonly<Record<string, ${typeName}>>`,
			"",
		].join("\n"),
	)
}

async function prepareModules(folder, entries) {
	const directory = new URL(`${folder}/`, output)
	if (!check) {
		await mkdir(directory, { recursive: true })
	}
	const expected = new Set(entries.map(([id]) => `${id}.ts`))
	for (const file of await readdir(directory)) {
		if (!file.endsWith(".ts") || expected.has(file)) {
			continue
		}
		if (check) {
			throw new Error(`Generated module ${folder}/${file} is obsolete. Run bun run generate.`)
		}
		await rm(new URL(file, directory))
	}
}

async function renderDefinitions(folder, entries, type) {
	await prepareModules(folder, entries)
	await Promise.all(
		entries.map(([id, definition]) =>
			emit(
				`${folder}/${id}`,
				[
					`// Generated from catalog/${folder}/${id}.yaml by bun run generate.`,
					`import type { ${type} } from "../../definition.js"`,
					"",
					`export default ${JSON.stringify({ format: 1, id, ...definition }, null, 2)} as const satisfies ${type}`,
					"",
				].join("\n"),
			),
		),
	)
}

const alias = (id) => "connector_" + id.replaceAll("-", "_")

async function renderConnectors(services) {
	const entries = services.flatMap(([id, { name, reference }]) => {
		const mcp = reference.surfaces.mcp
		if (mcp === undefined) {
			return []
		}
		const credentials = Object.fromEntries(
			(mcp.accepts ?? []).map(({ credential }) => [credential, reference.credentials[credential]]),
		)
		const auth = [
			...(mcp.accepts?.some(
				({ credential, send }) =>
					credentials[credential].type === "secret" &&
					send?.header?.toLowerCase() === "authorization" &&
					send.value === "Bearer {token}",
			)
				? ["bearer"]
				: []),
			...(mcp.accepts?.some(({ credential }) => credentials[credential].type === "oauth_discovered")
				? ["oauth"]
				: []),
		]
		return [
			[
				id,
				{ name, mcp, credentials, settings: reference.settings },
				{ name, mcp: { url: mcp.url, auth } },
			],
		]
	})
	await prepareModules("connectors", entries)
	await Promise.all(
		entries.map(([id, connector, preset]) =>
			emit(
				`connectors/${id}`,
				[
					`// Generated from catalog/services/${id}.yaml by bun run generate.`,
					'import type { ConnectorDefinition } from "../../connectors.js"',
					"",
					`export default ${JSON.stringify(connector, null, 2)} as const satisfies ConnectorDefinition`,
					"",
					`export const preset = ${JSON.stringify(preset)} as const`,
					"",
				].join("\n"),
			),
		),
	)
	return emit(
		"connectors",
		[
			"// Generated from catalog/services/ by bun run generate.",
			...entries.map(([id]) => `import ${alias(id)} from "./connectors/${id}.js"`),
			"",
			"export const connectors = {",
			...entries.map(([id]) => `  "${id}": ${alias(id)},`),
			"} as const",
			"",
		].join("\n"),
	)
}

function runtimeProvider({ name, reference }) {
	const { speaks, settings, environment, key_prefix, models } = reference
	if (typeof environment !== "string" || !(typeof key_prefix === "string" || key_prefix === null)) {
		throw new Error(`${name} must declare credential conventions with vendor evidence.`)
	}
	const routes = Object.fromEntries(speaks.map(({ format, ...route }) => [format, route]))
	if (Object.keys(routes).length !== speaks.length) {
		throw new Error(`${name} lists a provider format twice.`)
	}
	return { name, routes, settings, environment, key_prefix, models }
}

const supportedWebhook = (id, definition) =>
	definition.surfaces?.webhook !== undefined &&
	["sdk", "example"].includes(webhookEvidence(id, definition))

const webhookSetup = (id, definition) =>
	supportedWebhook(id, definition) ? configuredWebhookSetup(id, definition) : null

function serviceCapabilities(id, definition) {
	const { surfaces, reference } = definition
	const upstream = reference?.surfaces
	const capabilities = []
	if (upstream?.api) {
		capabilities.push({
			kind: "connector",
			surface: "api",
			supported: upstream.api.base_url !== undefined,
		})
	}
	if (upstream?.mcp) {
		capabilities.push({ kind: "connector", surface: "mcp", supported: true })
	}
	if (upstream?.cli) {
		capabilities.push({ kind: "connector", surface: "cli", supported: false })
	}
	if (upstream?.poll) {
		capabilities.push({ kind: "trigger", surface: "poll", supported: true })
	}
	if (surfaces?.webhook || upstream?.events) {
		const setup = webhookSetup(id, definition)
		capabilities.push({
			kind: "trigger",
			surface: "webhook",
			supported: supportedWebhook(id, definition),
			...(setup === null
				? {}
				: setup.managedOnly
					? { managedSetup: true }
					: setup.requiresProvisioningAcknowledgement
						? { manualSetupWithProvisioning: true }
						: setup.requiresTimestampTolerance
							? { manualSetupWithHostTimestamp: true }
							: { manualSetup: true }),
		})
	}
	if (surfaces?.channel || upstream?.channel) {
		const formMessageSetup = upstream?.channel?.form_message_lookup?.transport?.setup !== undefined
		const resourceSubscriptionSetup =
			upstream?.channel?.resource_notification?.registration?.setup !== undefined
		capabilities.push({
			kind: "channel",
			surface: "channel",
			supported: surfaces?.channel !== undefined || formMessageSetup,
			...(formMessageSetup ? { formMessageSetup: true } : {}),
			...(resourceSubscriptionSetup ? { resourceSubscriptionSetup: true } : {}),
		})
	}
	return capabilities.map(({ kind, surface, supported, ...setup }) => ({
		kind,
		surface,
		supported,
		evidence: capabilityEvidence(id, definition, surface, { conformance, probes }),
		...setup,
	}))
}

function directoryEntry(id, { name, reference }, capabilities, tools = {}) {
	if (capabilities.length === 0) {
		throw new Error(`No catalog capabilities for ${id}`)
	}
	return {
		id,
		name,
		domain: reference?.domain,
		categories: reference?.categories,
		...tools,
		capabilities,
	}
}

function canProjectApiDocument(apiActionDocument, id, api, fields, values, action) {
	try {
		return apiActionDocument(id, api, fields, values, action) !== null
	} catch {
		return false
	}
}

function hasApiTools(apiActionDocument, id, reference) {
	const api = reference?.surfaces?.api
	if (api?.base_url === undefined) {
		return false
	}
	if (api.type === "openapi" && api.description !== undefined) {
		return true
	}
	return canProjectApiDocument(apiActionDocument, id, api, reference.settings, {})
}

function configuredActionDocuments(apiActionDocument, settingNames, id, reference) {
	const api = reference?.surfaces?.api
	const fields = reference?.settings ?? []
	if (api?.base_url === undefined || fields.length === 0) {
		return []
	}
	const baseSettings = settingNames(api.base_url)
	return (api.actions ?? []).flatMap((action) => {
		const [, target] = action.request.split(" ")
		const pathSettings = settingNames(target?.split("?")[0] ?? "")
		const needed = fields.filter(({ id }) => baseSettings.has(id) || pathSettings.has(id))
		if (
			needed.length === 0 ||
			needed.some(({ secret }) => secret === true) ||
			canProjectApiDocument(apiActionDocument, id, api, fields, {}, action.name)
		) {
			return []
		}
		const examples = [
			...(action.examples ?? []),
			...(api.check?.examples ?? []).filter((example) => example.action === action.name),
		]
		const projects = examples.some(
			({ settings }) =>
				settings !== undefined &&
				canProjectApiDocument(apiActionDocument, id, api, fields, settings, action.name),
		)
		return projects ? [{ name: action.name, settings: needed.map(({ id }) => id) }] : []
	})
}

function renderCatalog(
	providers,
	services,
	apiActionDocument,
	settingNames,
	apiCredentialOptions,
	singleSecretLabel,
) {
	const entries = [
		...providers.map(([id, definition]) =>
			directoryEntry(id, definition, [
				{
					kind: "provider",
					surface: "inference",
					supported: (definition.reference?.speaks?.length ?? 0) > 0,
					evidence: capabilityEvidence(id, definition, "inference"),
				},
			]),
		),
		...services.map(([id, definition]) => {
			const { reference } = definition
			const apiTools = hasApiTools(apiActionDocument, id, reference)
			const configured = configuredActionDocuments(apiActionDocument, settingNames, id, reference)
			const api = reference.surfaces.api
			const namedApiActions =
				!apiTools &&
				api?.actions?.some(({ name }) =>
					canProjectApiDocument(apiActionDocument, id, api, reference.settings, {}, name),
				)
			const standaloneCheck =
				!apiTools &&
				!namedApiActions &&
				configured.length === 0 &&
				api?.base_url !== undefined &&
				apiCredentialOptions(api, (credential) =>
					singleSecretLabel(reference.credentials[credential]),
				).some(({ id }) => api.check?.body_credential?.credential !== id)
			return directoryEntry(id, definition, serviceCapabilities(id, definition), {
				...(apiTools ? { apiTools: true } : {}),
				...(namedApiActions ? { namedApiActions: true } : {}),
				...(standaloneCheck ? { standaloneApiCheck: true } : {}),
				...(configured.length > 0 ? { configuredApiActions: configured } : {}),
			})
		}),
		// Checked against the Standard Webhooks reference library in the protocol tests.
		{
			id: "webhook",
			name: "Signed webhook",
			capabilities: [{ kind: "trigger", surface: "webhook", supported: true, evidence: "sdk" }],
		},
	].sort((left, right) => left.id.localeCompare(right.id, "en"))
	if (new Set(entries.map((entry) => entry.id)).size !== entries.length) {
		throw new Error("Catalog IDs must be unique across services, providers, and the signed webhook")
	}
	return emit(
		"catalog",
		[
			"// Generated from catalog/ by bun run generate.",
			'import type { CatalogEntry } from "../catalog.js"',
			"",
			`export const catalog: readonly CatalogEntry[] = ${JSON.stringify(entries, null, 2)}`,
			"",
		].join("\n"),
	)
}

function reportStaleSources(folders, maxAgeDays) {
	const cutoff = Date.now() - maxAgeDays * 86_400_000
	const citations = folders.flatMap(([folder, entries]) =>
		entries.flatMap(([id, definition]) => definitionSources(`${folder}/${id}.yaml`, definition)),
	)
	for (const source of staleSourceLines(citations, cutoff)) {
		console.log(source)
	}
}

async function renderIndex(services) {
	let contents = ""
	try {
		contents = await readFile(new URL("index/official.jsonl", source), "utf8")
	} catch (error) {
		if (!(error instanceof Error && "code" in error && error.code === "ENOENT")) {
			throw error
		}
	}
	const curated = services.flatMap(([, { reference }]) =>
		reference.surfaces.mcp === undefined ? [] : [reference.surfaces.mcp.url],
	)
	const entries = verifiedIndex(contents, curated)
	return emit(
		"index",
		[
			"// Generated from catalog/index/ by bun run generate.",
			'import type { IndexedConnector } from "../index.js"',
			"",
			`export const indexedConnectors: readonly IndexedConnector[] = ${JSON.stringify(entries)}`,
			"",
		].join("\n"),
	)
}

async function renderProviderIndex(providers) {
	let contents = ""
	try {
		contents = await readFile(new URL("index/providers.jsonl", source), "utf8")
	} catch (error) {
		if (!(error instanceof Error && "code" in error && error.code === "ENOENT")) {
			throw error
		}
	}
	const curated = curatedProviders(providers.map(([id, { reference }]) => ({ id, reference })))
	const entries = verifiedProviderIndex(contents, curated)
	return emit(
		"indexed-providers",
		[
			"// Generated from catalog/index/providers.jsonl by bun run generate.",
			'import type { IndexedProviderRecord } from "../index.js"',
			"",
			`export const indexedProviders: readonly IndexedProviderRecord[] = ${JSON.stringify(entries)}`,
			"",
		].join("\n"),
	)
}

async function renderMcpAuthorization(services) {
	const input = await readFile(new URL("oauth-authorization.yaml", source), "utf8")
	const options = readAuthorizationOptions(input, services)
	return emit(
		"mcp-authorization",
		[
			"// Generated from catalog/oauth-authorization.yaml by bun run generate.",
			'import type { McpAuthorization } from "../mcp-authorization.js"',
			"",
			`export const mcpAuthorization = ${JSON.stringify(options, null, 2)} as const satisfies readonly McpAuthorization[]`,
			"",
		].join("\n"),
	)
}

const [providers, services] = await Promise.all(["providers", "services"].map(readFolder))
if (stale) {
	reportStaleSources(
		[
			["providers", providers],
			["services", services],
		],
		Number(days),
	)
} else {
	const { apiActionDocument } = await import("../src/api-document.ts")
	const { apiCredentialOptions, singleSecretLabel } =
		await import("../src/api-credential-options.ts")
	const { configuredMcpSetup } = await import("../src/mcp-setup-plan.ts")
	const { configuredSubscription } = await import("../src/subscription-plan.ts")
	const { settingNames } = await import("../src/templates.ts")
	if (!check) {
		await mkdir(output, { recursive: true })
	}
	await Promise.all([
		renderDefinitions("services", services, "ServiceDefinition"),
		renderDefinitions("providers", providers, "ProviderDefinition"),
		render(providers, "providers", "providers", "ProviderDefinition", runtimeProvider),
		emit(
			"provider-names",
			[
				"// Generated from catalog/providers/ by bun run generate.",
				`export const providerNames = ${JSON.stringify(Object.fromEntries(providers.map(([id, { name }]) => [id, name])), null, 2)} as const`,
				"",
			].join("\n"),
		),
		renderConnectors(services),
		renderMcpAuthorization(services),
		render(
			services,
			"services",
			"mcp-setup",
			"McpSetup",
			(definition) => configuredMcpSetup(definition) ?? null,
		),
		render(services, "services", "polling", "PollService", ({ reference }) => {
			const { api, poll: polls } = reference.surfaces
			if (polls === undefined) {
				return null
			}
			const names = settingNames(api?.base_url ?? "")
			return {
				polls: polls.map(({ examples, ...poll }) => ({
					...poll,
					examples: examples.map(({ request: _, ...example }) => example),
				})),
				settings: (reference.settings ?? []).filter(({ id }) => names.has(id)),
			}
		}),
		render(services, "services", "subscriptions", "SubscriptionDefinition", (definition, id) => {
			const subscribe = definition.reference.surfaces.events?.subscribe
			return subscribe?.request !== undefined && subscribe.response_example !== undefined
				? configuredSubscription({ ...definition, format: 1, id })
				: null
		}),
		render(services, "services", "api", "ApiDefinition", ({ reference }) => {
			const api = reference.surfaces.api
			if (api === undefined) {
				return null
			}
			const { examples: _, ...check } = api.check ?? {}
			const actions = api.actions?.map(({ examples: _, ...action }) => action)
			return {
				api: {
					...api,
					...(api.check === undefined ? {} : { check }),
					...(actions === undefined ? {} : { actions }),
				},
				settings: reference.settings,
				credentialLabels: Object.fromEntries(
					(api.accepts ?? []).flatMap(({ credential }) => {
						const label = singleSecretLabel(reference.credentials[credential])
						return label === undefined ? [] : [[credential, label]]
					}),
				),
				oauthCredentials: Object.fromEntries(
					(api.accepts ?? []).flatMap(({ credential }) =>
						reference.credentials[credential]?.type === "oauth"
							? [[credential, reference.credentials[credential]]]
							: [],
					),
				),
			}
		}),
		render(
			services,
			"services",
			"channel-resource-notifications",
			"ChannelResourceNotification",
			({ reference }) => {
				const rule = reference.surfaces.channel?.resource_notification
				if (!rule) {
					return null
				}
				const { examples: _, ...runtime } = rule
				return runtime
			},
		),
		render(services, "services", "channel-form-lookup", "FormMessageChannel", ({ reference }) => {
			const channel = reference.surfaces.channel
			return channel?.form_message_lookup === undefined
				? null
				: { lookup: channel.form_message_lookup, reply: channel.reply }
		}),
		render(services, "services", "channels", "ChannelDefinition", ({ name, surfaces, reference }) =>
			surfaces?.channel === undefined
				? null
				: {
						name,
						channel: surfaces.channel,
						...(reference.surfaces.channel === undefined
							? {}
							: { surface: reference.surfaces.channel }),
					},
		),
		render(services, "services", "webhooks", "WebhookDefinition", (definition, id) =>
			webhookPlan(id, definition),
		),
		render(services, "services", "webhook-setup", "WebhookSetup", (definition, id) =>
			webhookSetup(id, definition),
		),
		renderCatalog(
			providers,
			services,
			apiActionDocument,
			settingNames,
			apiCredentialOptions,
			singleSecretLabel,
		),
		renderIndex(services),
		renderProviderIndex(providers),
	])
}
