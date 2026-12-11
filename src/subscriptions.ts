import { isJsonArray, isObject } from "./json.js"
import { isOwnKey } from "./own-key.js"
import { checkRequest } from "./api.js"
import { readJson } from "./json-response.js"
import { requestBody } from "./request-body.js"
import type {
	CredentialSend,
	JsonObject,
	JsonValue,
	ServiceDefinition,
	SettingField,
	WebhookSubscription,
} from "./definition.js"
import { subscriptions as subscriptionDefinitions } from "./generated/subscriptions.js"
import { configuredSubscription } from "./subscription-plan.js"
import {
	isSubscriptionLookup,
	subscriptionLookupPattern,
	subscriptionRequestPattern,
	subscriptionResponseFieldPattern,
} from "./subscription-template.js"
import { checkedSetting, headersForSettings, integrationUrl } from "./templates.js"
import type { Values } from "./templates.js"
import { verifySharedToken } from "./webhook-token.js"
import { isRecord, parsePayload } from "./webhook-values.js"

export interface SubscriptionDefinition {
	readonly base: string
	readonly settings?: ReadonlyArray<SettingField>
	readonly types?: ReadonlyArray<{ readonly type: string; readonly subscribe_as?: string }>
	readonly subscribe: WebhookSubscription
	readonly provisioningAcknowledgement?: true
	readonly send?: CredentialSend
	readonly headers?: Readonly<Record<string, string>>
}

export interface SubscriptionInput {
	readonly url: string
	readonly inputs?: Values
	readonly settings?: Values
	readonly events: ReadonlyArray<string>
	readonly secret?: string
	readonly nowMs?: number
}

export interface SubscriptionReceipt {
	readonly id: string | null
	readonly secret: string | null
	readonly expiresAt: string | null
}

export interface SubscriptionBinding {
	readonly id: string | null
	readonly inputs?: Values
	readonly settings?: Values
	readonly nowMs?: number
}

export interface SubscriptionSetup {
	readonly credential: string
	readonly send: CredentialSend | null
	readonly secret: PreparedSubscription["secret"]
	readonly generatedSecretMaxLength?: number
	readonly inputs: NonNullable<WebhookSubscription["inputs"]>
	readonly accountInput?: string
	readonly requiresAccountCheck?: true
	readonly endpointInput?: string
	readonly settings: ReadonlyArray<SettingField>
	readonly events: ReadonlyArray<string>
	readonly expires: boolean
	readonly canRenew: boolean
	readonly canRemove: boolean
	readonly canActivate?: true
	readonly requiresProvisioningAcknowledgement?: true
	readonly requiresActivationConfirmation?: true
	readonly requiresActivationGet?: true
	readonly requiresDeactivation?: true
}

export interface PreparedSubscription {
	readonly request: Request
	readonly credential: string
	readonly secret: "returned" | "retrieved" | "supplied" | "held"
}

type SubscriptionSource = string | ServiceDefinition
type TemplateValues = Readonly<Record<string, JsonValue>>
const placeholder = /\{([A-Za-z][A-Za-z0-9_]*)\}/gu
const maxResponse = 64 * 1024

function definitionOf(source: SubscriptionSource): SubscriptionDefinition | null {
	if (typeof source === "string") {
		return isOwnKey(subscriptionDefinitions, source) ? subscriptionDefinitions[source] : null
	}
	return configuredSubscription(source)
}

function get(source: SubscriptionSource): SubscriptionDefinition {
	const definition = definitionOf(source)
	if (definition === null) {
		throw new Error("Unknown webhook subscription source.")
	}
	return definition
}

function secretMode(subscribe: WebhookSubscription): PreparedSubscription["secret"] {
	if (subscribe.secret.retrieve !== undefined) {
		return "retrieved"
	}
	if (subscribe.secret.held === true) {
		return "held"
	}
	if (subscribe.secret.from_response !== undefined) {
		return "returned"
	}
	return subscribe.secret.generate === true || typeof subscribe.secret.generate === "object"
		? "supplied"
		: "held"
}

interface SubscriptionSetupOptions {
	readonly confirmActivation?: true
	readonly deactivateBeforeRemoval?: true
	readonly verifyActivationGet?: true
	readonly retrieveSecret?: true
	readonly acknowledgeProvisioning?: true
}

export function subscriptionSetup(
	source: SubscriptionSource,
	{
		retrieveSecret,
		confirmActivation,
		deactivateBeforeRemoval,
		verifyActivationGet,
		acknowledgeProvisioning,
	}: SubscriptionSetupOptions = {},
): SubscriptionSetup | null {
	const definition = definitionOf(source)
	if (definition === null || definition.subscribe.request === undefined) {
		return null
	}
	const { subscribe, settings, types, send } = definition
	const secret = secretMode(subscribe)
	if (secret === "retrieved" && retrieveSecret !== true) {
		return null
	}
	if (subscribe.activate?.confirm !== undefined && confirmActivation !== true) {
		return null
	}
	if (subscribe.activate?.get_challenge !== undefined && verifyActivationGet !== true) {
		return null
	}
	if (subscribe.deactivate !== undefined && deactivateBeforeRemoval !== true) {
		return null
	}
	if (definition.provisioningAcknowledgement === true && acknowledgeProvisioning !== true) {
		return null
	}
	const generate = subscribe.secret.generate
	return {
		credential: subscribe.credential,
		send: send ?? null,
		secret,
		...(secret === "supplied" && typeof generate === "object"
			? { generatedSecretMaxLength: generate.max_length }
			: {}),
		inputs: subscribe.inputs ?? [],
		...(subscribe.account_input === undefined ? {} : { accountInput: subscribe.account_input }),
		...(subscribe.account_check === true ? { requiresAccountCheck: true } : {}),
		...(subscribe.endpoint_input === undefined ? {} : { endpointInput: subscribe.endpoint_input }),
		settings: settings ?? [],
		events: subscribe.event_types ?? types?.map(({ type }) => type) ?? [],
		expires: subscribe.expires_at !== undefined || subscribe.lasts_seconds !== undefined,
		canRenew: subscribe.renew !== undefined,
		canRemove: subscribe.unsubscribe !== undefined,
		...(subscribe.activate === undefined ? {} : { canActivate: true }),
		...(definition.provisioningAcknowledgement
			? { requiresProvisioningAcknowledgement: true }
			: {}),
		...(subscribe.activate?.confirm === undefined ? {} : { requiresActivationConfirmation: true }),
		...(subscribe.activate?.get_challenge === undefined ? {} : { requiresActivationGet: true }),
		...(subscribe.deactivate === undefined ? {} : { requiresDeactivation: true }),
	}
}

export function subscriptionEvent(
	source: SubscriptionSource,
	event: string,
	options?: SubscriptionSetupOptions,
): string | null {
	const setup = subscriptionSetup(source, options)
	if (setup === null) {
		return null
	}
	let candidate = event
	for (;;) {
		if (setup.events.includes(candidate)) {
			return candidate
		}
		const separator = candidate.lastIndexOf(".")
		if (separator === -1) {
			return null
		}
		candidate = candidate.slice(0, separator)
	}
}

function callback(
	raw: string,
	invalid = "Webhook callback must be an HTTPS URL without embedded credentials.",
): string {
	const url = URL.parse(raw)
	if (
		url === null ||
		url.protocol !== "https:" ||
		url.username !== "" ||
		url.password !== "" ||
		raw.includes("#")
	) {
		throw new Error(invalid)
	}
	return url.href
}

function valuesOf(fields: WebhookSubscription["inputs"], args: Values | undefined): TemplateValues {
	return Object.fromEntries(
		(fields ?? []).map(({ id, pattern, body_type }) => {
			const value = args?.[id]
			if (
				typeof value !== "string" ||
				value.trim() === "" ||
				value !== value.trim() ||
				(body_type === "integer" &&
					(!/^(?:0|-?[1-9]\d*)$/u.test(value) || !Number.isSafeInteger(Number(value)))) ||
				(pattern !== undefined && !new RegExp(pattern, "u").test(value))
			) {
				throw new Error(`Invalid subscription input: ${id}`)
			}
			return [id, value]
		}),
	)
}

function bodyFrom(
	value: JsonValue,
	values: TemplateValues,
	integers: ReadonlySet<string>,
): JsonValue {
	if (typeof value === "string") {
		const exact = /^\{([A-Za-z][A-Za-z0-9_]*)\}$/u.exec(value)?.[1]
		if (exact !== undefined && Object.hasOwn(values, exact)) {
			const exactValue = values[exact] ?? null
			return integers.has(exact) ? Number(exactValue) : exactValue
		}
		return value.replaceAll(placeholder, (_, name: string) => {
			const part = Object.hasOwn(values, name) ? values[name] : undefined
			if (typeof part !== "string") {
				throw new Error(`Invalid subscription input: ${name}`)
			}
			return part
		})
	}
	if (isJsonArray(value)) {
		return value.map((field) => bodyFrom(field, values, integers))
	}
	if (value !== null && typeof value === "object") {
		return Object.fromEntries(
			Object.entries(value).map(([key, field]) => [key, bodyFrom(field, values, integers)]),
		)
	}
	return value
}

function requestOf(
	definition: SubscriptionDefinition,
	template: string,
	values: TemplateValues,
	settings: Values | undefined,
	body: JsonObject | undefined,
	{
		encoding,
		lookup,
		mediaType,
	}: {
		readonly encoding?: WebhookSubscription["body_encoding"]
		readonly lookup?: true
		readonly mediaType?: NonNullable<WebhookSubscription["activate"]>["request_media_type"]
	} = {},
): Request {
	const rule = (lookup === true ? subscriptionLookupPattern : subscriptionRequestPattern).exec(
		template,
	)
	if (rule === null) {
		throw new Error("Invalid subscription request.")
	}
	const [, method, templatePath] = rule
	if (templatePath === undefined || templatePath.startsWith("//") || templatePath.includes("#")) {
		throw new Error("Invalid subscription request path.")
	}
	const path = templatePath.replaceAll(
		/\{(?:(settings)\.)?([A-Za-z][A-Za-z0-9_]*)\}/gu,
		(_, namespace: string | undefined, name: string) => {
			let value = Object.hasOwn(values, name) ? values[name] : undefined
			if (namespace !== undefined) {
				const field = definition.settings?.find(({ id, secret }) => id === name && secret !== true)
				if (field === undefined) {
					throw new Error(`Unknown setting in subscription request: ${name}`)
				}
				const input =
					settings !== undefined && Object.hasOwn(settings, name) ? settings[name] : field.default
				value = checkedSetting(field, input, 253)
			}
			if (
				typeof value !== "string" ||
				value === "" ||
				value.trim() !== value ||
				value === "." ||
				value === ".." ||
				/[\\/%?#]/u.test(value) ||
				Array.from(value).some((character) => character <= " ")
			) {
				throw new Error(`Invalid subscription input: ${name}`)
			}
			return encodeURIComponent(value)
		},
	)
	if (/[{}]/u.test(path) || /(?:^|\/)\.{1,2}(?:\/|\?|$)/u.test(path)) {
		throw new Error("Invalid subscription request path.")
	}
	const base = integrationUrl(definition.base, definition.settings, settings)
	const url = new URL(base.href.replace(/\/$/u, "") + path)
	const headers = new Headers({ accept: "application/json" })
	if (body !== undefined) {
		headers.set("content-type", "application/json")
	}
	headersForSettings(definition.headers, definition.settings, settings, headers)
	if (body !== undefined && mediaType !== undefined) {
		headers.set("content-type", mediaType)
	}
	if (body !== undefined && encoding === "form") {
		headers.set("content-type", "application/x-www-form-urlencoded")
	}
	const integers = new Set(
		definition.subscribe.inputs
			?.filter((field) => field.body_type === "integer")
			.map((field) => field.id),
	)
	return new Request(url, {
		...(method === undefined ? {} : { method }),
		redirect: "manual",
		headers,
		...(body === undefined
			? {}
			: { body: requestBody(bodyFrom(body, values, integers), encoding === "form", headers) }),
	})
}

function expiration(lastSeconds: number | undefined, nowMs: number | undefined): string | null {
	if (lastSeconds === undefined) {
		return null
	}
	const instant = new Date((nowMs ?? Date.now()) + lastSeconds * 1000)
	return Number.isFinite(instant.getTime()) ? instant.toISOString() : null
}

function withEventFlag(body: JsonObject, path: ReadonlyArray<string>): JsonObject {
	const [field, ...rest] = path
	if (
		field === undefined ||
		!/^[A-Za-z][A-Za-z0-9_]{0,63}$/u.test(field) ||
		field === "constructor" ||
		field === "prototype"
	) {
		throw new Error("Invalid subscription event flag.")
	}
	const current = Object.hasOwn(body, field) ? body[field] : undefined
	if (rest.length === 0) {
		if (current !== undefined && typeof current !== "boolean") {
			throw new Error("Invalid subscription event flag.")
		}
		return { ...body, [field]: true }
	}
	if (current === undefined) {
		return { ...body, [field]: withEventFlag({}, rest) }
	}
	if (current === null || typeof current !== "object" || isJsonArray(current)) {
		throw new Error("Invalid subscription event flag.")
	}
	return { ...body, [field]: withEventFlag(current, rest) }
}

export function subscriptionAccountRequest(
	source: SubscriptionSource,
	options: Pick<SubscriptionInput, "inputs" | "settings">,
): { readonly request: Request; readonly expectedAccount: string } | null {
	const { subscribe } = get(source)
	if (subscribe.account_check !== true) {
		return null
	}
	const selected = valuesOf(subscribe.inputs, options.inputs)[subscribe.account_input ?? ""]
	if (typeof selected !== "string") {
		throw new Error("Select a subscription account to verify.")
	}
	return {
		request: checkRequest(source, subscribe.credential, options.settings),
		expectedAccount: selected,
	}
}

function subscriptionTypes(
	{ subscribe, types }: ReturnType<typeof get>,
	selection: ReadonlyArray<string>,
): Array<string> {
	if (subscribe.require_events === true && selection.length === 0) {
		throw new Error("Select at least one subscription event.")
	}
	return [...new Set(selection)].map((event) => {
		const found = types?.find((option) => option.type === event)
		if (event === "" || (types !== undefined && found === undefined)) {
			throw new Error("Unknown subscription event.")
		}
		if (subscribe.types_as === "flags" && found?.subscribe_as === undefined) {
			throw new Error("Invalid subscription event flag.")
		}
		return found?.subscribe_as ?? event
	})
}

export function subscribeRequest(
	source: SubscriptionSource,
	options: SubscriptionInput,
	verifiedAccount?: string,
): PreparedSubscription {
	const definition = get(source)
	const { subscribe } = definition
	if (subscribe.request === undefined) {
		throw new Error("This source requires manual subscription setup.")
	}
	const events = subscriptionTypes(definition, options.events)
	const body =
		subscribe.types_as === "flags"
			? events.reduce((result, event) => {
					const path = event.split(".")
					if (path.length > 4) {
						throw new Error("Invalid subscription event flag.")
					}
					return withEventFlag(result, path)
				}, subscribe.body ?? {})
			: subscribe.body
	const secret = secretMode(subscribe)
	if (secret === "supplied" && !options.secret) {
		throw new Error("Supply a webhook signing secret.")
	}
	const generate = subscribe.secret.generate
	if (
		options.secret !== undefined &&
		((secret === "supplied" &&
			typeof generate === "object" &&
			options.secret.length > generate.max_length) ||
			(subscribe.secret.pattern !== undefined &&
				!new RegExp(subscribe.secret.pattern, "u").test(options.secret)))
	) {
		throw new Error("Invalid webhook signing secret.")
	}
	const until = expiration(subscribe.lasts_seconds, options.nowMs)
	const inputs = valuesOf(subscribe.inputs, options.inputs)
	if (
		subscribe.account_check === true &&
		(verifiedAccount === undefined || inputs[subscribe.account_input ?? ""] !== verifiedAccount)
	) {
		throw new Error(
			"Verify the selected account with the subscription credential before creating the subscription.",
		)
	}
	const encoding = subscribe.types_as
	let eventValues: JsonValue = events
	if (encoding === "comma") {
		eventValues = events.join(",")
	} else if (encoding === "single") {
		const [event] = events
		if (events.length !== 1 || event === undefined) {
			throw new Error("Select exactly one subscription event.")
		}
		eventValues = event
	} else if (typeof encoding === "object") {
		eventValues = events.map((event) => ({ [encoding.item_field]: event }))
	}
	const values = {
		...inputs,
		events_url: callback(options.url),
		types: eventValues,
		...(options.secret === undefined || secret === "held" || secret === "retrieved"
			? {}
			: { secret: options.secret }),
		...(until === null ? {} : { expires_at: until }),
	}
	return {
		request: requestOf(definition, subscribe.request, values, options.settings, body, {
			encoding: subscribe.body_encoding,
		}),
		credential: subscribe.credential,
		secret,
	}
}

function responseValue(payload: unknown, template: string | undefined) {
	const path =
		template === undefined ? undefined : subscriptionResponseFieldPattern.exec(template)?.[1]
	if (path === undefined) {
		return null
	}
	let value = payload
	for (const field of path.split(".")) {
		if (!isObject(value) || !Object.hasOwn(value, field)) {
			return null
		}
		value = value[field]
	}
	return value
}

const responseText = (value: unknown) =>
	typeof value === "string" && value.length > 0 ? value : null
const responseId = (value: unknown) =>
	typeof value === "number" && Number.isSafeInteger(value) && value >= 0
		? String(value)
		: responseText(value)

function responseEventList(
	value: unknown,
	format: WebhookSubscription["response_events_format"],
): ReadonlyArray<unknown> | null {
	if (typeof format === "object") {
		return Array.isArray(value)
			? value.map((item) => responseValue(item, `{${format.item_field}}`))
			: null
	}
	if (format === "flags") {
		if (!isRecord(value)) {
			return null
		}
		const flags = Object.entries(value)
		if (flags.some(([, enabled]) => typeof enabled !== "boolean")) {
			return null
		}
		return flags.filter(([, enabled]) => enabled).map(([name]) => name)
	}
	if (format === "single") {
		return typeof value === "string" && value !== "" ? [value] : null
	}
	if (format !== "comma") {
		return Array.isArray(value) ? value : null
	}
	if (typeof value !== "string") {
		return null
	}
	return value === "" ? [] : value.split(",").map((event) => event.trim())
}

export async function readSubscription(
	source: SubscriptionSource,
	response: Response,
	{
		nowMs,
		phase = "create",
		verifiedAccount,
		expectedSubscriptionId,
		expectedCallbackUrl,
		expectedEvents,
		expectedInputs,
	}: {
		readonly nowMs?: number
		readonly phase?: "create" | "renew"
		readonly verifiedAccount?: string
		readonly expectedSubscriptionId?: string
		readonly expectedCallbackUrl?: string
		readonly expectedEvents?: ReadonlyArray<string>
		readonly expectedInputs?: Values
	} = {},
): Promise<SubscriptionReceipt> {
	const definition = get(source)
	const { subscribe } = definition
	if (!response.ok || response.redirected) {
		await response.body?.cancel().catch(() => undefined)
		throw new Error("Invalid subscription response.")
	}
	const body = await readJson(response, maxResponse)
	if (body === null || typeof body !== "object" || !matchesReceipt(body, subscribe.expect)) {
		throw new Error("Invalid subscription response.")
	}
	const creating = phase === "create"
	if (creating && !matchesReceipt(body, subscribe.activate?.create_expect)) {
		throw new Error("Invalid subscription response.")
	}
	if (creating && subscribe.response_account !== undefined) {
		const expected =
			subscribe.account_check === true
				? verifiedAccount
				: valuesOf(subscribe.inputs, expectedInputs)[subscribe.account_input ?? ""]
		if (
			typeof expected !== "string" ||
			responseValue(body, `{${subscribe.response_account}}`) !== expected
		) {
			throw new Error("Subscription response did not confirm the verified account.")
		}
	}
	if (creating && subscribe.response_callback_url !== undefined) {
		const reportedUrl = responseValue(body, `{${subscribe.response_callback_url}}`)
		if (
			typeof reportedUrl !== "string" ||
			typeof expectedCallbackUrl !== "string" ||
			callback(reportedUrl, "Invalid subscription response.") !==
				callback(expectedCallbackUrl, "Invalid subscription response.")
		) {
			throw new Error("Invalid subscription response.")
		}
	}
	if (creating && subscribe.response_events !== undefined) {
		const field = responseValue(body, `{${subscribe.response_events}}`)
		const format = subscribe.response_events_format
		const reportedEvents = responseEventList(field, format)
		if (!Array.isArray(expectedEvents) || reportedEvents === null) {
			throw new Error("Invalid subscription response.")
		}
		const selection = subscriptionTypes(definition, expectedEvents)
		const requested = new Set(
			format === "flags"
				? selection.map((name) => name.slice(name.lastIndexOf(".") + 1))
				: selection,
		)
		if (
			reportedEvents.length !== requested.size ||
			new Set(reportedEvents).size !== requested.size ||
			reportedEvents.some((event) => typeof event !== "string" || !requested.has(event))
		) {
			throw new Error("Invalid subscription response.")
		}
	}
	const renewalId = subscribe.renew?.response_id
	if (
		!creating &&
		renewalId !== undefined &&
		(typeof expectedSubscriptionId !== "string" ||
			responseId(responseValue(body, `{${renewalId}}`)) !== expectedSubscriptionId)
	) {
		throw new Error("Invalid subscription response.")
	}
	const id = creating ? responseId(responseValue(body, subscribe.id)) : null
	const secret = creating ? responseText(responseValue(body, subscribe.secret.from_response)) : null
	const expires = responseValue(body, subscribe.expires_at)
	const date = typeof expires === "string" ? Date.parse(expires) : Number.NaN
	if (
		(creating && subscribe.id !== undefined && id === null) ||
		(creating && subscribe.secret.from_response !== undefined && secret === null) ||
		(expires !== null && !Number.isFinite(date))
	) {
		throw new Error("Invalid subscription response.")
	}
	return {
		id,
		secret,
		expiresAt:
			subscribe.expires_at === undefined
				? expiration(subscribe.lasts_seconds, nowMs)
				: Number.isFinite(date)
					? new Date(date).toISOString()
					: null,
	}
}

function followUp(
	definition: SubscriptionDefinition,
	binding: SubscriptionBinding,
	action: "renew" | "unsubscribe" | "activate" | "deactivate",
): Request | null {
	const { subscribe } = definition
	const rule =
		action === "unsubscribe"
			? subscribe.unsubscribe === undefined
				? undefined
				: { request: subscribe.unsubscribe, body: subscribe.unsubscribe_body }
			: subscribe[action]
	if (rule === undefined) {
		return null
	}
	const until = expiration(subscribe.lasts_seconds, binding.nowMs)
	const values = {
		...valuesOf(subscribe.inputs, binding.inputs),
		...(binding.id === null ? {} : { subscription_id: binding.id }),
		...(until === null ? {} : { expires_at: until }),
	}
	return requestOf(
		definition,
		rule.request,
		values,
		binding.settings,
		"body" in rule ? rule.body : undefined,
		{
			mediaType: action === "activate" ? subscribe.activate?.request_media_type : undefined,
		},
	)
}

export const renewRequest = (
	source: SubscriptionSource,
	binding: SubscriptionBinding,
): Request | null => followUp(get(source), binding, "renew")

export function unsubscribeRequest(
	source: SubscriptionSource,
	binding: SubscriptionBinding,
	deactivation?: { readonly id: string },
): Request | null {
	const definition = get(source)
	if (
		definition.subscribe.deactivate !== undefined &&
		(binding.id === null || deactivation?.id !== binding.id)
	) {
		return null
	}
	return followUp(definition, binding, "unsubscribe")
}

export const activateRequest = (
	source: SubscriptionSource,
	binding: SubscriptionBinding,
): Request | null =>
	typeof binding.id === "string" && binding.id !== ""
		? followUp(get(source), binding, "activate")
		: null

export const deactivateRequest = (
	source: SubscriptionSource,
	binding: SubscriptionBinding,
): Request | null =>
	typeof binding.id === "string" && binding.id !== ""
		? followUp(get(source), binding, "deactivate")
		: null

function lookupRequest(
	definition: SubscriptionDefinition,
	request: string | undefined,
	binding: SubscriptionBinding,
): Request | null {
	if (typeof binding.id !== "string" || binding.id === "" || !isSubscriptionLookup(request)) {
		return null
	}
	return requestOf(
		definition,
		request,
		{ subscription_id: binding.id },
		binding.settings,
		undefined,
		{ lookup: true },
	)
}

export function activationConfirmationRequest(
	source: SubscriptionSource,
	binding: SubscriptionBinding,
): Request | null {
	const definition = get(source)
	return lookupRequest(definition, definition.subscribe.activate?.confirm?.request, binding)
}

/** An accepted acknowledgement still needs a matching confirmation receipt. */
export async function readActivationAcknowledgement(
	source: SubscriptionSource,
	response: Response,
): Promise<boolean> {
	const expected = get(source).subscribe.activate?.confirm?.acknowledgement_status
	await response.body?.cancel().catch(() => undefined)
	return response.ok && !response.redirected && response.status === expected
}

/** A host authorizes this read with the same account that created the subscription. */
export function subscriptionSecretRequest(
	source: SubscriptionSource,
	binding: SubscriptionBinding,
): Request | null {
	const definition = get(source)
	return lookupRequest(definition, definition.subscribe.secret.retrieve?.request, binding)
}

export async function readSubscriptionSecret(
	source: SubscriptionSource,
	response: Response,
): Promise<string | null> {
	const { retrieve } = get(source).subscribe.secret
	if (retrieve === undefined || !response.ok || response.redirected) {
		await response.body?.cancel().catch(() => undefined)
		return null
	}
	const body = await readJson(response, maxResponse)
	if (!matchesReceipt(body, retrieve.expect)) {
		return null
	}
	const secret = responseText(responseValue(body, `{${retrieve.field}}`))
	return secret === null || secret.trim() === "" ? null : secret
}

/** The host forwards only the headers declared for this callback method. */
export function activationChallengeHeaders(
	source: SubscriptionSource,
	method: "GET" | "POST" = "POST",
): ReadonlyArray<string> {
	const activation = definitionOf(source)?.subscribe.activate
	if (method === "GET") {
		const challenge = activation?.get_challenge
		return challenge === undefined
			? []
			: [challenge.header.toLowerCase(), challenge.auth_header.toLowerCase()]
	}
	const challenge = activation?.challenge
	return challenge === undefined ? [] : [challenge.header.toLowerCase()]
}

/** Echo a provisioning nonce. This acknowledgement carries no delivery or authorization. */
export function answerActivationChallenge(
	source: SubscriptionSource,
	request: { readonly headers: Headers; readonly body: Uint8Array },
	storedId: string,
): JsonObject | null {
	const challenge = definitionOf(source)?.subscribe.activate?.challenge
	if (challenge === undefined || storedId === "" || request.body.byteLength > 4096) {
		return null
	}
	const nonce = request.headers.get(challenge.header)
	if (nonce === null || !/^[\u0021-\u002b--\u007e]{1,256}$/u.test(nonce)) {
		return null
	}
	const body = parsePayload(request.body)
	if (
		!isRecord(body) ||
		Object.keys(body).length !== 2 ||
		!Object.hasOwn(body, challenge.value_field) ||
		body[challenge.value_field] !== nonce ||
		!Object.hasOwn(body, challenge.id_field) ||
		responseId(body[challenge.id_field]) !== storedId
	) {
		return null
	}
	return { [challenge.reply_field]: nonce }
}

/** The host routes this probe only to the current pending registration. */
export async function answerActivationGetChallenge(
	source: SubscriptionSource,
	request: { readonly method: string; readonly headers: Headers; readonly body: Uint8Array },
	secret: string,
): Promise<JsonObject | null> {
	const challenge = definitionOf(source)?.subscribe.activate?.get_challenge
	if (challenge === undefined || request.method !== "GET" || request.body.byteLength !== 0) {
		return null
	}
	const nonce = request.headers.get(challenge.header)
	if (nonce === null || !/^[\u0021-\u002b--\u007e]{1,256}$/u.test(nonce)) {
		return null
	}
	const proof = await verifySharedToken(
		{ header: challenge.auth_header, maxLength: 512 },
		request.headers,
		{},
		secret,
	)
	return typeof proof === "string" ? null : { [challenge.reply_field]: nonce }
}

function matchesReceipt(body: unknown, conditions: WebhookSubscription["expect"]): boolean {
	return Object.entries(conditions ?? {}).every(([field, value]) => {
		const actual = responseValue(body, `{${field}}`)
		return Array.isArray(value) ? Array.isArray(actual) && actual.length === 0 : actual === value
	})
}

export async function readActivation(
	source: SubscriptionSource,
	response: Response,
	{
		expectedSubscriptionId,
		expectedCallbackUrl,
	}: {
		readonly expectedSubscriptionId: string
		readonly expectedCallbackUrl?: string
	},
): Promise<boolean> {
	const { activate } = get(source).subscribe
	if (
		activate === undefined ||
		typeof expectedSubscriptionId !== "string" ||
		expectedSubscriptionId === "" ||
		!response.ok ||
		response.redirected
	) {
		await response.body?.cancel().catch(() => undefined)
		return false
	}
	const body = await readJson(response, maxResponse)
	if (
		body === null ||
		typeof body !== "object" ||
		Array.isArray(body) ||
		responseId(responseValue(body, `{${activate.response_id}}`)) !== expectedSubscriptionId ||
		!matchesReceipt(body, activate.expect)
	) {
		return false
	}
	if (activate.response_callback_url === undefined) {
		return true
	}
	const reportedUrl = responseValue(body, `{${activate.response_callback_url}}`)
	if (typeof reportedUrl !== "string" || expectedCallbackUrl === undefined) {
		return false
	}
	try {
		return callback(reportedUrl) === callback(expectedCallbackUrl)
	} catch {
		return false
	}
}

export async function readDeactivation(
	source: SubscriptionSource,
	response: Response,
	expectedSubscriptionId: string,
): Promise<{ readonly id: string } | null> {
	const { deactivate } = get(source).subscribe
	if (
		deactivate === undefined ||
		!response.ok ||
		response.redirected ||
		expectedSubscriptionId === ""
	) {
		await response.body?.cancel().catch(() => undefined)
		return null
	}
	const body = await readJson(response, maxResponse)
	const id = responseId(responseValue(body, `{${deactivate.response_id}}`))
	return id !== expectedSubscriptionId || !matchesReceipt(body, deactivate.expect) ? null : { id }
}

export async function readUnsubscribe(
	source: SubscriptionSource,
	response: Response,
	{ expectedSubscriptionId }: { readonly expectedSubscriptionId?: string } = {},
): Promise<boolean> {
	const { subscribe } = get(source)
	const idField = subscribe.unsubscribe_response_id
	const conditions = subscribe.unsubscribe_expect
	const success = subscribe.unsubscribe !== undefined && response.ok && !response.redirected
	if (!success || (conditions === undefined && idField === undefined)) {
		await response.body?.cancel().catch(() => undefined)
		return success
	}
	const body = await readJson(response, maxResponse)
	if (body === null || typeof body !== "object" || Array.isArray(body)) {
		return false
	}
	if (
		idField !== undefined &&
		(expectedSubscriptionId === undefined ||
			responseId(responseValue(body, `{${idField}}`)) !== expectedSubscriptionId)
	) {
		return false
	}
	return matchesReceipt(body, conditions)
}
