import { isList } from "./json.js"
import type {
	CredentialAcceptance,
	CredentialDefinition,
	ServiceDefinition,
	SettingField,
} from "./definition.js"
import { settingNames } from "./templates.js"

interface McpSetupAuthenticationDescription {
	readonly label: string
	readonly permissions?: string
}

export type McpSetupAuthentication = McpSetupAuthenticationDescription &
	(
		| { readonly kind: "oauth"; readonly clientSetup?: ReadonlyArray<string> }
		| { readonly kind: "basic" | "manual" }
		| { readonly kind: "header"; readonly header: string; readonly format: "raw" | "bearer" }
	)

export interface McpSetup {
	readonly name: string
	readonly url: string
	readonly settings: ReadonlyArray<SettingField>
	readonly authentication: ReadonlyArray<McpSetupAuthentication>
}

function authentication(
	{ send }: CredentialAcceptance,
	credential: CredentialDefinition,
): McpSetupAuthentication {
	const { label, permissions } = credential
	const description = { label, ...(typeof permissions === "string" ? { permissions } : {}) }
	if (
		credential.type === "oauth" ||
		credential.type === "oauth_discovered" ||
		credential.type === "openid_connect"
	) {
		const setup = credential.client?.setup
		const clientSetup = isList(setup) ? [...setup] : []
		return {
			kind: "oauth",
			...description,
			...(clientSetup.length > 0 && clientSetup.every((step) => typeof step === "string")
				? { clientSetup }
				: {}),
		}
	}
	if (send === undefined || "path" in send || "query" in send) {
		return { kind: "manual", ...description }
	}
	if ("basic" in send) {
		return { kind: "basic", ...description }
	}
	const template = /^(Bearer )?\{([A-Za-z][A-Za-z0-9_-]*)\}$/u.exec(send.value)
	if (
		credential.type !== "secret" ||
		credential.fields.length !== 1 ||
		template === null ||
		credential.fields[0]?.id !== template[2] ||
		!/^[A-Za-z0-9_-]+$/u.test(send.header) ||
		Object.keys(send.headers ?? {}).length > 0
	) {
		return { kind: "manual", ...description }
	}
	return {
		kind: "header",
		...description,
		header: send.header,
		format: template[1] === undefined ? "raw" : "bearer",
	}
}

export function configuredMcpSetup({ name, reference }: ServiceDefinition): McpSetup | undefined {
	const mcp = reference.surfaces.mcp
	if (mcp === undefined) {
		return undefined
	}
	const names = settingNames(mcp.url)
	return {
		name,
		url: mcp.url,
		settings: reference.settings?.filter(({ id }) => names.has(id)) ?? [],
		authentication: (mcp.accepts ?? []).flatMap((acceptance) => {
			const credential = Object.hasOwn(reference.credentials, acceptance.credential)
				? reference.credentials[acceptance.credential]
				: undefined
			return credential === undefined ? [] : [authentication(acceptance, credential)]
		}),
	}
}
