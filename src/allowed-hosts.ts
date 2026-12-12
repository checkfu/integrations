import type { CredentialDefinition, Definition, EventVerifier, SettingField } from "./definition.js"
import { integrationUrl, settingNames } from "./templates.js"
import type { Values } from "./templates.js"

export type OutboundHost =
	| { readonly kind: "host"; readonly host: string }
	| {
			readonly kind: "setting"
			readonly authority: string
			readonly fields: ReadonlyArray<SettingField>
	  }
	| { readonly kind: "discovery"; readonly address: string }
	| { readonly kind: "delivery"; readonly field: string }

function authorityOf(
	address: string,
	fields: ReadonlyArray<SettingField>,
	values: Values,
): OutboundHost {
	const authority = /^https:\/\/([^/?#]+)/u.exec(address)?.[1]
	if (authority === undefined || /[\\\s@]/u.test(authority)) {
		throw new Error("Expected an HTTPS address without user information.")
	}
	const names = settingNames(authority)
	const authorityFields = fields.filter(({ id }) => names.has(id))
	if (authorityFields.length !== names.size) {
		throw new Error("An outbound address uses an undeclared hostname setting.")
	}
	if (
		authorityFields.some(
			({ id, default: fallback }) =>
				(Object.hasOwn(values, id) ? values[id] : fallback) === undefined,
		)
	) {
		return { kind: "setting", authority, fields: authorityFields }
	}
	return {
		kind: "host",
		host: integrationUrl("https://" + authority, authorityFields, values).host,
	}
}

function credentialAddresses(credential: CredentialDefinition): ReadonlyArray<string | undefined> {
	switch (credential.type) {
		case "secret":
			return []
		case "client_credentials":
		case "jwt_bearer":
			return [credential.token_url]
		case "oauth":
			return [credential.authorization_url, credential.token_url, credential.refresh?.url]
		case "oauth_discovered":
			return [credential.discover, credential.token_url]
		case "openid_connect":
			return [credential.metadata_url]
	}
}

const keyAddress = (spec: EventVerifier | undefined) =>
	spec?.type === "jwt" ? spec.keys : undefined

/** Read the destination facts before a host admits a private integration. */
export function allowedHosts(
	definition: Definition,
	settings: Values = {},
): ReadonlyArray<OutboundHost> {
	const { reference } = definition
	const credentials = Object.values(reference.credentials)
	const addresses = credentials.flatMap(credentialAddresses)
	const discoveries = new Set(
		credentials.flatMap((credential) => {
			if (credential.type === "oauth_discovered") {
				return [credential.discover]
			}
			return credential.type === "openid_connect" ? [credential.metadata_url] : []
		}),
	)
	const deliveryFields = new Set<string>()

	if ("speaks" in reference) {
		for (const protocol of reference.speaks) {
			addresses.push(protocol.base_url)
		}
		addresses.push(reference.models?.request?.replace(/^GET /u, ""))
	} else {
		const { api, mcp, events, channel } = reference.surfaces
		addresses.push(api?.base_url, mcp?.url, keyAddress(events?.verify))
		for (const verifier of events?.more_verify ?? []) {
			addresses.push(keyAddress(verifier))
		}
		if (api?.type === "openapi") {
			addresses.push(api.description, api.document_base_url, ...(api.more_descriptions ?? []))
		}
		if (channel?.base !== undefined) {
			const field = /^\{body\.([A-Za-z][A-Za-z0-9_.-]*)\}$/u.exec(channel.base)?.[1]
			if (field === undefined) {
				addresses.push(channel.base)
			} else if (channel.base_hosts !== undefined) {
				// The definition lists every host a delivered address may use.
				addresses.push(...channel.base_hosts.map((host) => `https://${host}`))
			} else {
				deliveryFields.add(field)
			}
		}
		for (const rule of channel?.messages ?? []) {
			addresses.push(rule.files?.base_url)
		}
	}

	const targets = new Map<string, OutboundHost>()
	for (const address of addresses) {
		if (address === undefined) {
			continue
		}
		const destination = authorityOf(address, reference.settings ?? [], settings)
		if (destination.kind === "host") {
			targets.set(destination.host, destination)
		} else if (destination.kind === "setting") {
			targets.set(destination.authority, destination)
		}
	}
	return [
		...[...targets]
			.sort(([left], [right]) => left.localeCompare(right, "en"))
			.map(([, target]) => target),
		...[...discoveries].sort().map((address) => ({ kind: "discovery" as const, address })),
		...[...deliveryFields].sort().map((field) => ({ kind: "delivery" as const, field })),
	]
}
