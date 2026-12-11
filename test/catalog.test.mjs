import assert from "node:assert/strict"
import { readdirSync, readFileSync } from "node:fs"
import { test } from "node:test"
import { catalog, catalogByKind } from "@checkfu/integrations/catalog"
import { actionDocument, apiSetup } from "@checkfu/integrations/api"
import { channels } from "@checkfu/integrations/channels"
import { connectors } from "@checkfu/integrations/connectors"
import { providers } from "@checkfu/integrations/providers"
import { webhooks } from "@checkfu/integrations/webhooks"
import { parse } from "yaml"
import { webhookEvidence } from "../scripts/evidence.mjs"
import { vendorGaps } from "./vendor-gaps.mjs"

const idsIn = (folder) =>
	readdirSync(new URL(`../catalog/${folder}/`, import.meta.url))
		.filter((file) => file.endsWith(".yaml"))
		.map((file) => file.slice(0, -5))
		.sort()

const serviceDefinitions = new Map(
	idsIn("services").map((id) => [
		id,
		parse(readFileSync(new URL(`../catalog/services/${id}.yaml`, import.meta.url), "utf8")),
	]),
)

/** @type {(...args: Parameters<typeof actionDocument>) => boolean} */
const hasProjection = (...args) => {
	try {
		return actionDocument(...args) !== null
	} catch {
		return false
	}
}

void test("the catalog advertises tools from linked documents and shared YAML action rules", () => {
	let projected = 0
	let linked = 0
	for (const entry of catalog) {
		const setup = apiSetup(entry.id)
		const settings = Object.fromEntries(
			(setup?.settings ?? []).flatMap(({ id, default: value }) =>
				value === undefined ? [] : [[id, value]],
			),
		)
		const availableAction = hasProjection(entry.id, settings)
		const definition = serviceDefinitions.get(entry.id)
		if (definition !== undefined) {
			assert.equal(hasProjection(definition, settings), availableAction, entry.id)
		}
		const linkedDocument = setup !== null && setup !== undefined && setup.documentUrl !== null
		if (linkedDocument) {
			linked++
		}
		if (availableAction) {
			projected++
		}
		assert.equal(entry.apiTools === true, linkedDocument || availableAction, entry.id)
	}
	assert.ok(linked > 0)
	assert.ok(projected > 0)
})

void test("the catalog includes every action that its YAML examples configure using public settings", () => {
	let configured = 0
	for (const { id, apiTools, namedApiActions, configuredApiActions = [] } of catalog) {
		const indexed = new Map(configuredApiActions.map(({ name, settings }) => [name, settings]))
		assert.equal(indexed.size, configuredApiActions.length, id)
		const setup = apiSetup(id)
		const api = setup !== null ? serviceDefinitions.get(id)?.reference.surfaces.api : undefined
		let projectsWithoutSetup = false
		for (const action of api?.actions ?? []) {
			const name = action.name
			const selection = { action: name }
			const examples = [
				...(action.examples ?? []),
				...(api.check?.examples ?? []).filter((example) => example.action === name),
			]
			const projected = hasProjection(id, {}, selection)
			projectsWithoutSetup ||= projected
			const example = projected
				? undefined
				: examples.find(
						({ settings }) => settings !== undefined && hasProjection(id, settings, selection),
					)
			const fields = indexed.get(name)
			assert.equal(fields !== undefined, example !== undefined, `${id}.${name}`)
			if (fields === undefined) {
				continue
			}

			configured++
			indexed.delete(name)
			assert.ok(fields.length > 0)
			assert.equal(new Set(fields).size, fields.length)
			for (const field of fields) {
				assert.ok(
					setup.settings.some(({ id, secret }) => id === field && secret !== true),
					`${id}.${field}`,
				)
			}
			assert.ok(
				examples.some(({ settings }) => {
					if (settings === undefined) {
						return false
					}
					const publicValues = Object.fromEntries(
						fields
							.filter((field) => Object.hasOwn(settings, field))
							.map((field) => [field, settings[field]]),
					)
					return hasProjection(id, publicValues, selection)
				}),
				`${id}.${name} must project with only the advertised public settings`,
			)
		}
		assert.equal(namedApiActions === true, apiTools !== true && projectsWithoutSetup, id)
		assert.equal(indexed.size, 0, id)
	}
	assert.ok(configured > 0)
})

void test("the directory covers every YAML entry and indexes each capability", () => {
	assert.deepEqual(
		catalog.map((entry) => entry.id).sort(),
		[...idsIn("providers"), ...serviceDefinitions.keys(), "webhook"].sort(),
	)
	assert.equal(new Set(catalog.map((entry) => entry.id)).size, catalog.length)

	for (const kind of ["provider", "connector", "trigger", "channel"]) {
		const indexed = catalogByKind[kind]
		assert.ok(indexed.length > 0)
		assert.deepEqual(
			indexed,
			catalog.filter((entry) => entry.capabilities.some((capability) => capability.kind === kind)),
		)
	}

	for (const entry of catalog) {
		assert.equal(Object.hasOwn(entry, "source"), false, entry.id)
	}
})

void test("multiple surfaces of one kind add only one directory entry", () => {
	let hasMultipleSurfaces = false
	for (const entry of catalog) {
		const kinds = new Set(entry.capabilities.map(({ kind }) => kind))
		assert.equal(
			new Set(entry.capabilities.map(({ kind, surface }) => `${kind}:${surface}`)).size,
			entry.capabilities.length,
			entry.id,
		)
		for (const kind of kinds) {
			assert.equal(
				catalogByKind[kind].filter((candidate) => candidate === entry).length,
				1,
				entry.id,
			)
		}
		hasMultipleSurfaces ||= kinds.size < entry.capabilities.length
	}
	assert.ok(hasMultipleSurfaces)
	assert.deepEqual(catalog.find((entry) => entry.id === "webhook")?.capabilities, [
		{ kind: "trigger", surface: "webhook", supported: true, evidence: "sdk" },
	])
})

void test("discoverable entries do not implicitly become runtime adapters", () => {
	assert.deepEqual(Object.keys(providers).sort(), catalogByKind.provider.map(({ id }) => id).sort())
	assert.ok(
		catalogByKind.connector.some(
			(entry) => entry.id === "linear" && connectors.linear !== undefined,
		),
	)
	const definitions = [...serviceDefinitions]
	const declaredWebhooks = definitions.flatMap(([id, definition]) =>
		definition.surfaces?.webhook === undefined ? [] : [id],
	)
	assert.deepEqual(Object.keys(webhooks).sort(), declaredWebhooks)
	const declaredChannels = definitions.flatMap(([id, definition]) =>
		definition.surfaces?.channel === undefined ? [] : [id],
	)
	assert.deepEqual(Object.keys(channels), declaredChannels)
	const formChannels = definitions.flatMap(([id, definition]) =>
		definition.reference.surfaces.channel?.form_message_lookup?.transport?.setup === undefined
			? []
			: [id],
	)
	assert.deepEqual(
		catalogByKind.channel
			.filter((entry) =>
				entry.capabilities.some(
					(capability) => capability.kind === "channel" && capability.formMessageSetup === true,
				),
			)
			.map((entry) => entry.id)
			.sort(),
		formChannels,
	)
	assert.deepEqual(
		catalogByKind.channel
			.filter((entry) =>
				entry.capabilities.some(
					(capability) => capability.kind === "channel" && capability.supported,
				),
			)
			.map((entry) => entry.id)
			.sort(),
		[...new Set([...declaredChannels, ...formChannels])].sort(),
	)
	assert.ok(catalogByKind.provider.some((entry) => entry.id === "google-gemini"))
	assert.ok(catalogByKind.channel.some((entry) => entry.id === "slack"))
})

void test("every native webhook identifies its vendor verification evidence", () => {
	const supported = catalog
		.filter(
			(entry) =>
				entry.id !== "webhook" &&
				entry.capabilities.some(
					(capability) => capability.surface === "webhook" && capability.supported,
				),
		)
		.map((entry) => entry.id)
	const verified = Object.keys(webhooks).filter((id) => {
		const definition = serviceDefinitions.get(id)
		assert.ok(definition, id)
		const evidence = webhookEvidence(id, definition)
		if (evidence === "sdk" || evidence === "example") {
			return true
		}
		assert.ok(vendorGaps[id]?.documentation, id)
		return false
	})
	assert.deepEqual(supported, verified)
})
