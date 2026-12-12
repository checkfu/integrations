import assert from "node:assert/strict"
import { test } from "node:test"
import { modelsRequest, providerRequest, readModels } from "@checkfu/integrations/providers"
import { allowedHosts, forms, fromForm, validateDefinition } from "@checkfu/integrations/validate"

const key = "separate-workspace-fixture"
const base = {
	id: "private-models",
	name: "Private models",
	base_url: "https://llm.example.test/v1",
	format: "openai-completions",
	auth: "bearer",
	models: "none",
}

void test("the provider form creates a definition the provider functions accept unchanged", async () => {
	const definition = fromForm("provider", { ...base, models: "openai", key })
	assert.equal(forms.provider.credential.secret, true)
	assert.equal(JSON.stringify(definition).includes(key), false)
	assert.deepEqual(definition, {
		format: 1,
		id: "private-models",
		name: "Private models",
		reference: {
			domain: "llm.example.test",
			kind: "direct",
			key_prefix: null,
			speaks: [
				{
					format: "openai-completions",
					base_url: "https://llm.example.test/v1",
					send: { header: "Authorization", value: "Bearer {key}" },
				},
			],
			models: {
				request: "GET https://llm.example.test/v1/models",
				send: { header: "Authorization", value: "Bearer {key}" },
				items: "data",
				id: "{id}",
			},
			credentials: {
				api_key: {
					type: "secret",
					label: "API key",
					fields: [{ id: "key", label: "API key", secret: true }],
				},
			},
			sources: {},
		},
	})
	validateDefinition(definition)

	const route = providerRequest(definition, "openai-completions", key)
	assert.equal(route.baseURL, "https://llm.example.test/v1")
	assert.deepEqual([...route.headers], [["authorization", "Bearer " + key]])
	assert.throws(() => providerRequest(definition, "anthropic-messages", key), /anthropic-messages/u)

	const request = modelsRequest(definition, key)
	assert.equal(request.method, "GET")
	assert.equal(request.url, "https://llm.example.test/v1/models")
	assert.equal(request.headers.get("authorization"), "Bearer " + key)
	assert.throws(() => modelsRequest(definition), /Missing credential field: key/u)
	assert.deepEqual(
		await readModels(
			definition,
			Response.json({ object: "list", data: [{ id: "local-small" }, { id: "local-large" }] }),
		),
		[{ id: "local-small" }, { id: "local-large" }],
	)
	assert.deepEqual(allowedHosts(definition), [{ kind: "host", host: "llm.example.test" }])
})

void test("each authentication choice places the key where the form says", () => {
	const header = fromForm("provider", {
		...base,
		format: "anthropic-messages",
		auth: "header",
		header: "x-api-key",
		models: "openai",
	})
	assert.deepEqual(header.reference.speaks[0].send, { header: "x-api-key", value: "{key}" })
	assert.deepEqual(header.reference.models.send, { header: "x-api-key", value: "{key}" })
	assert.deepEqual(
		[...providerRequest(header, "anthropic-messages", key).headers],
		[["x-api-key", key]],
	)
	assert.equal(modelsRequest(header, key).headers.get("x-api-key"), key)

	const bearer = fromForm("provider", { ...base, header: "x-ignored" })
	assert.deepEqual(bearer.reference.speaks[0].send, {
		header: "Authorization",
		value: "Bearer {key}",
	})
	assert.throws(() => fromForm("provider", { ...base, auth: "header" }), /^Error: header:/u)
	assert.throws(() => fromForm("provider", { ...base, auth: "basic" }), /^Error: auth:/u)
})

void test("each models choice declares a list request or none", () => {
	const none = fromForm("provider", base)
	assert.equal(Object.hasOwn(none.reference, "models"), false)
	assert.equal(modelsRequest(none, key), null)
	assert.deepEqual(allowedHosts(none), [{ kind: "host", host: "llm.example.test" }])

	for (const base_url of ["https://llm.example.test", "https://llm.example.test/"]) {
		const root = fromForm("provider", { ...base, base_url, models: "openai" })
		assert.equal(root.reference.speaks[0].base_url, "https://llm.example.test")
		assert.equal(
			providerRequest(root, "openai-completions", key).baseURL,
			"https://llm.example.test",
		)
		assert.equal(modelsRequest(root, key).url, "https://llm.example.test/models")
	}
	const ported = fromForm("provider", {
		...base,
		base_url: "https://llm.example.test:8443/api/v1/",
		models: "openai",
	})
	assert.equal(ported.reference.domain, "llm.example.test")
	assert.equal(modelsRequest(ported, key).url, "https://llm.example.test:8443/api/v1/models")
	assert.deepEqual(allowedHosts(ported), [{ kind: "host", host: "llm.example.test:8443" }])
	assert.throws(() => fromForm("provider", { ...base, models: "anthropic" }), /^Error: models:/u)
})

void test("every listed format and required field is accepted or named in the error", () => {
	const formats =
		/** @type {ReadonlyArray<{ value: import("@checkfu/integrations/providers").ProviderFormat }>} */ (
			forms.provider.fields.find((field) => field.id === "format").options
		)
	assert.deepEqual(
		formats.map((option) => option.value),
		["openai-completions", "openai-responses", "anthropic-messages", "gemini-generate-content"],
	)
	for (const { value } of formats) {
		const definition = fromForm("provider", { ...base, format: value })
		assert.equal(providerRequest(definition, value, key).baseURL, base.base_url)
	}
	assert.throws(() => fromForm("provider", { ...base, format: "openai-chat" }), /^Error: format:/u)
	for (const field of ["id", "name", "base_url", "format", "auth", "models"]) {
		assert.throws(
			() => fromForm("provider", { ...base, [field]: "" }),
			new RegExp(`^Error: ${field}: enter a value$`, "u"),
		)
	}
	assert.throws(() => fromForm("provider", { ...base, id: "Private Models" }), /^Error: id:/u)
})

void test("the provider form refuses header names a host must not hand to a customer", () => {
	for (const header of [
		"host",
		"Host",
		"content-length",
		"Cookie",
		"transfer-encoding",
		"CONNECTION",
		"x api key",
		"x-api-key:",
		"x-api-key\r\nx-other",
		"clé",
		"(x)",
	]) {
		assert.throws(
			() => fromForm("provider", { ...base, auth: "header", header }),
			/^Error: header:/u,
			header,
		)
	}
	for (const header of ["x-api-key", "api-key", "Authorization", "X_Key.v2"]) {
		const definition = fromForm("provider", { ...base, auth: "header", header })
		assert.equal(providerRequest(definition, "openai-completions", key).headers.get(header), key)
	}
})

void test("the provider form accepts only a plain HTTPS address", () => {
	for (const base_url of [
		"http://llm.example.test/v1",
		"https://user:secret@llm.example.test/v1",
		"https://llm.example.test/v1?key=x",
		"https://llm.example.test/v1#models",
		"https://{tenant}.example.test/v1",
		"llm.example.test/v1",
		"https://llm.example.test/v 1",
	]) {
		assert.throws(
			() => fromForm("provider", { ...base, base_url }),
			/^Error: base_url: enter an HTTPS address without user information, a query, or a fragment$/u,
			base_url,
		)
	}
})
