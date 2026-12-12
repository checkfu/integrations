import { apiOAuth } from "./api.js"
import type { ApiOAuthOption } from "./api-oauth.js"
import type { ServiceDefinition } from "./definition.js"

type Values = Readonly<Record<string, string>>

/** The client a fake vendor has registered for one OAuth credential. */
export interface FakeOAuthClient {
	readonly clientId: string
	/** Left out for a public client. */
	readonly clientSecret?: string
}

export interface FakeAuthorization {
	/** The code the fake's token address accepts once. */
	readonly code: string
	/** The registered callback with `code` and `state`, or null without a `redirect_uri`. */
	readonly redirectUrl: string | null
}

interface Grant {
	readonly credential: string
	readonly redirectUri: string | undefined
	readonly challenge: string | undefined
	readonly method: string
}

const encoder = new TextEncoder()

async function s256(verifier: string): Promise<string> {
	const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", encoder.encode(verifier)))
	return btoa(String.fromCodePoint(...digest))
		.replaceAll("+", "-")
		.replaceAll("/", "_")
		.replace(/=+$/u, "")
}

const failure = (status: number, error: string) => Response.json({ error }, { status })

function basicCredentials(request: Request): readonly [string, string] | null {
	const encoded = /^Basic ([A-Za-z0-9+/=]+)$/u.exec(request.headers.get("authorization") ?? "")?.[1]
	if (encoded === undefined) {
		return null
	}
	try {
		const [id, ...secret] = atob(encoded).split(":")
		return [decodeURIComponent(id ?? ""), decodeURIComponent(secret.join(":"))]
	} catch {
		return null
	}
}

/** The vendor side of an authorization code sign-in for a definition's API OAuth credentials. */
export function fakeOAuth(
	definition: ServiceDefinition,
	clients: Readonly<Record<string, FakeOAuthClient>>,
	settings: Values,
) {
	const options = new Map<string, ApiOAuthOption>()
	for (const option of apiOAuth(definition, settings)) {
		if (option.ready && Object.hasOwn(clients, option.id)) {
			options.set(option.id, option)
		}
	}
	const codes = new Map<string, Grant>()
	const refreshTokens = new Map<string, string>()
	const accessTokens = new Map<string, string>()
	let issued = 0

	const tokens = (credential: string, rotate: boolean, refreshToken?: string) => {
		issued++
		const access = `access_fixture_${issued}`
		accessTokens.set(access, credential)
		const refresh =
			refreshToken === undefined || rotate ? `refresh_fixture_${issued}` : refreshToken
		if (refreshToken !== undefined && rotate) {
			refreshTokens.delete(refreshToken)
		}
		refreshTokens.set(refresh, credential)
		return Response.json(
			{
				access_token: access,
				token_type: "Bearer",
				expires_in: 3600,
				refresh_token: refresh,
				scope: (options.get(credential)?.scopes ?? []).join(
					options.get(credential)?.scopeSeparator ?? " ",
				),
			},
			{ headers: { "cache-control": "no-store" } },
		)
	}

	return {
		/** Whether any credential is registered, so the fake answers token requests. */
		enabled: options.size > 0,

		/** Check an authorization request's parameters and issue the code for it. */
		authorize(
			credential: string,
			params: URLSearchParams | Readonly<Record<string, string>>,
		): FakeAuthorization {
			const query = new URLSearchParams(params)
			const client = Object.hasOwn(clients, credential) ? clients[credential] : undefined
			if (client === undefined || !options.has(credential)) {
				throw new Error("The fake has no OAuth client for this credential.")
			}
			if (query.get("client_id") !== client.clientId) {
				throw new Error("unauthorized_client: client_id is not the registered client.")
			}
			if (query.get("response_type") !== "code") {
				throw new Error("unsupported_response_type: expected response_type=code.")
			}
			const challenge = query.get("code_challenge") ?? undefined
			const method = query.get("code_challenge_method") ?? "plain"
			if (challenge === undefined && query.has("code_challenge_method")) {
				throw new Error("invalid_request: code_challenge_method without code_challenge.")
			}
			if (method !== "S256" && method !== "plain") {
				throw new Error("invalid_request: unknown code_challenge_method.")
			}
			const redirectUri = query.get("redirect_uri") ?? undefined
			const code = `code_fixture_${codes.size + 1}`
			let redirectUrl: string | null = null
			if (redirectUri !== undefined) {
				if (!URL.canParse(redirectUri)) {
					throw new Error("invalid_request: redirect_uri is not an absolute address.")
				}
				const target = new URL(redirectUri)
				target.searchParams.set("code", code)
				const state = query.get("state")
				if (state !== null) {
					target.searchParams.set("state", state)
				}
				redirectUrl = target.href
			}
			codes.set(code, { credential, redirectUri, challenge, method })
			return { code, redirectUrl }
		},

		/** End a refresh or access token, as a person revoking the app does. */
		revoke(token: string): void {
			refreshTokens.delete(token)
			accessTokens.delete(token)
		},

		/** Whether a request carries a live access token where the definition places it. */
		presented(credential: string, request: Request): boolean | null {
			const option = options.get(credential)
			if (option === undefined) {
				return null
			}
			const [before = "", after = ""] = option.send.value.split("{access_token}")
			const header = request.headers.get(option.send.header) ?? ""
			const token =
				header.startsWith(before) && header.endsWith(after)
					? header.slice(before.length, header.length - after.length)
					: ""
			return accessTokens.get(token) === credential
		},

		/** Answer a token request, or null for a request to another address. */
		async token(request: Request, body: unknown): Promise<Response | null> {
			const address = request.url.split("?")[0]
			const matching = [...options.values()].filter(
				(option) => option.tokenUrl === address || option.refresh?.url === address,
			)
			if (matching.length === 0 || request.method !== "POST") {
				return null
			}
			const form = new Map<string, string>()
			if (body !== null && typeof body === "object") {
				for (const [name, value] of Object.entries(body)) {
					if (typeof value === "string") {
						form.set(name, value)
					}
				}
			}
			const basic = basicCredentials(request)
			const option = matching.find((candidate) => {
				const client = Object.hasOwn(clients, candidate.id) ? clients[candidate.id] : undefined
				if (client === undefined) {
					return false
				}
				const named = form.get("client_id") === client.clientId
				const inBody = named && form.get("client_secret") === client.clientSecret
				const inHeader =
					basic !== null && basic[0] === client.clientId && basic[1] === client.clientSecret
				if (candidate.clientAuth === "client_secret_post") {
					return inBody && basic === null
				}
				if (candidate.clientAuth === "client_secret_basic") {
					return inHeader && !form.has("client_secret")
				}
				if (candidate.clientAuth === "none") {
					return named && !form.has("client_secret")
				}
				// The definition states no method, so either standard one is accepted.
				return inBody !== inHeader
			})
			if (option === undefined) {
				return failure(401, "invalid_client")
			}
			const grantType = form.get("grant_type")
			if (grantType === "refresh_token") {
				const refreshToken = form.get("refresh_token") ?? ""
				if (refreshTokens.get(refreshToken) !== option.id) {
					return failure(400, "invalid_grant")
				}
				return tokens(option.id, option.refresh?.rotates === true, refreshToken)
			}
			if (grantType !== "authorization_code" || address !== option.tokenUrl) {
				return failure(400, "unsupported_grant_type")
			}
			const code = form.get("code") ?? ""
			const grant = codes.get(code)
			// A code works once, whether or not the exchange succeeds.
			codes.set(code, { credential: "", redirectUri: undefined, challenge: undefined, method: "" })
			if (grant === undefined || grant.credential !== option.id) {
				return failure(400, "invalid_grant")
			}
			if (grant.redirectUri !== undefined && form.get("redirect_uri") !== grant.redirectUri) {
				return failure(400, "invalid_grant")
			}
			if (grant.challenge !== undefined) {
				const verifier = form.get("code_verifier") ?? ""
				const expected = grant.method === "S256" ? await s256(verifier) : verifier
				if (verifier === "" || expected !== grant.challenge) {
					return failure(400, "invalid_grant")
				}
			}
			return tokens(option.id, false)
		},
	}
}
