import { matchesJsonFields, renderChannelFields } from "./channel-admission.js"
import type { CatalogChannelSource } from "./channel-messages.js"
import type {
	ChannelResourceNotification,
	ChannelResourceRegistration,
	JsonObject,
} from "./definition.js"
import { channel_resource_notifications } from "./generated/channel-resource-notifications.js"
import { readJson } from "./json-response.js"
import { verifyToken } from "./webhook-token.js"
import { bodyValue, isRecord, nonempty, renderValue } from "./webhook-values.js"

export type { ChannelResourceNotification, ChannelResourceRegistration } from "./definition.js"

type Values = Readonly<Record<string, string>>
interface NotificationBinding {
	readonly inputs: Values
	readonly subscription: string
	readonly tenant: string
	readonly secret: string
}

/** The ID is a lookup locator until the host reads the exact request through its credential. */
interface ResourceRequest {
	readonly id: string
	readonly credential: string
	readonly request: Request
}

const definitions: Readonly<Record<string, ChannelResourceNotification | undefined>> =
	channel_resource_notifications

function ruleFor(source: CatalogChannelSource) {
	return typeof source === "string"
		? Object.hasOwn(definitions, source)
			? definitions[source]
			: undefined
		: source.reference.surfaces.channel?.resource_notification
}

function coordinate<T>(value: T, pattern?: string): value is T & string {
	return (
		typeof value === "string" &&
		value.length <= 256 &&
		/^[a-z0-9][a-z0-9:@._-]*$/iu.test(value) &&
		(pattern === undefined || new RegExp(pattern, "u").exec(value)?.[0] === value)
	)
}

function scopeFor(rule: ChannelResourceNotification, inputs: Values): Values | null {
	const entries = Object.entries(rule.inputs)
	if (
		entries.length !== Object.keys(inputs).length ||
		entries.some(
			([key, pattern]) => !Object.hasOwn(inputs, key) || !coordinate(inputs[key], pattern),
		)
	) {
		return null
	}
	return inputs
}

function render(template: string, values: Values, encode?: typeof encodeURIComponent) {
	return renderValue(template, (key) => {
		const value = Object.hasOwn(values, key) ? values[key] : undefined
		return value === undefined ? null : encode === undefined ? value : encode(value)
	})
}

function fixedUrl(base: string, path: string | null) {
	const origin = URL.parse(base)
	if (
		origin === null ||
		origin.protocol !== "https:" ||
		origin.href !== origin.origin + "/" ||
		path === null ||
		!path.startsWith("/") ||
		path.startsWith("//")
	) {
		return null
	}
	const request = URL.parse(path, origin)
	return request === null ||
		request.origin !== origin.origin ||
		request.search !== "" ||
		request.hash !== ""
		? null
		: request.href
}

function requestUrl(rule: ChannelResourceNotification, scope: Values, id: string) {
	return fixedUrl(rule.base_url, render(rule.request, { ...scope, id }, encodeURIComponent))
}

/** Rebuild the canonical read for a previously admitted resource ID after host recovery. */
export function channelResourceMessageRequest(
	source: CatalogChannelSource,
	inputs: Values,
	id: string,
): ResourceRequest | null {
	const rule = ruleFor(source)
	const scope = rule === undefined ? null : scopeFor(rule, inputs)
	if (rule === undefined || scope === null || !coordinate(id, rule.id_pattern)) {
		return null
	}
	return scopedMessageRequest(rule, scope, id)
}

function scopedMessageRequest(
	rule: ChannelResourceNotification,
	scope: Values,
	id: string,
): ResourceRequest | null {
	const url = requestUrl(rule, scope, id)
	return url === null
		? null
		: { id, credential: rule.credential, request: new Request(url, { redirect: "manual" }) }
}

function matchesRequest(rule: ChannelResourceNotification, lookup: ResourceRequest, scope: Values) {
	return (
		coordinate(lookup.id, rule.id_pattern) &&
		lookup.credential === rule.credential &&
		lookup.request.method === "GET" &&
		lookup.request.url === requestUrl(rule, scope, lookup.id)
	)
}

function notificationItems(raw: Uint8Array, path: string): ReadonlyArray<unknown> | null {
	if (raw.byteLength > 32 * 1024) {
		return null
	}
	try {
		const payload: unknown = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(raw))
		const items = bodyValue(payload, path)
		return Array.isArray(items) && items.length <= 32 ? items : null
	} catch {
		return null
	}
}

/** Authenticate each notification item separately and emit only credential-free, fixed-origin GETs. */
export async function channelResourceRequests(
	source: CatalogChannelSource,
	raw: Uint8Array,
	binding: NotificationBinding,
): Promise<ReadonlyArray<ResourceRequest> | null> {
	const rule = ruleFor(source)
	if (rule === undefined || !coordinate(binding.subscription) || !coordinate(binding.tenant)) {
		return null
	}
	const scope = scopeFor(rule, binding.inputs)
	if (scope === null) {
		return null
	}
	const { notification } = rule
	const items = notificationItems(raw, notification.items)
	if (items === null) {
		return null
	}
	const reads: Array<ResourceRequest> = []
	const seen = new Set<string>()
	for (const item of items) {
		const id = bodyValue(item, notification.id)
		if (
			!coordinate(id, rule.id_pattern) ||
			seen.has(id) ||
			bodyValue(item, notification.subscription) !== binding.subscription ||
			bodyValue(item, notification.tenant) !== binding.tenant ||
			!matchesJsonFields(item, notification.when, false) ||
			bodyValue(item, notification.resource) !== render(rule.resource_template, { ...scope, id })
		) {
			continue
		}
		const proof = await verifyToken(
			bodyValue(item, notification.token),
			binding.secret,
			notification.token_max_length,
		)
		if (typeof proof === "string") {
			continue
		}
		const request = scopedMessageRequest(rule, scope, id)
		if (request === null) {
			continue
		}
		seen.add(id)
		reads.push(request)
	}
	return reads
}

/** The host supplies the response from the exact governed read. Callback data never supplies content. */
export async function readChannelResourceMessage(
	source: CatalogChannelSource,
	response: Response,
	lookup: ResourceRequest,
	inputs: Values,
	{
		nowMs,
		maxAgeMs,
		ignoreSender,
	}: { readonly nowMs: number; readonly maxAgeMs: number; readonly ignoreSender?: string },
) {
	const rule = ruleFor(source)
	const scope = rule === undefined ? null : scopeFor(rule, inputs)
	if (
		rule === undefined ||
		scope === null ||
		response.status !== 200 ||
		response.redirected ||
		!matchesRequest(rule, lookup, scope) ||
		!Number.isSafeInteger(nowMs) ||
		!Number.isSafeInteger(maxAgeMs) ||
		maxAgeMs <= 0
	) {
		await response.body?.cancel().catch(() => undefined)
		return null
	}
	const body = await readJson(response, 32 * 1024)
	const fields = rule.response
	const sender = bodyValue(body, fields.sender)
	const content = nonempty(bodyValue(body, fields.text))
	const format = bodyValue(body, fields.content_format)
	const occurredAt = parseTimestamp(bodyValue(body, fields.occurred_at))
	if (
		!Object.entries(fields.inputs).every(([key, path]) => bodyValue(body, path) === scope[key]) ||
		!matchesJsonFields(body, fields.when, false) ||
		bodyValue(body, fields.id) !== lookup.id ||
		!coordinate(sender) ||
		sender === ignoreSender ||
		content === null ||
		(format !== "text" && format !== "html") ||
		!Number.isFinite(occurredAt) ||
		occurredAt > nowMs ||
		nowMs - occurredAt > maxAgeMs
	) {
		return null
	}
	return { id: lookup.id, sender, content, format, occurredAt }
}

/** Prepare the identity read used to pin the delegated reply author. */
export function channelResourceIdentityRequest(source: CatalogChannelSource) {
	const rule = ruleFor(source)
	if (rule?.reply === undefined) {
		return null
	}
	const url = fixedUrl(rule.base_url, rule.reply.identity.request)
	return url === null
		? null
		: { credential: rule.credential, request: new Request(url, { redirect: "manual" }) }
}

export async function readChannelResourceIdentity(
	source: CatalogChannelSource,
	response: Response,
) {
	const identity = ruleFor(source)?.reply?.identity
	if (identity === undefined || response.status !== 200 || response.redirected) {
		await response.body?.cancel().catch(() => undefined)
		return null
	}
	const id = bodyValue(await readJson(response, 16 * 1024), identity.id)
	return coordinate(id) ? id : null
}

/** Prepare a plain-text reply to the root that the host read and admitted. */
export function channelResourceReplyRequest(
	source: CatalogChannelSource,
	lookup: ResourceRequest,
	inputs: Values,
	text: string,
) {
	const rule = ruleFor(source)
	const scope = rule === undefined ? null : scopeFor(rule, inputs)
	if (
		rule?.reply === undefined ||
		scope === null ||
		!matchesRequest(rule, lookup, scope) ||
		text === "" ||
		text.length > 16_384 ||
		!/^\/[a-z][a-z0-9_-]*$/iu.test(rule.reply.suffix)
	) {
		return null
	}
	const body = renderChannelFields(rule.reply.body, (key) => (key === "text" ? text : null))
	return {
		credential: rule.credential,
		request: new Request(lookup.request.url + rule.reply.suffix, {
			method: "POST",
			headers: { "content-type": "application/json" },
			body: JSON.stringify(body),
			redirect: "manual",
		}),
	}
}

/** Confirm the reply belongs to the root and the pinned delegated identity. */
export async function readChannelResourceReply(
	source: CatalogChannelSource,
	response: Response,
	{
		parent,
		sender,
		tenant,
	}: { readonly parent: string; readonly sender: string; readonly tenant: string },
) {
	const reply = ruleFor(source)?.reply
	if (
		reply === undefined ||
		(response.status !== 200 && response.status !== 201) ||
		response.redirected
	) {
		await response.body?.cancel().catch(() => undefined)
		return null
	}
	const body = await readJson(response, 32 * 1024)
	const id = bodyValue(body, reply.id)
	return coordinate(id) &&
		id !== parent &&
		bodyValue(body, reply.parent) === parent &&
		bodyValue(body, reply.sender) === sender &&
		bodyValue(body, reply.tenant) === tenant
		? id
		: null
}

interface ResourceCallbacks {
	readonly callback: string
	readonly lifecycleCallback: string
	readonly nonce: string
}

export interface ChannelResourceSubscriptionInput extends ResourceCallbacks {
	readonly inputs: Values
	readonly token: string
	readonly sender: string
	readonly nowMs: number
	readonly expiresAt: string
}

function scopedCallbacks({ callback, lifecycleCallback, nonce }: ResourceCallbacks) {
	const delivery = URL.parse(callback)
	const lifecycle = URL.parse(lifecycleCallback)
	const valid = (url: URL | null, raw: string): url is URL =>
		url !== null &&
		url.protocol === "https:" &&
		url.origin + url.pathname === raw &&
		url.pathname.split("/").at(-1) === nonce
	if (
		!/^[a-z0-9_-]{32,128}$/iu.test(nonce) ||
		!valid(delivery, callback) ||
		!valid(lifecycle, lifecycleCallback) ||
		delivery.origin !== lifecycle.origin ||
		delivery.pathname === lifecycle.pathname
	) {
		return null
	}
	return [delivery, lifecycle] as const
}

function parseTimestamp(value: unknown): number {
	return typeof value === "string" &&
		/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{1,9})?(?:Z|[+-]\d{2}:\d{2})$/u.test(value)
		? Date.parse(value)
		: Number.NaN
}

function resourceSubscription(
	source: CatalogChannelSource,
	input: ChannelResourceSubscriptionInput,
) {
	const rule = ruleFor(source)
	if (
		rule?.registration === undefined ||
		scopedCallbacks(input) === null ||
		!coordinate(input.sender) ||
		input.token === input.nonce ||
		input.token.length < 16 ||
		input.token.length > rule.notification.token_max_length ||
		!/^[!-~]+$/u.test(input.token) ||
		!Number.isSafeInteger(input.nowMs)
	) {
		return null
	}
	const registration = rule.registration
	const scope = scopeFor(rule, input.inputs)
	const resource = scope === null ? null : render(registration.resource, scope)
	const collection = fixedUrl(rule.base_url, registration.collection)
	const expiry = parseTimestamp(input.expiresAt)
	const lifetime = expiry - input.nowMs
	if (
		collection === null ||
		resource === null ||
		!Number.isFinite(expiry) ||
		lifetime < registration.min_lifetime_seconds * 1000 ||
		lifetime > registration.max_lifetime_seconds * 1000
	) {
		return null
	}
	return { rule, registration, collection, resource, expiry }
}

function subscriptionRequest(url: string, method: "POST" | "PATCH", body: JsonObject) {
	return new Request(url, {
		method,
		redirect: "manual",
		headers: { "content-type": "application/json" },
		body: JSON.stringify(body),
	})
}

/** Compose the display fields from the same coordinates used by the interpreter. */
export function channelResourceSubscriptionSetup(source: CatalogChannelSource) {
	const rule = ruleFor(source)
	const setup = rule?.registration?.setup
	if (rule === undefined || setup === undefined) {
		return null
	}
	const fields = Object.entries(rule.inputs).flatMap(([id, pattern]) => {
		const label = Object.hasOwn(setup.input_labels, id) ? setup.input_labels[id] : undefined
		return label === undefined ? [] : [{ id, label, pattern }]
	})
	return { credential: rule.credential, tenantLabel: setup.tenant_label, fields }
}

/** A setup credential needs the fixed identity read and two bounded path prefixes. */
export function channelResourceSubscriptionDestinations(
	source: CatalogChannelSource,
	inputs: Values,
) {
	const rule = ruleFor(source)
	if (
		rule?.registration === undefined ||
		rule.reply === undefined ||
		!rule.request.endsWith("/{id}")
	) {
		return null
	}
	const scope = scopeFor(rule, inputs)
	if (scope === null) {
		return null
	}
	const identity = fixedUrl(rule.base_url, rule.reply.identity.request)
	const subscriptions = fixedUrl(rule.base_url, rule.registration.collection)
	const messages = fixedUrl(
		rule.base_url,
		render(rule.request.slice(0, -"/{id}".length), scope, encodeURIComponent),
	)
	return identity === null || subscriptions === null || messages === null
		? null
		: { exact: [identity], prefixes: [subscriptions, messages] }
}

/** The host selects a lifetime within the vendor's registration limits. */
export function channelResourceSubscriptionLifetime(source: CatalogChannelSource) {
	const registration = ruleFor(source)?.registration
	return registration === undefined
		? null
		: {
				minSeconds: registration.min_lifetime_seconds,
				maxSeconds: registration.max_lifetime_seconds,
			}
}

export function createChannelResourceSubscription(
	source: CatalogChannelSource,
	input: ChannelResourceSubscriptionInput,
) {
	const plan = resourceSubscription(source, input)
	if (plan === null) {
		return null
	}
	const fields = new Map([
		["resource", plan.resource],
		["callback", input.callback],
		["lifecycle_callback", input.lifecycleCallback],
		["expires_at", input.expiresAt],
		["secret", input.token],
	])
	const body = renderChannelFields(plan.registration.create, (key) => fields.get(key) ?? null)
	return {
		credential: plan.rule.credential,
		request: subscriptionRequest(plan.collection, "POST", body),
	}
}

/** A follow-up receipt must retain the already claimed ID and all immutable registration coordinates. */
export async function readChannelResourceSubscription(
	source: CatalogChannelSource,
	response: Response,
	input: ChannelResourceSubscriptionInput,
	expectedId?: string,
) {
	const plan = resourceSubscription(source, input)
	if (
		plan === null ||
		response.redirected ||
		response.status !== (expectedId === undefined ? 201 : 200)
	) {
		await response.body?.cancel().catch(() => undefined)
		return null
	}
	return readResourceSubscriptionReceipt(
		plan,
		await readJson(response, 32 * 1024),
		input,
		expectedId,
	)
}

async function readResourceSubscriptionReceipt(
	plan: NonNullable<ReturnType<typeof resourceSubscription>>,
	body: unknown,
	input: ChannelResourceSubscriptionInput,
	expectedId?: string,
) {
	const { receipt } = plan.registration
	const id = bodyValue(body, receipt.id)
	const expiresAt = bodyValue(body, receipt.expires_at)
	const expiry = parseTimestamp(expiresAt)
	if (
		!coordinate(id) ||
		(expectedId !== undefined && id !== expectedId) ||
		bodyValue(body, receipt.resource) !== plan.resource ||
		bodyValue(body, receipt.callback) !== input.callback ||
		bodyValue(body, receipt.lifecycle_callback) !== input.lifecycleCallback ||
		bodyValue(body, receipt.creator) !== input.sender ||
		!matchesJsonFields(body, receipt.when, false) ||
		typeof expiresAt !== "string" ||
		!Number.isFinite(expiry) ||
		expiry <= input.nowMs ||
		expiry > plan.expiry
	) {
		return null
	}
	const token = bodyValue(body, receipt.token)
	if (
		token !== undefined &&
		token !== null &&
		typeof (await verifyToken(token, input.token, plan.rule.notification.token_max_length)) ===
			"string"
	) {
		return null
	}
	return { id, expiresAt }
}

function subscriptionPageUrl(
	collection: string,
	allowed: ReadonlyArray<string>,
	cursor: unknown,
): string | null {
	if (typeof cursor !== "string" || cursor.length > 2048) {
		return null
	}
	const url = URL.parse(cursor)
	const scope = new URL(collection)
	if (
		url === null ||
		url.href !== cursor ||
		url.origin !== scope.origin ||
		url.pathname !== scope.pathname ||
		url.username !== "" ||
		url.password !== "" ||
		url.hash !== ""
	) {
		return null
	}
	const query = [...url.searchParams]
	return query.length === 1 &&
		query.every(([key, value]) => allowed.includes(key.toLowerCase()) && value !== "")
		? url.href
		: null
}

/** Reconcile an ambiguous create against the original governed subscription collection. */
export function channelResourceSubscriptionListRequest(
	source: CatalogChannelSource,
	input: ChannelResourceSubscriptionInput,
	next?: string,
) {
	const plan = resourceSubscription(source, input)
	const list = plan?.registration.list
	if (plan === null || list === undefined) {
		return null
	}
	const url =
		next === undefined
			? plan.collection
			: subscriptionPageUrl(plan.collection, list.cursor_query, next)
	return url === null
		? null
		: { credential: plan.rule.credential, request: new Request(url, { redirect: "manual" }) }
}

/** Returns only the scoped receipt and the validated continuation for this collection. */
export async function readChannelResourceSubscriptionPage(
	source: CatalogChannelSource,
	response: Response,
	input: ChannelResourceSubscriptionInput,
) {
	const plan = resourceSubscription(source, input)
	const list = plan?.registration.list
	if (plan === null || list === undefined || response.status !== 200 || response.redirected) {
		await response.body?.cancel().catch(() => undefined)
		return null
	}
	const body = await readJson(response, 128 * 1024)
	const rows = bodyValue(body, list.items)
	if (!isRecord(body) || !Array.isArray(rows) || rows.length > 256) {
		return null
	}
	const link = Object.hasOwn(body, list.next_link) ? body[list.next_link] : undefined
	const next =
		link === undefined ? null : subscriptionPageUrl(plan.collection, list.cursor_query, link)
	if (link !== undefined && next === null) {
		return null
	}
	let match: Awaited<ReturnType<typeof readResourceSubscriptionReceipt>> = null
	for (const row of rows) {
		const current = await readResourceSubscriptionReceipt(plan, row, input)
		if (current === null) {
			continue
		}
		if (match !== null) {
			return null
		}
		match = current
	}
	return { match, next }
}

export function maintainChannelResourceSubscription(
	source: CatalogChannelSource,
	subscription: string,
	input: ChannelResourceSubscriptionInput,
) {
	const plan = resourceSubscription(source, input)
	if (plan === null || !coordinate(subscription)) {
		return null
	}
	const url = plan.collection + "/" + encodeURIComponent(subscription)
	const body = renderChannelFields(plan.registration.renew, (key) =>
		key === "expires_at" ? input.expiresAt : null,
	)
	return {
		credential: plan.rule.credential,
		confirm: new Request(url, { redirect: "manual" }),
		renew: subscriptionRequest(url, "PATCH", body),
		remove: new Request(url, { method: "DELETE", redirect: "manual" }),
	}
}

/** Call only for a pending registration whose callback URLs contain the host's fresh nonce. */
export function channelResourceValidation(
	source: CatalogChannelSource,
	request: { readonly url: string; readonly method: string; readonly body: Uint8Array },
	pending: ResourceCallbacks,
) {
	const registration = ruleFor(source)?.registration
	const callbacks = scopedCallbacks(pending)
	const url = URL.parse(request.url)
	if (
		registration === undefined ||
		callbacks === null ||
		url === null ||
		request.method !== "POST" ||
		request.body.byteLength !== 0 ||
		!callbacks.some((callback) => request.url.startsWith(callback.href + "?")) ||
		url.hash !== ""
	) {
		return null
	}
	const values = [...url.searchParams]
	const value = values[0]?.[1]
	if (
		values.length !== 1 ||
		values[0]?.[0] !== registration.validation_query ||
		value === undefined ||
		value.length > 2048 ||
		!/^[ -~]+$/u.test(value) ||
		/[<>]/u.test(value)
	) {
		return null
	}
	return {
		status: 200,
		headers: {
			"content-type": "text/plain; charset=utf-8",
			"cache-control": "no-store",
			"x-content-type-options": "nosniff",
		},
		body: value,
	} as const
}

/** Translate authenticated lifecycle rows into actions. The host owns scheduling and side effects. */
export async function channelResourceLifecycle(
	source: CatalogChannelSource,
	raw: Uint8Array,
	binding: NotificationBinding,
) {
	const rule = ruleFor(source)
	const lifecycle = rule?.registration?.lifecycle
	if (
		rule === undefined ||
		lifecycle === undefined ||
		scopeFor(rule, binding.inputs) === null ||
		!coordinate(binding.subscription) ||
		!coordinate(binding.tenant)
	) {
		return []
	}
	const { notification } = rule
	const actions = new Set<ChannelResourceRegistration["lifecycle"]["actions"][string]>()
	for (const item of notificationItems(raw, notification.items) ?? []) {
		const event = bodyValue(item, lifecycle.event)
		if (
			typeof event !== "string" ||
			!Object.hasOwn(lifecycle.actions, event) ||
			bodyValue(item, notification.subscription) !== binding.subscription ||
			bodyValue(item, notification.tenant) !== binding.tenant
		) {
			continue
		}
		const action = lifecycle.actions[event]
		if (
			action === undefined ||
			actions.has(action) ||
			typeof (await verifyToken(
				bodyValue(item, notification.token),
				binding.secret,
				notification.token_max_length,
			)) === "string"
		) {
			continue
		}
		actions.add(action)
	}
	return [...actions]
}
