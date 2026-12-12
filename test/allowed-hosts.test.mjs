import assert from "node:assert/strict"
import { test } from "node:test"
import { readFileSync, readdirSync } from "node:fs"
import { parse } from "yaml"
import datadog from "@checkfu/integrations/services/datadog"
import slack from "@checkfu/integrations/services/slack"
import { allowedHosts, fromForm } from "@checkfu/integrations/validate"

/** @typedef {import("@checkfu/integrations/validate").ServiceDefinition} ServiceDefinition */

void test("private webhooks declare no outbound destination", () => {
	const webhook = fromForm("shared_token", {
		id: "private-service",
		name: "Private service",
		domain: "events.example.test",
		token_header: "X-Token",
	})
	assert.deepEqual(allowedHosts(webhook), [])
})

void test("fixed credential domains are reported separately from runtime discovery", () => {
	/** @type {ServiceDefinition} */
	const definition = {
		format: 1,
		id: "private-mcp",
		name: "Private MCP",
		reference: {
			domain: "unused.example.test",
			categories: [],
			sources: {},
			credentials: {
				oauth: {
					type: "oauth_discovered",
					label: "Private OAuth",
					discover: "https://tools.example.test/mcp",
					token_url: "https://auth.example.test/token",
				},
			},
			surfaces: { mcp: { url: "https://tools.example.test/mcp" } },
		},
	}
	assert.deepEqual(allowedHosts(definition), [
		{ kind: "host", host: "auth.example.test" },
		{ kind: "host", host: "tools.example.test" },
		{ kind: "discovery", address: "https://tools.example.test/mcp" },
	])
})

void test("an unresolved tenant setting stays explicit and a supplied value uses the normal hostname rules", () => {
	/** @type {ServiceDefinition} */
	const definition = {
		format: 1,
		id: "private-api",
		name: "Private API",
		reference: {
			domain: "vendor.example.test",
			categories: [],
			credentials: {},
			sources: {},
			settings: [
				{ id: "tenant", label: "Tenant hostname", host: { suffixes: ["vendor.example.test"] } },
			],
			surfaces: {
				api: {
					type: "actions",
					base_url: "https://{tenant}/v1/{path_ignored_for_host}",
					url: "https://docs.example.test/reference",
				},
			},
		},
	}
	assert.deepEqual(allowedHosts(definition), [
		{ kind: "setting", authority: "{tenant}", fields: definition.reference.settings },
	])
	assert.deepEqual(allowedHosts(definition, { tenant: "one.vendor.example.test" }), [
		{ kind: "host", host: "one.vendor.example.test" },
	])
	assert.throws(
		() => allowedHosts(definition, { tenant: "vendor.example.test.other.test" }),
		/suffixes/u,
	)
	// @ts-expect-error -- a base URL with user information is invalid on purpose
	definition.reference.surfaces.api.base_url = "https://user@unsafe.example.test/v1"
	assert.throws(() => allowedHosts(definition), /without user information/u)
})

void test("an address taken from a delivery remains unresolved until the host checks that delivery", () => {
	const definition = /** @type {any} */ (structuredClone(slack))
	definition.reference.surfaces.channel.base = "{body.replyUrl}"
	assert.ok(
		allowedHosts(definition).some(
			(entry) => entry.kind === "delivery" && entry.field === "replyUrl",
		),
	)
	assert.ok(
		allowedHosts(datadog, { site: "datadoghq.eu" }).some(
			(entry) => entry.kind === "host" && entry.host.endsWith(".datadoghq.eu"),
		),
	)
})

void test("all curated service and provider destinations can be enumerated before setup", () => {
	for (const category of ["services", "providers"]) {
		const folder = new URL(`../catalog/${category}/`, import.meta.url)
		for (const file of readdirSync(folder).filter((name) => name.endsWith(".yaml"))) {
			const definition = parse(readFileSync(new URL(file, folder), "utf8"))
			assert.doesNotThrow(() => allowedHosts(definition), definition.id)
		}
	}
})

void test("a provider reports its route hosts and its model list host", () => {
	/** @type {import("@checkfu/integrations/validate").ProviderDefinition} */
	const definition = {
		format: 1,
		id: "private-models",
		name: "Private models",
		reference: {
			domain: "example.test",
			kind: "gateway",
			speaks: [
				{
					format: "openai-completions",
					base_url: "https://llm.example.test/v1",
					send: { header: "Authorization", value: "Bearer {key}" },
				},
			],
			models: { request: "GET https://directory.example.test/v1/models", id: "{id}" },
			credentials: {},
			sources: {},
		},
	}
	assert.deepEqual(allowedHosts(definition), [
		{ kind: "host", host: "directory.example.test" },
		{ kind: "host", host: "llm.example.test" },
	])
	const { models: _, ...routesOnly } = definition.reference
	assert.deepEqual(allowedHosts({ ...definition, reference: routesOnly }), [
		{ kind: "host", host: "llm.example.test" },
	])
})
