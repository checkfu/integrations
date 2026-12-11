import { isOwnKey } from "./own-key.js"
import { hasControlCharacter } from "./control-characters.js"
import type {
	JsonObject,
	JsonValue,
	McpEventEditorHint,
	McpEventProfileDefinition,
	McpSurface,
	ServiceDefinition,
} from "./definition.js"
import { connectors } from "./generated/connectors.js"
import { decodeStandardSigningSecret } from "./signatures.js"
import { validateDefinition } from "./validate.js"
import { isRecord } from "./webhook-values.js"
import { verifyStandardWebhook } from "./webhooks.js"
import type { WebhookRequest, WebhookSecrets } from "./webhooks.js"

type RequestId = string | number

const invalidReceipt = { ok: false, reason: "invalid_receipt" } as const
const subscriptionMismatch = { ok: false, reason: "subscription_mismatch" } as const
const unsupportedReplay = { ok: false, reason: "unsupported_replay" } as const
type RpcFailure =
	| typeof invalidReceipt
	| { readonly ok: false; readonly reason: "remote_error"; readonly code: number }

const nonemptyId = <T>(value: T): value is T & string =>
	typeof value === "string" &&
	value.length > 0 &&
	value.length <= 256 &&
	!hasControlCharacter(value) &&
	!value.includes(" ")

const requestId = <T>(value: T): value is T & RequestId =>
	nonemptyId(value) || (typeof value === "number" && Number.isSafeInteger(value))

const pageCursor = <T>(value: T): value is T & string =>
	typeof value === "string" &&
	value.length > 0 &&
	value.length <= 2048 &&
	!hasControlCharacter(value)

/** Receives one decoded JSON-RPC reply. The caller owns transport, bounds and credential custody. */
function readReply(
	message: unknown,
	expectedRequestId: RequestId,
):
	| RpcFailure
	| {
			readonly ok: true
			readonly result: Readonly<Record<string, unknown>>
	  } {
	if (
		!requestId(expectedRequestId) ||
		!isRecord(message) ||
		message.jsonrpc !== "2.0" ||
		message.id !== expectedRequestId
	) {
		return invalidReceipt
	}
	const hasResult = Object.hasOwn(message, "result")
	const hasError = Object.hasOwn(message, "error")
	if (hasResult === hasError) {
		return invalidReceipt
	}
	if (hasError) {
		const error = message.error
		return isRecord(error) &&
			typeof error.code === "number" &&
			Number.isSafeInteger(error.code) &&
			typeof error.message === "string"
			? { ok: false, reason: "remote_error", code: error.code }
			: invalidReceipt
	}
	const result = message.result
	if (
		!isRecord(result) ||
		(Object.hasOwn(result, "resultType") && result.resultType !== "complete") ||
		(Object.hasOwn(result, "_meta") && !isRecord(result._meta))
	) {
		return invalidReceipt
	}
	return { ok: true, result }
}

export function readMcpEventCapabilities(
	message: unknown,
	expectedRequestId: RequestId,
): RpcFailure | { readonly ok: true; readonly advertised: boolean } {
	const reply = readReply(message, expectedRequestId)
	if (!reply.ok) {
		return reply
	}
	const capabilities = reply.result.capabilities
	if (!isRecord(capabilities)) {
		return invalidReceipt
	}
	if (!Object.hasOwn(capabilities, "events")) {
		return { ok: true, advertised: false }
	}
	return isRecord(capabilities.events) ? { ok: true, advertised: true } : invalidReceipt
}

/** Lists names that explicitly declare webhook delivery. It does not validate subscription arguments. */
export function readMcpEventList(
	message: unknown,
	expectedRequestId: RequestId,
):
	| RpcFailure
	| {
			readonly ok: true
			readonly webhookEvents: ReadonlyArray<string>
			readonly nextCursor?: string
	  } {
	const reply = readReply(message, expectedRequestId)
	if (!reply.ok) {
		return reply
	}
	const { events, nextCursor } = reply.result
	if (!Array.isArray(events) || events.length > 256) {
		return invalidReceipt
	}
	if (nextCursor !== undefined && !pageCursor(nextCursor)) {
		return invalidReceipt
	}
	const seen = new Set<string>()
	const webhookEvents: Array<string> = []
	for (const entry of events) {
		if (
			!isRecord(entry) ||
			!nonemptyId(entry.name) ||
			seen.has(entry.name) ||
			!Array.isArray(entry.delivery) ||
			entry.delivery.length === 0 ||
			entry.delivery.length > 8 ||
			!entry.delivery.every(nonemptyId)
		) {
			return invalidReceipt
		}
		seen.add(entry.name)
		if (entry.delivery.includes("webhook")) {
			webhookEvents.push(entry.name)
		}
	}
	return { ok: true, webhookEvents, ...(nextCursor === undefined ? {} : { nextCursor }) }
}

function instantTime(value: unknown): number {
	if (
		typeof value !== "string" ||
		!/^\d{4}-\d\d-\d\dT(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d{1,9})?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)$/u.test(
			value,
		)
	) {
		return Number.NaN
	}
	const calendarDate = value.slice(0, 10)
	const calendarTime = Date.parse(calendarDate)
	if (
		!Number.isFinite(calendarTime) ||
		new Date(calendarTime).toISOString().slice(0, 10) !== calendarDate
	) {
		return Number.NaN
	}
	return Date.parse(value)
}

/** Reads the no-replay webhook profile. Supply the stored subscription ID when renewing. */
export function readMcpEventLease(
	message: unknown,
	expectedRequestId: RequestId,
	{ nowMs, expectedId }: { readonly nowMs: number; readonly expectedId?: string },
):
	| RpcFailure
	| typeof subscriptionMismatch
	| typeof unsupportedReplay
	| {
			readonly ok: true
			readonly id: string
			readonly refreshBefore: string
			readonly replay: "unsupported"
	  } {
	const reply = readReply(message, expectedRequestId)
	if (!reply.ok) {
		return reply
	}
	const { id, refreshBefore, cursor, truncated } = reply.result
	const until = instantTime(refreshBefore)
	if (
		!nonemptyId(id) ||
		!Number.isFinite(nowMs) ||
		!Number.isFinite(until) ||
		until <= nowMs ||
		(cursor !== null && typeof cursor !== "string") ||
		typeof truncated !== "boolean"
	) {
		return invalidReceipt
	}
	if (expectedId !== undefined && expectedId !== id) {
		return subscriptionMismatch
	}
	if (cursor !== null || truncated) {
		return unsupportedReplay
	}
	return { ok: true, id, refreshBefore: new Date(until).toISOString(), replay: "unsupported" }
}

export function readMcpEventRemoval(
	message: unknown,
	expectedRequestId: RequestId,
): RpcFailure | { readonly ok: true } {
	const reply = readReply(message, expectedRequestId)
	if (!reply.ok) {
		return reply
	}
	return Object.keys(reply.result).every((key) => key === "resultType" || key === "_meta")
		? { ok: true }
		: invalidReceipt
}

const invalidCallback = { ok: false, reason: "invalid_callback" } as const
const invalidSignature = { ok: false, reason: "signature" } as const

export type McpEventCallback =
	| typeof invalidCallback
	| typeof invalidSignature
	| typeof subscriptionMismatch
	| typeof unsupportedReplay
	| {
			readonly ok: true
			readonly kind: "challenge"
			readonly id: string
			readonly challenge: string
	  }
	| {
			readonly ok: true
			readonly kind: "event"
			readonly id: string
			readonly name: string
			readonly timestamp: string
			readonly data: Readonly<Record<string, unknown>>
	  }

/** The host selects the per-callback secrets from its binding before inspecting any request headers. */
export async function verifyMcpEventCallback(
	request: WebhookRequest & { readonly method: string },
	secrets: WebhookSecrets,
	{
		nowMs,
		expectedEvent,
		expectedSubscriptionId,
	}: {
		readonly nowMs: number
		readonly expectedEvent: string
		readonly expectedSubscriptionId?: string
	},
): Promise<McpEventCallback> {
	if (
		request.method !== "POST" ||
		request.body.byteLength > 256 * 1024 ||
		!Number.isFinite(nowMs)
	) {
		return invalidCallback
	}
	const checked = await verifyStandardWebhook(request, secrets, { nowMs })
	if (!checked.ok) {
		return invalidSignature
	}
	const { id, payload } = checked
	if (!nonemptyId(id) || !isRecord(payload)) {
		return invalidCallback
	}

	// The header is a consistency check. The signature binds the body to the stored key.
	if (
		expectedSubscriptionId !== undefined &&
		(!nonemptyId(expectedSubscriptionId) ||
			expectedSubscriptionId.includes(",") ||
			request.headers.get("x-mcp-subscription-id") !== expectedSubscriptionId)
	) {
		return subscriptionMismatch
	}

	if (Object.hasOwn(payload, "type")) {
		const { challenge } = payload
		return payload.type === "verification" &&
			Object.keys(payload).length === 2 &&
			typeof challenge === "string" &&
			challenge.length > 0 &&
			challenge.length <= 512 &&
			!hasControlCharacter(challenge)
			? { ok: true, kind: "challenge", id, challenge }
			: invalidCallback
	}

	if (expectedSubscriptionId === undefined) {
		return subscriptionMismatch
	}
	const { eventId, name, timestamp, data, cursor } = payload
	if (
		eventId !== id ||
		!nonemptyId(name) ||
		name !== expectedEvent ||
		typeof timestamp !== "string" ||
		!Number.isFinite(instantTime(timestamp)) ||
		!isRecord(data)
	) {
		return invalidCallback
	}
	if (cursor !== null) {
		return typeof cursor === "string" ? unsupportedReplay : invalidCallback
	}
	return { ok: true, kind: "event", id, name, timestamp, data }
}

interface McpEventSubscriptionTarget {
	readonly name: string
	readonly args: JsonObject
	readonly callbackUrl: string
}

function requestOf<Method extends string, Params extends JsonObject>(
	id: RequestId,
	method: Method,
	params: Params,
) {
	if (!requestId(id)) {
		throw new Error("Invalid MCP Events request ID.")
	}
	return { jsonrpc: "2.0", id, method, params } as const
}

export const mcpEventDiscoveryRequest = (id: RequestId) => requestOf(id, "server/discover", {})

export function mcpEventListRequest(id: RequestId, cursor?: string) {
	if (cursor !== undefined && !pageCursor(cursor)) {
		throw new Error("Invalid MCP Events page cursor.")
	}
	return requestOf(id, "events/list", cursor === undefined ? {} : { cursor })
}

const maxArgumentBytes = 32 * 1024
const maxArgumentDepth = 16
const maxArgumentNodes = 1024
const encoder = new TextEncoder()

export interface McpEventProfile {
	readonly delivery: "webhook"
	readonly capabilityAdvertisement: true
	readonly signing: "standard_webhooks"
	readonly challenge: "signed_body"
	readonly subscriptionHeader: "x-mcp-subscription-id"
	readonly replay: "unsupported"
	readonly lease: {
		readonly renewable: boolean
		readonly defaultTtlSeconds?: number
		readonly maxTtlSeconds?: number
	}
	readonly reconciliation: {
		readonly matchingTupleResubscribe: boolean
		readonly source?: string
	}
	readonly arguments: {
		readonly maxBytes: number
		readonly maxDepth: number
		readonly maxNodes: number
		readonly editorHints: ReadonlyArray<McpEventEditorHint>
	}
}

export type McpEventProfileSource = string | ServiceDefinition

function compileMcpEventProfile(raw: McpEventProfileDefinition): McpEventProfile {
	return {
		delivery: raw.delivery,
		capabilityAdvertisement: raw.capability_advertisement,
		signing: raw.signing,
		challenge: raw.challenge,
		subscriptionHeader: raw.subscription_header ?? "x-mcp-subscription-id",
		replay: raw.replay,
		lease: {
			renewable: raw.lease.renewable,
			...(raw.lease.default_ttl_seconds === undefined
				? {}
				: { defaultTtlSeconds: raw.lease.default_ttl_seconds }),
			...(raw.lease.max_ttl_seconds === undefined
				? {}
				: { maxTtlSeconds: raw.lease.max_ttl_seconds }),
		},
		reconciliation: {
			matchingTupleResubscribe: raw.reconciliation.matching_tuple_resubscribe,
			...(raw.reconciliation.source === undefined ? {} : { source: raw.reconciliation.source }),
		},
		arguments: {
			maxBytes: Math.min(raw.arguments?.max_bytes ?? maxArgumentBytes, maxArgumentBytes),
			maxDepth: Math.min(raw.arguments?.max_depth ?? maxArgumentDepth, maxArgumentDepth),
			maxNodes: Math.min(raw.arguments?.max_nodes ?? maxArgumentNodes, maxArgumentNodes),
			editorHints: raw.arguments?.editor_hints ?? [],
		},
	}
}

/** Compiles the validated MCP Events webhook profile from a catalog ID or custom ServiceDefinition. */
export function mcpEventProfile(source: McpEventProfileSource): McpEventProfile | null {
	if (typeof source === "string") {
		const mcp: McpSurface | undefined = isOwnKey(connectors, source)
			? connectors[source].mcp
			: undefined
		const raw = mcp?.events
		return raw === undefined ? null : compileMcpEventProfile(raw)
	}
	validateDefinition(source)
	const raw = source.reference.surfaces.mcp?.events
	return raw === undefined ? null : compileMcpEventProfile(raw)
}

/** Ambiguous subscribe recovery requires explicit trusted protocol evidence in the validated profile. */
export function canReconcileMcpEventSubscribe(
	source: McpEventProfileSource | McpEventProfile | null,
): boolean {
	if (source === null) {
		return false
	}
	const profile =
		typeof source === "object" && "capabilityAdvertisement" in source
			? source
			: mcpEventProfile(source)
	return (
		profile !== null &&
		profile.reconciliation.matchingTupleResubscribe === true &&
		typeof profile.reconciliation.source === "string"
	)
}

const invalidArguments = () => new Error("Expected bounded JSON subscription arguments.")

function subscriptionArguments(
	args: JsonObject,
	bounds: {
		readonly maxBytes?: number
		readonly maxDepth?: number
		readonly maxNodes?: number
	} = {},
): JsonObject {
	const byteLimit = Math.min(bounds.maxBytes ?? maxArgumentBytes, maxArgumentBytes)
	const depthLimit = Math.min(bounds.maxDepth ?? maxArgumentDepth, maxArgumentDepth)
	let remainingNodes = Math.min(bounds.maxNodes ?? maxArgumentNodes, maxArgumentNodes)
	let remainingText = byteLimit

	function spendText(value: string) {
		remainingText -= value.length
		if (remainingText < 0) {
			throw invalidArguments()
		}
		return value
	}

	function copy(value: unknown, depth: number): JsonValue {
		if (--remainingNodes < 0 || depth > depthLimit) {
			throw invalidArguments()
		}
		if (value === null || typeof value === "boolean") {
			return value
		}
		if (typeof value === "number" && Number.isFinite(value)) {
			return value
		}
		if (typeof value === "string") {
			return spendText(value)
		}
		if (Array.isArray(value)) {
			if (value.length > remainingNodes) {
				throw invalidArguments()
			}
			return Array.from(value, (element) => copy(element, depth + 1))
		}
		if (!isRecord(value)) {
			throw invalidArguments()
		}
		const prototype: unknown = Object.getPrototypeOf(value)
		if (prototype !== null && prototype !== Object.prototype) {
			throw invalidArguments()
		}
		return Object.fromEntries(
			Object.entries(value).map(([key, inner]) => [spendText(key), copy(inner, depth + 1)]),
		)
	}

	if (!isRecord(args)) {
		throw invalidArguments()
	}
	const copied = copy(args, 0)
	if (!isRecord(copied) || encoder.encode(JSON.stringify(copied)).byteLength > byteLimit) {
		throw invalidArguments()
	}
	return copied
}

/** Validates subscription arguments against the compiled profile's bounds and optional bounded editor hints. */
export function validateMcpEventArguments(
	source: McpEventProfileSource | McpEventProfile,
	eventName: string,
	args: JsonObject,
): JsonObject {
	if (!nonemptyId(eventName)) {
		throw new Error("Invalid MCP Events subscription name.")
	}
	const profile =
		typeof source === "object" && "capabilityAdvertisement" in source
			? source
			: mcpEventProfile(source)
	if (profile === null) {
		throw new Error("This service does not declare a validated MCP Events profile.")
	}
	const copied = subscriptionArguments(args, profile.arguments)
	const hint = profile.arguments.editorHints.find((entry) => entry.name === eventName)
	if (hint?.arguments !== undefined) {
		for (const [key, field] of Object.entries(hint.arguments)) {
			const present = Object.hasOwn(copied, key)
			if (!present) {
				if (field.required === true) {
					throw new Error(`Missing required MCP Events argument: ${key}`)
				}
				continue
			}
			const value = copied[key]
			const matchesType =
				field.type === "string"
					? typeof value === "string"
					: field.type === "boolean"
						? typeof value === "boolean"
						: field.type === "integer"
							? typeof value === "number" && Number.isSafeInteger(value)
							: typeof value === "number" && Number.isFinite(value)
			if (!matchesType) {
				throw new Error(`Invalid MCP Events argument type: ${key}`)
			}
			if (field.enum !== undefined && !field.enum.some((option) => option === value)) {
				throw new Error(`Invalid MCP Events argument value: ${key}`)
			}
		}
	}
	return copied
}

/** Syntax only. The callback owner must authorize this URL and the transport must verify DNS and IP restrictions. */
function callbackAddress(value: string): string {
	if (typeof value !== "string" || value.length > 2048 || /[#\\\s]/u.test(value)) {
		throw new Error("Expected a public HTTPS MCP Events callback URL.")
	}
	const authority = /^https:\/\/([^/?]+)/iu.exec(value)?.[1]
	const url = URL.parse(value)
	if (
		authority === undefined ||
		authority.includes(":") ||
		url === null ||
		url.protocol !== "https:" ||
		url.username !== "" ||
		url.password !== "" ||
		!url.hostname.includes(".") ||
		/^(?:\d+\.){3}\d+$/u.test(url.hostname) ||
		/(?:^|\.)localhost\.?$/u.test(url.hostname)
	) {
		throw new Error("Expected a public HTTPS MCP Events callback URL.")
	}
	return url.href
}

function targetOf({ name, args, callbackUrl }: McpEventSubscriptionTarget) {
	if (!nonemptyId(name)) {
		throw new Error("Invalid MCP Events subscription name.")
	}
	return {
		name,
		arguments: subscriptionArguments(args),
		delivery: { mode: "webhook" as const, url: callbackAddress(callbackUrl) },
	}
}

/** Builds the same webhook tuple for first subscription and refresh. The caller owns credentials and transport. */
export function mcpEventSubscribeRequest(
	id: RequestId,
	input: McpEventSubscriptionTarget & { readonly secret: string; readonly ttlMs?: number },
) {
	const { secret, ttlMs } = input
	if (
		typeof secret !== "string" ||
		secret.length > 96 ||
		!secret.startsWith("whsec_") ||
		decodeStandardSigningSecret(secret) === null
	) {
		throw new Error("Invalid MCP Events signing secret.")
	}
	if (ttlMs !== undefined && (!Number.isSafeInteger(ttlMs) || ttlMs <= 0)) {
		throw new Error("Invalid MCP Events lifetime.")
	}
	const target = targetOf(input)
	return requestOf(id, "events/subscribe", {
		...target,
		delivery: { ...target.delivery, secret },
		cursor: null,
		...(ttlMs === undefined ? {} : { ttlMs }),
	})
}

export const mcpEventUnsubscribeRequest = (id: RequestId, input: McpEventSubscriptionTarget) =>
	requestOf(id, "events/unsubscribe", targetOf(input))
