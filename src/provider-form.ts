import type { ProviderDefinition, ProviderFormat, ProviderRoute } from "./definition.js"
import { readFields, requiredValue } from "./form-fields.js"
import type { FormValues, GuidedField } from "./form-fields.js"
import { integrationUrl } from "./templates.js"

const credential = { id: "key", label: "API key", secret: true } as const
const formats = [
	{ value: "openai-completions", label: "OpenAI Chat Completions" },
	{ value: "openai-responses", label: "OpenAI Responses" },
	{ value: "anthropic-messages", label: "Anthropic Messages" },
	{ value: "gemini-generate-content", label: "Gemini generateContent" },
] as const satisfies ReadonlyArray<{ readonly value: ProviderFormat; readonly label: string }>
// A host sets these itself; a customer-named header must not replace them.
const refusedHeaders = new Set([
	"host",
	"content-length",
	"cookie",
	"transfer-encoding",
	"connection",
])
const fields: ReadonlyArray<GuidedField> = [
	{ id: "id", label: "Identifier", required: true, pattern: "^[a-z][a-z0-9-]*$" },
	{ id: "name", label: "Name", required: true },
	{
		id: "base_url",
		label: "Base URL",
		placeholder: "https://llm.example.com/v1",
		required: true,
	},
	{ id: "format", label: "Inference format", required: true, options: formats },
	{
		id: "auth",
		label: "Authentication",
		required: true,
		options: [
			{ value: "bearer", label: "Authorization: Bearer key" },
			{ value: "header", label: "Key in a named header" },
		],
	},
	{
		id: "header",
		label: "Header name",
		placeholder: "x-api-key",
		pattern: "^[!#$%&'*+.^_`|~0-9A-Za-z-]+$",
	},
	{
		id: "models",
		label: "Model list",
		required: true,
		options: [
			{ value: "none", label: "None" },
			{ value: "openai", label: "OpenAI-compatible GET /models" },
		],
	},
]

export const providerForm = { fields, credential } as const

export function providerFromForm(input: FormValues): ProviderDefinition {
	const values = readFields(fields, input)
	const id = requiredValue(values, "id")
	const name = requiredValue(values, "name")
	const address = requiredValue(values, "base_url")
	const format = formats.find(({ value }) => value === requiredValue(values, "format"))
	const auth = requiredValue(values, "auth")
	const models = requiredValue(values, "models")
	if (format === undefined) {
		throw new Error("format: enter a supported value")
	}
	let endpoint: URL
	try {
		endpoint = integrationUrl(address)
	} catch {
		throw new Error(
			"base_url: enter an HTTPS address without user information, a query, or a fragment",
		)
	}
	let send: ProviderRoute["send"] = { header: "Authorization", value: "Bearer {key}" }
	if (auth === "header") {
		const header = requiredValue(values, "header")
		if (refusedHeaders.has(header.toLowerCase())) {
			throw new Error("header: enter a header that can carry a key")
		}
		send = { header, value: "{key}" }
	}
	const base_url = endpoint.href.replace(/\/+$/u, "")

	return {
		format: 1,
		id,
		name,
		reference: {
			domain: endpoint.hostname,
			kind: "direct",
			key_prefix: null,
			speaks: [{ format: format.value, base_url, send }],
			...(models === "openai"
				? { models: { request: `GET ${base_url}/models`, send, items: "data", id: "{id}" } }
				: {}),
			credentials: {
				api_key: { type: "secret", label: credential.label, fields: [credential] },
			},
			sources: {},
		},
	}
}
