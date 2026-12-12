import {
	apiRequest,
	bodyCredentialCheckField,
	checkRequest,
	credentialHeaders,
	credentialQuery,
	credentialSend,
} from "./api.js"
import type { CredentialSend, ServiceDefinition } from "./definition.js"
import { isList } from "./json.js"
import { fakeOAuth } from "./testing-oauth.js"
import type { FakeAuthorization, FakeOAuthClient } from "./testing-oauth.js"

type Values = Readonly<Record<string, string>>

export interface FakeServiceOptions {
	/** Field values by credential id, the same values the host gives `credentialHeaders`. */
	readonly credentials: Readonly<Record<string, Values>>
	readonly settings?: Values
	/** The value the credential check reports where the definition reads an account or name. */
	readonly account?: string
	/**
	 * The OAuth client registered for each OAuth credential id. With one, the fake answers the
	 * credential's token address and accepts the access tokens it issues.
	 */
	readonly oauth?: Readonly<Record<string, FakeOAuthClient>>
}

export interface FakeServiceCall {
	readonly kind: "check" | "reply"
	readonly credential: string
	readonly method: string
	readonly url: string
	readonly body: FakeServiceBody
}

/** A fetch-shaped handler for one definition. `calls` lists the requests it accepted. */
export type FakeService = ((
	input: Request | URL | string,
	init?: RequestInit,
) => Promise<Response>) & {
	readonly calls: ReadonlyArray<FakeServiceCall>
	/**
	 * Stand in for the person approving a sign-in: check the parameters of the host's
	 * authorization request and return the code the token address accepts once. It throws when
	 * the request names another client or is not a code request.
	 */
	readonly authorize: (
		credential: string,
		params: URLSearchParams | Readonly<Record<string, string>>,
	) => FakeAuthorization
	/** End a refresh or access token the fake issued. */
	readonly revoke: (token: string) => void
}

type Tree = Record<string, unknown>

/** A parsed request body: JSON, form fields as an object, other text, or null without one. */
export type FakeServiceBody = Readonly<Record<string, unknown>> | string | number | boolean | null

function isTree(value: unknown): value is Tree {
	return value !== null && typeof value === "object"
}

function tree(list = false): Tree {
	const value: unknown = list ? [] : {}
	if (!isTree(value)) {
		throw new Error("Expected an object.")
	}
	return value
}

function setDeep(root: Tree, path: string, value: unknown): void {
	const fields = path.split(".")
	let cursor = root
	for (const [index, field] of fields.entries()) {
		if (field === "__proto__") {
			return
		}
		if (index === fields.length - 1) {
			if (!Object.hasOwn(cursor, field)) {
				cursor[field] = value
			}
			return
		}
		const existing: unknown = Object.hasOwn(cursor, field) ? cursor[field] : undefined
		if (isTree(existing)) {
			cursor = existing
			continue
		}
		const created = tree(/^\d+$/u.test(fields[index + 1] ?? ""))
		cursor[field] = created
		cursor = created
	}
}

/** Write a response that satisfies an `expect` mapping, taking the first of several options. */
function expectInto(root: Tree, expected: unknown, prefix = ""): void {
	if (isList(expected)) {
		if (expected.length > 0 && prefix !== "") {
			expectInto(root, expected[0], prefix)
		}
		return
	}
	if (isTree(expected)) {
		for (const [path, nested] of Object.entries(expected)) {
			expectInto(root, nested, prefix === "" ? path : `${prefix}.${path}`)
		}
		return
	}
	if (prefix !== "") {
		setDeep(root, prefix, expected)
	}
}

const placeholders = (template: string | undefined) =>
	[...(template ?? "").matchAll(/\{([^{}]+)\}/gu)].map(([, name]) => name ?? "")

const sorted = (params: URLSearchParams) =>
	[...params]
		.map(([name, value]) => `${name}=${value}`)
		.sort((left, right) => left.localeCompare(right))
		.join("&")

const sameParams = (left: URLSearchParams, right: URLSearchParams) => sorted(left) === sorted(right)

async function readBody(request: Request): Promise<FakeServiceBody> {
	const text = await request.text()
	if (text === "") {
		return null
	}
	if (request.headers.get("content-type")?.includes("application/x-www-form-urlencoded")) {
		return Object.fromEntries(new URLSearchParams(text))
	}
	try {
		const value: unknown = JSON.parse(text)
		if (isTree(value)) {
			return value
		}
		return typeof value === "string" || typeof value === "number" || typeof value === "boolean"
			? value
			: null
	} catch {
		return text
	}
}

const pathPrefix = (send: CredentialSend | undefined, values: Values) =>
	send !== undefined && "path" in send
		? send.path.replaceAll(/\{([^{}]+)\}/gu, (_, name: string) =>
				encodeURIComponent(Object.hasOwn(values, name) ? (values[name] ?? "") : ""),
			)
		: null

const unauthorized = () => Response.json({ error: "unauthorized" }, { status: 401 })
const notFound = () => Response.json({ error: "not found" }, { status: 404 })

function isFields(value: FakeServiceBody): value is Readonly<Record<string, unknown>> {
	return value !== null && typeof value === "object"
}

function withoutField(value: FakeServiceBody, field: string | null): FakeServiceBody {
	if (field === null || !isFields(value)) {
		return value
	}
	return Object.fromEntries(Object.entries(value).filter(([name]) => name !== field))
}

/**
 * A stand-in for one service, driven by its definition. It answers the definition's credential
 * check and channel reply when the request carries the credential where the definition places
 * it, 401 when it does not, and 404 for anything else. It opens no connection.
 */
export function fakeService(
	definition: ServiceDefinition,
	options: FakeServiceOptions,
): FakeService {
	const calls: Array<FakeServiceCall> = []
	const settings = options.settings ?? {}
	const api = definition.reference.surfaces.api
	const accepted = api?.accepts ?? []
	const reply = definition.reference.surfaces.channel?.reply
	let replies = 0
	const oauth = fakeOAuth(definition, options.oauth ?? {}, settings)

	/** The request address without the credential, and whether the credential was presented. */
	const present = (
		credential: string,
		request: Request,
		body: FakeServiceBody,
		base: string,
		extraSegment: boolean,
	) => {
		const url = new URL(request.url)
		const signedIn = oauth.presented(credential, request)
		if (signedIn !== null) {
			return { url, authorized: signedIn }
		}
		const values = Object.hasOwn(options.credentials, credential)
			? options.credentials[credential]
			: undefined
		const send = credentialSend(definition, credential)
		if (send !== undefined && "path" in send) {
			// A path credential sits directly after the base address.
			const basePath = new URL(base).pathname.replace(/\/$/u, "")
			const rest = url.pathname.slice(basePath.length)
			const expected = values === undefined ? null : pathPrefix(send, values)
			const segment = `/${rest.split("/")[1] ?? ""}`
			if (extraSegment) {
				url.pathname = basePath + rest.slice(segment.length)
			}
			return { url, authorized: extraSegment && expected !== null && segment === expected }
		}
		if (send !== undefined && "query" in send) {
			const given = url.searchParams.getAll(send.query)
			url.searchParams.delete(send.query)
			const expected = values === undefined ? null : credentialQuery(definition, credential, values)
			return {
				url,
				authorized: expected !== null && given.length === 1 && given[0] === expected[1],
			}
		}
		const field = bodyCredentialCheckField(definition, credential)
		if (send === undefined) {
			const token = values === undefined ? undefined : (values.token ?? Object.values(values)[0])
			return {
				url,
				authorized:
					(field === null && values !== undefined) ||
					(field !== null && token !== undefined && isFields(body) && body[field] === token),
			}
		}
		if (values === undefined) {
			return { url, authorized: false }
		}
		const headers = [...credentialHeaders(definition, credential, values)]
		return {
			url,
			authorized:
				headers.length > 0 && headers.every(([name, value]) => request.headers.get(name) === value),
		}
	}

	const checkBody = (): Tree => {
		const check = api?.check
		const root = tree(check?.response_type === "array")
		if (check?.expect !== undefined) {
			expectInto(root, check.expect)
		}
		for (const name of [...placeholders(check?.account), ...placeholders(check?.name)]) {
			setDeep(root, name, options.account ?? "fixture-account")
		}
		for (const field of check?.response_fields ?? []) {
			setDeep(root, field, "fixture")
		}
		return root
	}

	const replyBody = (): Tree => {
		const root = tree()
		for (const [path, value] of Object.entries(reply?.expect ?? {})) {
			setDeep(root, path, value)
		}
		replies++
		for (const name of placeholders(reply?.id)) {
			if (name.startsWith("body.")) {
				setDeep(root, name.slice(5), `reply_fixture_${replies}`)
			}
		}
		return root
	}

	const handle = async (input: Request | URL | string, init?: RequestInit): Promise<Response> => {
		const request = new Request(input, init)
		const body = await readBody(request)
		const token = oauth.enabled ? await oauth.token(request, body) : null
		if (token !== null) {
			return token
		}
		let base: string
		try {
			base = apiRequest(definition, { method: "GET", path: "/" }, settings).url.replace(/\/$/u, "")
		} catch {
			return notFound()
		}

		if (api?.check !== undefined) {
			let matched = false
			for (const { credential } of accepted) {
				let expected: Request
				try {
					const field = bodyCredentialCheckField(definition, credential)
					expected = checkRequest(
						definition,
						credential,
						settings,
						field === null ? undefined : "x",
					)
				} catch {
					continue
				}
				const target = new URL(expected.url)
				const { url, authorized } = present(
					credential,
					request,
					body,
					base,
					new URL(request.url).pathname.split("/").length > target.pathname.split("/").length,
				)
				const field = bodyCredentialCheckField(definition, credential)
				const expectedBody = withoutField(await readBody(expected), field)
				if (
					JSON.stringify(withoutField(body, field)) !== JSON.stringify(expectedBody) ||
					request.method !== expected.method ||
					url.origin + url.pathname !== target.origin + target.pathname ||
					!sameParams(url.searchParams, target.searchParams)
				) {
					continue
				}
				matched = true
				if (authorized) {
					calls.push({ kind: "check", credential, method: request.method, url: request.url, body })
					return Response.json(checkBody())
				}
			}
			if (matched) {
				return unauthorized()
			}
		}

		if (reply !== undefined) {
			const [method, path = ""] = reply.request.split(" ")
			// A reply to a delivered service address may go to any host the definition lists.
			const channel = definition.reference.surfaces.channel
			const target = new URL(request.url)
			const delivered =
				channel?.base?.startsWith("{body.") === true &&
				target.protocol === "https:" &&
				channel.base_hosts?.includes(target.hostname) === true
			const pathSegments = path.split("/").length - 1
			const replyBase = delivered
				? target.origin + target.pathname.split("/").slice(0, -pathSegments).join("/")
				: base
			const template = (new URL(replyBase).pathname.replace(/\/$/u, "") + path).split("/")
			const { url, authorized } = present(
				reply.credential,
				request,
				body,
				base,
				new URL(request.url).pathname.split("/").length > template.length,
			)
			const segments = url.pathname.split("/")
			if (
				request.method === method &&
				url.origin === new URL(replyBase).origin &&
				segments.length === template.length &&
				template.every((segment, index) =>
					/^\{[^{}]+\}$/u.test(segment) ? segments[index] !== "" : segments[index] === segment,
				)
			) {
				if (!authorized) {
					return unauthorized()
				}
				calls.push({
					kind: "reply",
					credential: reply.credential,
					method: request.method,
					url: request.url,
					body,
				})
				return Response.json(replyBody())
			}
		}
		return notFound()
	}
	return Object.assign(handle, {
		calls,
		authorize: (credential: string, params: URLSearchParams | Readonly<Record<string, string>>) =>
			oauth.authorize(credential, params),
		revoke: (token: string) => {
			oauth.revoke(token)
		},
	})
}
