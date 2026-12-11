import assert from "node:assert/strict"
import { test } from "node:test"
import { catalog } from "@checkfu/integrations/catalog"
import {
	connectors,
	credentialHeaders,
	credentialSend,
	mcpUrl,
} from "@checkfu/integrations/connectors"
import intercom from "@checkfu/integrations/services/intercom"

void test("every listed curated connector resolves from its default or sample settings", () => {
	const expected = catalog
		.filter((entry) => entry.capabilities.some((capability) => capability.surface === "mcp"))
		.map(({ id }) => id)
		.sort()
	assert.deepEqual(Object.keys(connectors).sort(), expected)
	/** @type {Array<[string, import("@checkfu/integrations/connectors").ConnectorDefinition]>} */
	const definitions = Object.entries(connectors)
	for (const [id, connector] of definitions) {
		const settings = Object.fromEntries(
			(connector.settings ?? []).map((field) => [
				field.id,
				field.default ?? field.placeholder ?? field.choices?.[0]?.value,
			]),
		)
		const url = new URL(mcpUrl(id, settings))
		assert.match(id, /^[a-z][a-z0-9-]*$/u)
		assert.equal(url.protocol, "https:", id)
		assert.equal(url.username + url.password + url.search + url.hash, "", id)
		for (const { credential, send } of connector.mcp.accepts ?? []) {
			const definition = connector.credentials[credential]
			assert.ok(definition, id)
			if (definition.type !== "secret" || send === undefined || "path" in send) {
				continue
			}
			const values = Object.fromEntries(
				definition.fields.map((field) => [field.id, "test-" + field.id]),
			)
			assert.ok(Array.from(credentialHeaders(id, credential, values)).length > 0, id)
		}
	}
})

void test("address templates check declared settings and reject URL delimiter injection", () => {
	assert.equal(mcpUrl("bamboohr", { subdomain: "acme" }), "https://acme.bamboohr.com/api/mcp")
	assert.equal(
		mcpUrl("salesforce", { my_domain: "acme" }),
		"https://api.salesforce.com/platform/mcp/v1/d/acme/platform/sobject-all",
	)
	assert.equal(mcpUrl("intercom", { region: "eu" }), mcpUrl(intercom, { region: "eu" }))
	assert.equal(
		mcpUrl("gitlab", { host: "gitlab.example.com" }),
		"https://gitlab.example.com/api/v4/mcp",
	)
	assert.throws(() => mcpUrl("bamboohr"), /subdomain/u)
	assert.throws(() => mcpUrl("intercom", { region: "moon" }), /region/u)
	assert.throws(() => mcpUrl("datadog", { site: "datadoghq.eu.example.invalid" }), /site/u)
	assert.throws(() => mcpUrl("gitlab", { host: "gitlab.com@other.example" }), /host/u)
	assert.throws(() => mcpUrl("bamboohr", { subdomain: "acme%2fevil" }), /subdomain/u)
})

void test("secret helpers expose the same rule as data and as request headers", () => {
	const [acceptance] = connectors.smartsheet.mcp.accepts
	const values = { token: "example-token" }
	assert.deepEqual(credentialSend("smartsheet", acceptance.credential), {
		header: "Authorization",
		value: "Bearer {token}",
	})
	assert.deepEqual(
		[...credentialHeaders("smartsheet", acceptance.credential, values)],
		[["authorization", "Bearer example-token"]],
	)
	assert.throws(() => credentialHeaders("smartsheet", acceptance.credential, {}), /token/u)
})
