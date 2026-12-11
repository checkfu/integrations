import type { CredentialDefinition, CredentialAcceptance, ServiceDefinition } from "./definition.js"
import { readFields, requiredValue } from "./form-fields.js"
import type { FormValues, GuidedField } from "./form-fields.js"
import { integrationUrl } from "./templates.js"

const token = { id: "token", label: "Bearer token", secret: true } as const
const fields: ReadonlyArray<GuidedField> = [
	{ id: "id", label: "Identifier", required: true, pattern: "^[a-z][a-z0-9-]*$" },
	{ id: "name", label: "Name", required: true },
	{
		id: "url",
		label: "MCP server URL",
		placeholder: "https://tools.example.com/mcp",
		required: true,
	},
	{
		id: "auth",
		label: "Authentication",
		required: true,
		options: [
			{ value: "none", label: "None" },
			{ value: "bearer", label: "Bearer token" },
			{ value: "oauth", label: "OAuth discovery" },
		],
	},
]

export const mcpForm = { fields, credentials: { bearer: token } } as const

export function mcpFromForm(input: FormValues): ServiceDefinition {
	const values = readFields(fields, input)
	const id = requiredValue(values, "id")
	const name = requiredValue(values, "name")
	const url = requiredValue(values, "url")
	const auth = requiredValue(values, "auth")
	let endpoint: URL
	try {
		endpoint = integrationUrl(url)
	} catch {
		throw new Error(
			"url: enter an HTTPS MCP address without user information, a query, or a fragment",
		)
	}

	const credentials: Record<string, CredentialDefinition> = {}
	let accepts: ReadonlyArray<CredentialAcceptance> | undefined
	if (auth === "bearer") {
		credentials.token = { type: "secret", label: token.label, fields: [token] }
		accepts = [{ credential: "token", send: { header: "Authorization", value: "Bearer {token}" } }]
	} else if (auth === "oauth") {
		credentials.oauth = { type: "oauth_discovered", label: "OAuth", discover: endpoint.href }
		accepts = [{ credential: "oauth" }]
	}

	return {
		format: 1,
		id,
		name,
		reference: {
			domain: endpoint.hostname,
			credentials,
			categories: [],
			sources: {},
			surfaces: { mcp: { url: endpoint.href, ...(accepts === undefined ? {} : { accepts }) } },
		},
	}
}
