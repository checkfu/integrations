import { isOwnKey } from "./own-key.js"
import type { EventsSurface, EventVerifier, ServiceDefinition } from "./definition.js"
import { webhooks } from "./generated/webhooks.js"
import {
	decodeStandardSigningSecret,
	encodeBase64,
	signHmacSha256,
	signedBytes,
	standardSignatureLimit,
	verifyStandardDelivery,
} from "./signatures.js"
import { webhookPlan } from "./webhook-plan.js"
import { hmacKeyBytes, isHmacType, sortedFormSignedContent, verifyHmac } from "./webhook-hmac.js"
import { verifyEd25519 } from "./webhook-ed25519.js"
import type { Ed25519Verifier } from "./webhook-ed25519.js"
import type { HmacVerificationOptions, HmacVerifier, SignatureResult } from "./webhook-hmac.js"
import { verifySharedToken, verifyToken } from "./webhook-token.js"
import type { SharedToken } from "./webhook-token.js"
import { verifyJwt } from "./webhook-jwt.js"
import { documentKeys } from "./webhook-x509.js"
import { readJson } from "./json-response.js"
import type { JwtVerifier, WebhookJwtOptions } from "./webhook-jwt.js"
export type { WebhookJwtOptions, WebhookPublicKey } from "./webhook-jwt.js"
import {
	bodyValue,
	digestWebhookBody,
	isOpaqueId,
	isPositiveInt64,
	isRecord,
	nonempty,
	normalizedUuid,
	parsePayload,
	positiveInt64Value,
	readValue,
	renderValue,
} from "./webhook-values.js"

export { webhookExceptions } from "./webhook-exceptions.js"
export { webhooks }

export type NativeWebhookId = keyof typeof webhooks
export type WebhookSource = string | ServiceDefinition
export type WebhookRequest = { readonly headers: Headers; readonly body: Uint8Array }
export type WebhookSecrets = string | ReadonlyArray<string>

type LegacyProtocol =
	| "github-hmac"
	| "linear-hmac"
	| "notion-hmac"
	| "svix-hmac"
	| "polar-hmac"
	| "stripe-hmac"
	| "paddle-hmac"

export interface WebhookAdapter {
	readonly protocol?: LegacyProtocol
	readonly setup: "generate" | "import" | "challenge"
	readonly secretPrefixes?: ReadonlyArray<string>
}

export type WebhookFieldFormat =
	| "uuid"
	| "opaque_id"
	| "positive_integer"
	| "positive_int64"
	| "positive_int64_or_string"
type WebhookFields = Readonly<
	Partial<
		Record<
			| "event"
			| "eventFallback"
			| "id"
			| "account"
			| "claimedEvent"
			| "claimedEventFallback"
			| "claimedId",
			string
		>
	>
>

type HandshakeResponse = {
	readonly status: number
	readonly headers: Readonly<Record<string, string>>
}
type HandshakePlan =
	| { readonly kind: "head" }
	| { readonly kind: "capture"; readonly field: string }
	| {
			readonly kind: "response"
			readonly field?: string
			readonly values: Readonly<Record<string, string>>
			readonly response: HandshakeResponse
	  }
	| {
			readonly kind: "query"
			readonly field: string
			readonly token: string
			readonly values: Readonly<Record<string, string>>
			readonly response: HandshakeResponse
	  }

/**
 * One step of a source's setup. A `manual` step is needed only when the host does not register
 * the events address itself; an `always` step is needed either way.
 */
export interface SetupStep {
	readonly text: string
	readonly when: "always" | "manual"
}

export interface WebhookDefinition extends WebhookAdapter {
	readonly name: string
	readonly verify: ReadonlyArray<
		HmacVerifier | Ed25519Verifier | (EventVerifier & { readonly type: "standard_webhooks" })
	>
	readonly fields: WebhookFields
	readonly idBodyTimestamp?: string
	readonly idFromSignature?: true
	readonly eventShapes?: EventsSurface["event_shapes"]
	readonly notificationPoll?: { readonly event: string; readonly poll: string } & (
		| {
				readonly registrationToken: true
				readonly catchUpSeconds?: number
				readonly inputs: ReadonlyArray<{ readonly input: string; readonly pattern?: string }>
		  }
		| {
				readonly registrationToken?: never
				readonly inputs: ReadonlyArray<{
					readonly input: string
					readonly field: string
					readonly fromReceipt?: true
					readonly pattern?: string
				}>
		  }
	)
	readonly batch?: { readonly outer: string; readonly inner?: string }
	readonly equalFields?: ReadonlyArray<readonly [string, string]>
	readonly bodyFormats?: ReadonlyArray<"json" | "form">
	readonly fieldFormats?: Readonly<Partial<Record<"account" | "id", WebhookFieldFormat>>>
	readonly handshake?: HandshakePlan
	readonly instructions?: ReadonlyArray<SetupStep>
	readonly sharedToken?: SharedToken
	readonly jwt?: JwtVerifier
	readonly claimedEventKeys?: ReadonlyArray<string>
	readonly signedEventKeys?: ReadonlyArray<string>
}

type AuthFailure = "secret" | "signature" | "timestamp"

export interface VerifiedWebhookEvent {
	readonly event: string | null
	readonly id: string | null
	readonly account: string | null
	readonly payload: Readonly<Record<string, unknown>>
}

export type VerifiedWebhook = {
	readonly ok: true
	readonly proof: "signature"
	readonly event: string | null
	readonly id: string | null
	readonly account: string | null
	readonly claimed: { readonly event: string | null; readonly id: string | null }
	readonly payload: unknown
	/** Present for a signed batch, including an empty delivery. */
	readonly events?: ReadonlyArray<VerifiedWebhookEvent>
}
export type SharedTokenWebhook = Omit<
	VerifiedWebhook,
	"proof" | "event" | "id" | "account" | "events"
> & {
	readonly proof: "shared_token"
	readonly event: null
	readonly id: null
	readonly account: null
}
export type JwtWebhook = Omit<SharedTokenWebhook, "proof"> & { readonly proof: "jwt" }
export type WebhookVerification =
	| VerifiedWebhook
	| SharedTokenWebhook
	| JwtWebhook
	| {
			readonly ok: false
			readonly reason: "unknown_source" | "malformed" | "keys" | "claims" | AuthFailure
	  }
export interface SignedWebhookOptions {
	readonly nowMs?: number
	/** The host's exact registered HTTPS address for a scheme that signs it. */
	readonly receiverUrl?: string
	/** The receiver's freshness limit when the definition delegates this decision. */
	readonly timestampToleranceSeconds?: number
}
export interface WebhookHandshakeOptions extends SignedWebhookOptions {
	/** The host-held challenge token, separate from the delivery signing secret. */
	readonly challengeToken?: string
}
type WebhookVerificationOptions = SignedWebhookOptions & { readonly jwt?: WebhookJwtOptions }

const unclaimed = Object.freeze({ event: null, id: null })
const encoder = new TextEncoder()

function getWebhook(source: WebhookSource): WebhookDefinition | undefined {
	if (typeof source === "string") {
		return isOwnKey(webhooks, source) ? webhooks[source] : undefined
	}
	try {
		return webhookPlan(source.id, source) ?? undefined
	} catch {
		return undefined
	}
}

export interface WebhookPollBinding {
	readonly id: string
	readonly inputs: Readonly<Record<string, string>>
}

export interface WebhookPoll {
	readonly poll: string
	readonly inputs: Readonly<Record<string, string>>
}

function boundWebhookPoll(
	plan: NonNullable<WebhookDefinition["notificationPoll"]>,
	binding: WebhookPollBinding,
): WebhookPoll | null {
	if (!isOpaqueId(binding.id)) {
		return null
	}
	const entries: Array<readonly [string, string]> = []
	for (const rule of plan.inputs) {
		const { input, pattern } = rule
		const value =
			"fromReceipt" in rule && rule.fromReceipt
				? binding.id
				: Object.hasOwn(binding.inputs, input)
					? binding.inputs[input]
					: undefined
		if (
			typeof value !== "string" ||
			!isOpaqueId(value) ||
			(pattern !== undefined && !new RegExp(pattern, "u").test(value))
		) {
			return null
		}
		entries.push([input, value])
	}
	return { poll: plan.poll, inputs: Object.fromEntries(entries) }
}

/** Resolve the poll from an existing managed registration, using only saved registration values. */
export function webhookPoll(
	source: WebhookSource,
	binding: WebhookPollBinding,
): WebhookPoll | null {
	const plan = getWebhook(source)?.notificationPoll
	return plan === undefined ? null : boundWebhookPoll(plan, binding)
}

/** The event name exposed to authors for this managed notification's payload stream. */
export function webhookPollEvent(source: WebhookSource): string | null {
	return getWebhook(source)?.notificationPoll?.event ?? null
}

/** The maximum time to keep checking an idle feed after an authenticated wake. */
export function webhookPollCatchUpSeconds(source: WebhookSource): number | null {
	const plan = getWebhook(source)?.notificationPoll
	return plan?.registrationToken === true ? (plan.catchUpSeconds ?? null) : null
}

/** Authenticate a wake for the saved registration. Only the poll supplies delivery data. */
export async function verifyWebhookPoll(
	source: WebhookSource,
	request: WebhookRequest,
	secrets: WebhookSecrets,
	binding: WebhookPollBinding,
	options: SignedWebhookOptions = {},
): Promise<WebhookPoll | null> {
	const definition = getWebhook(source)
	const plan = definition?.notificationPoll
	if (plan === undefined) {
		return null
	}
	const prepared = boundWebhookPoll(plan, binding)
	if (prepared === null) {
		return null
	}
	if (plan.registrationToken === true) {
		const token = definition?.sharedToken
		if (token === undefined) {
			return null
		}
		const proof = await withSecrets(secrets, (key) =>
			verifySharedToken(token, request.headers, {}, key),
		)
		return typeof proof === "string" ? null : prepared
	}
	const proof = await verifyWebhook(source, request, secrets, options)
	return proof.ok &&
		proof.proof === "signature" &&
		plan.inputs.every(
			({ input, field }) => bodyValue(proof.payload, field) === prepared.inputs[input],
		)
		? prepared
		: null
}

const standardHeaders = ["webhook-id", "webhook-timestamp", "webhook-signature"]
const headersIn = (template: string | undefined) =>
	Array.from(template?.matchAll(/\{header\.([a-z0-9_-]+)\}/giu) ?? [], (match) => match[1] ?? "")

function verificationHeaders(definition: WebhookDefinition): Array<string> {
	const names = definition.verify.flatMap((spec) =>
		spec.type === "standard_webhooks"
			? standardHeaders
			: [spec.header, ...headersIn(spec.signed_content), ...headersIn(spec.timestamp?.value)],
	)
	const tokenHeader = definition.jwt?.header ?? definition.sharedToken?.header
	if (tokenHeader !== undefined) {
		names.push(tokenHeader)
	}
	return names
}

export function webhookHeaders(source: WebhookSource): ReadonlyArray<string> {
	if (source === "webhook") {
		return [...standardHeaders]
	}
	const definition = getWebhook(source)
	if (definition === undefined) {
		return []
	}
	return [
		...new Set(
			[
				...verificationHeaders(definition),
				...Object.values(definition.fields).flatMap(headersIn),
			].map((name) => name.toLowerCase()),
		),
	]
}

/**
 * Describe where the host can fetch the verifier's signing keys, how long to keep them, and what
 * the address serves. Pass the response to `readWebhookKeys`.
 */
export function webhookKeysUrl(source: WebhookSource): {
	readonly url: string
	readonly maxAgeSeconds: number
	readonly format: "jwks" | "x509"
} | null {
	const plan = getWebhook(source)?.jwt
	return plan === undefined
		? null
		: { url: plan.url, maxAgeSeconds: plan.maxAgeSeconds, format: plan.keysFormat }
}

/**
 * Read the host's direct response from the key address into the key set the verifier takes as
 * `jwt.keySet`. Certificates become RSA keys; a document with any other entry is refused.
 */
export async function readWebhookKeys(
	source: WebhookSource,
	response: Response,
	{ nowMs = Date.now() }: { readonly nowMs?: number } = {},
): Promise<WebhookJwtOptions["keySet"] | null> {
	const plan = getWebhook(source)?.jwt
	if (
		plan === undefined ||
		response.status !== 200 ||
		response.redirected ||
		(response.url !== "" && response.url !== plan.url)
	) {
		await response.body?.cancel().catch(() => undefined)
		return null
	}
	const keys = await documentKeys(plan.keysFormat, await readJson(response, 256 * 1024))
	return keys === null ? null : { url: plan.url, fetchedAtMs: nowMs, keys }
}

export const allWebhookHeaders: ReadonlyArray<string> = Object.freeze([
	...new Set(["webhook", ...Object.keys(webhooks)].flatMap(webhookHeaders)),
])

/**
 * The setup steps for a source, with its events address in place of `{events_url}`. With
 * `registered`, only the steps still needed after the host registered the address itself.
 */
export function setupSteps(
	source: WebhookSource,
	{ url, registered = false }: { readonly url: string; readonly registered?: boolean },
): ReadonlyArray<string> {
	return (getWebhook(source)?.instructions ?? []).flatMap(({ text, when }) =>
		registered && when === "manual" ? [] : [text.replaceAll("{events_url}", () => url)],
	)
}

function captureValue(field: string, data: unknown): string | null {
	if (!isRecord(data) || Object.keys(data).length !== 1 || !Object.hasOwn(data, field)) {
		return null
	}
	const token = data[field]
	return typeof token === "string" && /^[A-Za-z0-9_-]{20,512}$/u.test(token) ? token : null
}

export async function webhookHandshake(
	source: WebhookSource,
	request: WebhookRequest & { readonly method: string; readonly query?: URLSearchParams },
	secrets: WebhookSecrets = [],
	options: WebhookHandshakeOptions = {},
): Promise<
	| { readonly secret: string }
	| { readonly respond: HandshakeResponse & { readonly body: string } }
	| null
> {
	const plan = getWebhook(source)?.handshake
	if (plan === undefined) {
		return null
	}
	if (plan.kind === "head") {
		return request.method === "HEAD" && request.body.byteLength === 0
			? { respond: { status: 200, headers: {}, body: "" } }
			: null
	}
	if (plan.kind === "query") {
		const { query } = request
		if (request.method !== "GET" || query === undefined || request.body.byteLength !== 0) {
			return null
		}
		const read = (name: string) => {
			const values = query.getAll(name)
			return values.length === 1 ? (values[0] ?? null) : null
		}
		const challenge = read(plan.field)
		if (
			challenge === null ||
			!/^[!-~]{1,512}$/u.test(challenge) ||
			Object.entries(plan.values).some(([field, expected]) => read(field) !== expected)
		) {
			return null
		}
		const proof = await verifyToken(read(plan.token), options.challengeToken ?? "", 512)
		return typeof proof === "string" ? null : { respond: { ...plan.response, body: challenge } }
	}
	if (request.method !== "POST") {
		return null
	}
	const payload = parsePayload(request.body)
	if (plan.kind === "capture") {
		if (webhookHeaders(source).some((name) => request.headers.has(name))) {
			return null
		}
		const secret = captureValue(plan.field, payload)
		return secret === null ? null : { secret }
	}
	if (!isRecord(payload)) {
		return null
	}
	const challenge =
		plan.field === undefined
			? ""
			: nonempty(Object.hasOwn(payload, plan.field) ? payload[plan.field] : undefined)
	if (
		challenge === null ||
		Object.entries(plan.values).some(
			([key, expected]) =>
				renderValue(key, (field) => nonempty(readValue(field, request.headers, payload))) !==
				expected,
		)
	) {
		return null
	}
	const verified = await verifyWebhook(source, request, secrets, options)
	return verified.ok && verified.proof === "signature"
		? { respond: { ...plan.response, body: challenge } }
		: null
}

function matchesSecret(definition: WebhookDefinition, secret: string): boolean {
	const prefixes = definition.secretPrefixes
	return (
		prefixes !== undefined &&
		/^[!-~]{16,512}$/u.test(secret) &&
		prefixes.some((prefix) => secret.startsWith(prefix)) &&
		definition.verify.every((spec) => {
			if (spec.secret?.decode === "base64") {
				return decodeStandardSigningSecret(secret) !== null
			}
			if (spec.secret?.decode === "hex" && isHmacType(spec.type)) {
				return hmacKeyBytes(spec, secret) !== null
			}
			return true
		})
	)
}

export function isWebhookEndpointSecret(source: WebhookSource, secret: string): boolean {
	const definition = getWebhook(source)
	return definition !== undefined && matchesSecret(definition, secret)
}

async function authenticateStandard(
	{ body, headers }: WebhookRequest,
	key: Uint8Array<ArrayBuffer>,
	nowMs: number,
	tolerance: number,
): Promise<AuthFailure | null> {
	return verifyStandardDelivery(
		body,
		{
			id: headers.get("webhook-id"),
			timestamp: headers.get("webhook-timestamp"),
			signatures: headers.get("webhook-signature"),
		},
		key,
		nowMs,
		tolerance,
	)
}

async function authenticateNative(
	definition: WebhookDefinition,
	request: WebhookRequest,
	secret: string,
	timing: HmacVerificationOptions,
): Promise<SignatureResult> {
	const { nowMs } = timing
	const id = definition.fields.id
	if (id?.startsWith("{header.") && definition.fieldFormats?.id === "opaque_id") {
		const delivery = renderValue(id, (name) => nonempty(readValue(name, request.headers, null)))
		if (delivery === null || !isOpaqueId(delivery)) {
			return "signature"
		}
	}
	let failure: AuthFailure = "secret"
	for (const spec of definition.verify) {
		if (spec.type === "standard_webhooks") {
			const key = secret.startsWith("whsec_") ? decodeStandardSigningSecret(secret) : null
			if (key === null) {
				continue
			}
			const result = await authenticateStandard(
				request,
				key,
				nowMs,
				typeof spec.tolerance_seconds === "number" ? spec.tolerance_seconds : 300,
			)
			if (result === null) {
				return { signature: null }
			}
			if (result === "timestamp") {
				return result
			}
			failure = result
			continue
		}
		const result =
			spec.type === "ed25519"
				? await verifyEd25519(
						request.body,
						request.headers.get(spec.timestampHeader),
						request.headers.get(spec.header),
						secret,
						spec.toleranceSeconds,
						nowMs,
						spec,
					)
				: await verifyHmac(spec, request, secret, timing)
		if (typeof result !== "string" || result === "timestamp") {
			return result
		}
		if (result === "signature") {
			failure = result
		}
	}
	return failure
}

async function withSecrets(
	secrets: WebhookSecrets,
	authenticate: (secret: string) => Promise<SignatureResult>,
): Promise<SignatureResult> {
	let failure: AuthFailure = "secret"
	for (const secret of typeof secrets === "string" ? [secrets] : secrets) {
		const result = await authenticate(secret)
		if (typeof result !== "string") {
			return result
		}
		if (result === "timestamp" || (failure === "secret" && result === "signature")) {
			failure = result
		}
	}
	return failure
}

function formatField(value: string | null, format: WebhookFieldFormat | undefined): string | null {
	if (format === "uuid") {
		return normalizedUuid(value)
	}
	if (format === "opaque_id" && value !== null && !isOpaqueId(value)) {
		return null
	}
	return value
}

export type SignStandardWebhookInput = {
	readonly id: string
	readonly timestampSeconds: number
	readonly payload: string | Uint8Array
	readonly secrets: WebhookSecrets
}

export async function signStandardWebhook({
	id,
	timestampSeconds,
	payload,
	secrets,
}: SignStandardWebhookInput): Promise<string> {
	if (id.trim() !== id || id === "" || /[.\r\n\0]/u.test(id)) {
		throw new Error("Invalid webhook delivery id.")
	}
	if (!Number.isSafeInteger(timestampSeconds) || timestampSeconds < 0) {
		throw new Error("Invalid webhook timestamp.")
	}

	const content = signedBytes(
		`${id}.${timestampSeconds}.`,
		typeof payload === "string" ? encoder.encode(payload) : payload,
	)
	const signatures: Array<string> = []
	for (const secret of typeof secrets === "string" ? [secrets] : secrets) {
		const key = decodeStandardSigningSecret(secret)
		if (key === null) {
			throw new Error("Invalid webhook signing secret.")
		}
		signatures.push("v1," + encodeBase64(await signHmacSha256(key, content)))
	}
	const header = signatures.join(" ")
	if (header === "" || header.length > standardSignatureLimit) {
		throw new Error("Invalid number of webhook signing secrets.")
	}
	return header
}

export function generateWebhookSecret(): string {
	return "whsec_" + encodeBase64(crypto.getRandomValues(new Uint8Array(32)))
}

/** Verify a Standard Webhooks delivery, including its signed opaque id. */
export async function verifyStandardWebhook(
	request: WebhookRequest,
	secrets: WebhookSecrets,
	{ nowMs = Date.now() }: { readonly nowMs?: number } = {},
): Promise<WebhookVerification> {
	const authenticated = await withSecrets(secrets, async (secret) => {
		const key = decodeStandardSigningSecret(secret)
		if (key === null) {
			return "secret"
		}
		return (await authenticateStandard(request, key, nowMs, 300)) ?? { signature: null }
	})
	if (typeof authenticated === "string") {
		return { ok: false, reason: authenticated }
	}
	return {
		ok: true,
		proof: "signature",
		id: request.headers.get("webhook-id"),
		account: null,
		event: null,
		claimed: unclaimed,
		payload: parsePayload(request.body),
	}
}

function claimedValue(
	definition: WebhookDefinition,
	field: "claimedId" | "claimedEvent" | "claimedEventFallback",
	headers: Headers,
	payload: unknown,
): string | null {
	const template = definition.fields[field]
	return template === undefined
		? null
		: renderValue(template, (name) => {
				const value = readValue(name, headers, payload)
				return typeof value === "number" && Number.isSafeInteger(value)
					? String(value)
					: nonempty(value)
			})
}

function batchItems({ outer, inner }: NonNullable<WebhookDefinition["batch"]>, payload: unknown) {
	const entries = outer === "" ? payload : bodyValue(payload, outer)
	if (!Array.isArray(entries) || !entries.every(isRecord)) {
		return null
	}
	if (inner === undefined) {
		return entries
	}
	const items: Array<Readonly<Record<string, unknown>>> = []
	for (const entry of entries) {
		const children = bodyValue(entry, inner)
		if (!Array.isArray(children) || !children.every(isRecord)) {
			return null
		}
		for (const child of children) {
			items.push(child)
		}
	}
	return items
}

function eventFromKeys(
	payload: Readonly<Record<string, unknown>>,
	keys: ReadonlyArray<string> | undefined,
) {
	const matches = keys?.filter((key) => Object.hasOwn(payload, key))
	return matches?.length === 1 ? (matches[0] ?? null) : null
}

/** Verify a delivery proof. Only fields covered by the proof are returned as trusted metadata. */
export async function verifyWebhook(
	source: WebhookSource,
	request: WebhookRequest,
	secrets: WebhookSecrets,
	{ nowMs = Date.now(), jwt, ...timing }: WebhookVerificationOptions = {},
): Promise<WebhookVerification> {
	if (source === "webhook") {
		return verifyStandardWebhook(request, secrets, { nowMs })
	}
	const definition = getWebhook(source)
	if (definition === undefined) {
		return { ok: false, reason: "unknown_source" }
	}
	if (definition.jwt !== undefined) {
		const payload = parsePayload(request.body)
		if (!isRecord(payload)) {
			return { ok: false, reason: "malformed" }
		}
		const failure = await verifyJwt(definition.jwt, request.headers, payload, jwt, nowMs)
		if (failure !== null) {
			return { ok: false, reason: failure }
		}
		return {
			ok: true,
			proof: "jwt",
			payload,
			event: null,
			id: null,
			account: null,
			claimed: {
				id: claimedValue(definition, "claimedId", request.headers, payload),
				event:
					claimedValue(definition, "claimedEvent", request.headers, payload) ??
					claimedValue(definition, "claimedEventFallback", request.headers, payload),
			},
		}
	}
	const token = definition.sharedToken
	if (token !== undefined) {
		const payload = parsePayload(request.body)
		if (!isRecord(payload)) {
			return { ok: false, reason: "malformed" }
		}
		const authenticated = await withSecrets(secrets, (secret) =>
			verifySharedToken(token, request.headers, payload, secret),
		)
		if (typeof authenticated === "string") {
			return { ok: false, reason: authenticated }
		}
		const { bodyField } = token
		const cleanPayload =
			bodyField === undefined
				? payload
				: Object.fromEntries(Object.entries(payload).filter(([key]) => key !== bodyField))
		return {
			ok: true,
			proof: "shared_token",
			payload: cleanPayload,
			id: null,
			event: null,
			account: null,
			claimed: {
				id: claimedValue(definition, "claimedId", request.headers, cleanPayload),
				event:
					eventFromKeys(cleanPayload, definition.claimedEventKeys) ??
					claimedValue(definition, "claimedEvent", request.headers, cleanPayload) ??
					claimedValue(definition, "claimedEventFallback", request.headers, cleanPayload),
			},
		}
	}
	const authenticated = await withSecrets(secrets, async (secret) =>
		definition.secretPrefixes !== undefined && !matchesSecret(definition, secret)
			? "secret"
			: authenticateNative(definition, request, secret, { ...timing, nowMs }),
	)
	if (typeof authenticated === "string") {
		return { ok: false, reason: authenticated }
	}
	if (definition.verify[0]?.signed_content === sortedFormSignedContent) {
		// Concatenation without delimiters allows different form fields to produce the same signed string.
		return {
			ok: true,
			proof: "signature",
			payload: null,
			id: null,
			event: null,
			account: null,
			claimed: unclaimed,
		}
	}
	const formats = definition.fieldFormats
	const integers = [formats?.account, formats?.id].some(
		(format) => format === "positive_int64" || format === "positive_int64_or_string",
	)
		? new WeakMap<object, Map<string, string>>()
		: undefined
	const payload = parsePayload(request.body, definition.bodyFormats?.includes("form"), integers)
	if (
		definition.equalFields?.some(([left, right]) => {
			const value = nonempty(readValue(left, request.headers, payload))
			return value === null || value !== readValue(right, request.headers, payload)
		})
	) {
		return { ok: false, reason: "claims" }
	}
	const read = (field: keyof WebhookFields, item?: VerifiedWebhookEvent["payload"]) => {
		const template = definition.fields[field]
		if (template === undefined) {
			return null
		}
		const format =
			field === "account" || field === "id" ? definition.fieldFormats?.[field] : undefined
		const value = renderValue(template, (name) => {
			const fromItem = name.startsWith("event.")
			const raw = fromItem
				? bodyValue(item, name.slice("event.".length))
				: readValue(name, request.headers, payload)
			if (
				(format === "positive_int64" || format === "positive_int64_or_string") &&
				integers !== undefined
			) {
				if (!fromItem && !name.startsWith("body.")) {
					return null
				}
				if (
					format === "positive_int64_or_string" &&
					typeof raw === "string" &&
					isPositiveInt64(raw)
				) {
					return raw
				}
				return positiveInt64Value(
					integers,
					fromItem ? item : payload,
					name.slice(name.indexOf(".") + 1),
				)
			}
			if (format === "positive_integer") {
				return typeof raw === "number" && Number.isSafeInteger(raw) && raw > 0 ? String(raw) : null
			}
			return nonempty(raw)
		})
		return formatField(value, format)
	}
	const readEvent = (item?: VerifiedWebhookEvent["payload"]) =>
		read("event", item) ?? read("eventFallback", item)
	if (definition.batch !== undefined) {
		const items = batchItems(definition.batch, payload)
		if (items === null) {
			return { ok: false, reason: "malformed" }
		}
		return {
			ok: true,
			proof: "signature",
			payload,
			event: null,
			id: null,
			account: read("account"),
			claimed: {
				event: read("claimedEvent") ?? read("claimedEventFallback"),
				id: read("claimedId"),
			},
			events: items.map((item) => ({
				payload: item,
				id: read("id", item),
				account: read("account", item),
				event: readEvent(item) ?? eventFromKeys(item, definition.signedEventKeys),
			})),
		}
	}
	if (!isRecord(payload)) {
		return { ok: false, reason: "malformed" }
	}
	const shape = definition.eventShapes?.find(
		(rule) =>
			rule.objects.every((field) => Object.hasOwn(payload, field) && isRecord(payload[field])) &&
			!rule.absent?.some((field) => Object.hasOwn(payload, field)) &&
			Object.entries(rule.when ?? {}).every(([field, choices]) => {
				const value = Object.hasOwn(payload, field) ? payload[field] : undefined
				return typeof value === "string" && choices.includes(value)
			}),
	)
	const event =
		shape === undefined
			? readEvent()
			: renderValue(shape.value, (name) => nonempty(readValue(name, request.headers, payload)))
	let id = read("id")
	if (definition.idFromSignature === true) {
		id = authenticated.signature
	} else if (definition.idBodyTimestamp !== undefined) {
		id = await digestWebhookBody(payload, definition.idBodyTimestamp)
	}
	return {
		ok: true,
		proof: "signature",
		payload,
		id,
		account: read("account"),
		event,
		claimed: { event: read("claimedEvent") ?? read("claimedEventFallback"), id: read("claimedId") },
	}
}

type WebhookScheme = WebhookDefinition["verify"][number]["type"] | "shared_token" | "jwt"

export type WebhookExplanationStep =
	| { readonly kind: "scheme"; readonly schemes: ReadonlyArray<WebhookScheme> }
	| {
			readonly kind: "inputs"
			readonly bodyBytes: number
			readonly headers: ReadonlyArray<{ readonly name: string; readonly present: boolean }>
	  }
	| {
			readonly kind: "result"
			readonly ok: true
			readonly proof: Extract<WebhookVerification, { ok: true }>["proof"]
	  }
	| {
			readonly kind: "result"
			readonly ok: false
			readonly reason: Extract<WebhookVerification, { ok: false }>["reason"]
	  }

/** Describe what verification considers without returning the contents of any request field. */
export async function explain(
	source: WebhookSource,
	request: WebhookRequest,
	secrets: WebhookSecrets,
	options: WebhookVerificationOptions = {},
): Promise<ReadonlyArray<WebhookExplanationStep>> {
	const definition = getWebhook(source)
	if (definition === undefined && source !== "webhook") {
		return [{ kind: "result", ok: false, reason: "unknown_source" }]
	}

	const schemes: ReadonlyArray<WebhookScheme> =
		definition === undefined
			? ["standard_webhooks"]
			: definition.jwt !== undefined
				? ["jwt"]
				: definition.sharedToken !== undefined
					? ["shared_token"]
					: [...new Set(definition.verify.map((spec) => spec.type))]
	const names = definition === undefined ? standardHeaders : verificationHeaders(definition)
	const keyFragments = (typeof secrets === "string" ? [secrets] : secrets)
		.filter((secret) => secret.length > 0)
		.map((secret) => secret.toLowerCase())
	const headers = [...new Set(names.map((name) => name.toLowerCase()))].flatMap((name) =>
		keyFragments.every((fragment) => !name.includes(fragment))
			? [{ name, present: request.headers.has(name) }]
			: [],
	)
	const verified = await verifyWebhook(source, request, secrets, options)
	return [
		{ kind: "scheme", schemes },
		{ kind: "inputs", bodyBytes: request.body.byteLength, headers },
		verified.ok
			? { kind: "result", ok: true, proof: verified.proof }
			: { kind: "result", ok: false, reason: verified.reason },
	]
}
