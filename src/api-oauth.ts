import { fields } from "./api-document.js"
import type { CredentialAcceptance, CredentialDefinition, SettingField } from "./definition.js"
import { integrationUrl, settingNames } from "./templates.js"
import type { Values } from "./templates.js"

export type OAuthCredential = Extract<CredentialDefinition, { readonly type: "oauth" }>

/** How the client proves itself at the token address. */
export type OAuthClientAuth = "client_secret_post" | "client_secret_basic" | "none"

const oauthClientAuth: ReadonlyArray<OAuthClientAuth> = [
	"client_secret_post",
	"client_secret_basic",
	"none",
]

interface ApiOAuthDescription {
	readonly id: string
	readonly label: string
	readonly kind: "oauth"
	readonly permissions?: string
	/** The vendor's app registration steps. `{redirect_url}` stands for the host's own callback address. */
	readonly clientSetup: ReadonlyArray<string>
}

/** The facts a host needs to configure its own OAuth client for one API credential. */
export interface ApiOAuthOption extends ApiOAuthDescription {
	readonly ready: true
	readonly authorizationUrl: string
	readonly tokenUrl: string
	readonly scopes: ReadonlyArray<string>
	readonly scopeSeparator: string
	readonly authorizationParams: Readonly<Record<string, string>>
	/** Null when the definition does not state the method. */
	readonly clientAuth: OAuthClientAuth | null
	/** Null when the definition says nothing about refreshing. */
	readonly refresh: {
		readonly url?: string
		readonly rotates?: boolean
		readonly includeRedirectUri?: boolean
		readonly defaultLifetimeSeconds?: number
	} | null
	/** The header that carries the access token, with `{access_token}` where it goes. */
	readonly send: {
		readonly header: string
		readonly value: string
		readonly headers?: Readonly<Record<string, string>>
	}
}

/** An option whose addresses need settings the host has not given, or given wrongly. */
export interface ApiOAuthPending extends ApiOAuthDescription {
	readonly ready: false
	/** The settings the option's addresses are built from. */
	readonly needs: ReadonlyArray<string>
}

const bearer = { header: "Authorization", value: "Bearer {access_token}" } as const

/** The token header of an accepted OAuth credential, or null for a rule that is not one header. */
function oauthSend(send: CredentialAcceptance["send"]): ApiOAuthOption["send"] | null {
	if (send === undefined) {
		return bearer
	}
	if (!("header" in send) || [...send.value.matchAll(fields)].length !== 1) {
		return null
	}
	return {
		header: send.header,
		value: send.value.replace(fields, "{access_token}"),
		...(send.headers === undefined ? {} : { headers: send.headers }),
	}
}

export function apiOAuthOptions(
	accepts: ReadonlyArray<CredentialAcceptance>,
	credentialOf: (id: string) => OAuthCredential | undefined,
	settings: ReadonlyArray<SettingField>,
	values: Values,
): ReadonlyArray<ApiOAuthOption | ApiOAuthPending> {
	return accepts.flatMap(
		({ credential: id, send: rule }): Array<ApiOAuthOption | ApiOAuthPending> => {
			const credential = credentialOf(id)
			const send = oauthSend(rule)
			if (credential === undefined || send === null) {
				return []
			}
			const { label, permissions, refresh } = credential
			const description = {
				id,
				label,
				kind: "oauth" as const,
				...(permissions === undefined ? {} : { permissions }),
				clientSetup: credential.client?.setup ?? [],
			}
			const templates = [credential.authorization_url, credential.token_url, refresh?.url]
			try {
				const refreshUrl =
					refresh?.url === undefined
						? undefined
						: integrationUrl(refresh.url, settings, values).href
				return [
					{
						...description,
						ready: true as const,
						authorizationUrl: integrationUrl(credential.authorization_url, settings, values).href,
						tokenUrl: integrationUrl(credential.token_url, settings, values).href,
						scopes: credential.scopes ?? [],
						scopeSeparator: credential.scope_separator ?? " ",
						authorizationParams: credential.authorization_params ?? {},
						clientAuth: oauthClientAuth.find((method) => method === credential.client_auth) ?? null,
						refresh:
							refresh === undefined
								? null
								: {
										...(refreshUrl === undefined ? {} : { url: refreshUrl }),
										...(refresh.rotates === undefined ? {} : { rotates: refresh.rotates }),
										...(refresh.include_redirect_uri === undefined
											? {}
											: { includeRedirectUri: refresh.include_redirect_uri }),
										...(refresh.default_lifetime_seconds === undefined
											? {}
											: { defaultLifetimeSeconds: refresh.default_lifetime_seconds }),
									},
						send,
					},
				]
			} catch {
				const needs = new Set<string>()
				for (const template of templates) {
					for (const name of template === undefined ? [] : settingNames(template)) {
						if (name !== undefined) {
							needs.add(name)
						}
					}
				}
				return [{ ...description, ready: false as const, needs: [...needs] }]
			}
		},
	)
}
