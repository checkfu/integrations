import { isList } from "./json.js"
import { isOwnKey } from "./own-key.js"
import { apiRequest, apiSetup, checkRequest, credentialSend } from "./api.js"
import { hasControlCharacter } from "./control-characters.js"
import { checkedSetting } from "./templates.js"
import {
	channelAdmission,
	channelCoordinate,
	channelInstallation,
	matchesJsonFields,
	renderChannelFields,
} from "./channel-admission.js"
import type { ChannelAdmission, ChannelInstallation } from "./channel-admission.js"
import { channelFiles } from "./channel-files.js"
import type { ChannelFile } from "./channel-files.js"
import type { ChannelDefinition } from "./channels.js"
import type {
	ChannelPrivateConversationCheck,
	ChannelRequest,
	ChannelSurface,
	JsonObject,
	ServiceDefinition,
} from "./definition.js"
import { channels } from "./generated/channels.js"
import { readJson } from "./json-response.js"
import { bodyValue, isRecord, nonempty, readValue, renderValue } from "./webhook-values.js"
import { verifyWebhook } from "./webhooks.js"
import type {
	SignedWebhookOptions,
	WebhookJwtOptions,
	WebhookRequest,
	WebhookSecrets,
} from "./webhooks.js"

export {
	formMessageInstallationRequest,
	formMessageReplyRequest,
	formMessageSetup,
	formMessageSetupDestinations,
	formMessageTransport,
	prepareFormMessageLookup,
	readFormMessageInstallation,
	readFormMessageLookup,
	readFormMessageReply,
} from "./channel-form-lookup.js"

export {
	channelResourceIdentityRequest,
	channelResourceLifecycle,
	channelResourceMessageRequest,
	channelResourceReplyRequest,
	channelResourceRequests,
	channelResourceSubscriptionDestinations,
	channelResourceSubscriptionLifetime,
	channelResourceSubscriptionListRequest,
	channelResourceSubscriptionSetup,
	channelResourceValidation,
	createChannelResourceSubscription,
	maintainChannelResourceSubscription,
	readChannelResourceIdentity,
	readChannelResourceMessage,
	readChannelResourceReply,
	readChannelResourceSubscription,
	readChannelResourceSubscriptionPage,
} from "./channel-resource-notifications.js"

export type { ChannelResourceSubscriptionInput } from "./channel-resource-notifications.js"
export type { ChannelFile } from "./channel-files.js"
export type { ChannelAdmission, ChannelInstallation } from "./channel-admission.js"

export interface ChannelAddress {
	readonly space: string
	readonly thread: string | null
	readonly route?: string
	/**
	 * The service address a reply goes to, for a channel whose deliveries name it. Take it only
	 * from a delivery this library verified, never from caller input.
	 */
	readonly base?: string
}

export interface ChannelMessage extends ChannelAddress {
	readonly id: string
	readonly kind: "direct" | "shared"
	readonly sender: string
	readonly text: string
	readonly files?: ReadonlyArray<ChannelFile>
}

export interface SharedChannelConversation extends ChannelInstallation {
	readonly space: string
}

export interface ChannelDelivery {
	/**
	 * `jwt`: the vendor's signed token proves who sent the request and for which bot. Like
	 * `shared_token`, it does not sign the body, so `account` is never set.
	 */
	readonly proof: "signature" | "shared_token" | "jwt"
	readonly account?: string
	readonly messages: ReadonlyArray<ChannelMessage>
	readonly admission?: ChannelAdmission
}

export type CatalogChannelSource = string | ServiceDefinition

export interface ChannelReceiveOptions extends SignedWebhookOptions {
	/** The audience and fetched key set for a channel whose deliveries carry a vendor-signed token. */
	readonly jwt?: WebhookJwtOptions
}

const deliveredBase = /^\{(body\.[A-Za-z][A-Za-z0-9_.-]*)\}$/u

/** A delivered service address, kept only when it is plain HTTPS on a host the definition lists. */
function confinedBase(value: unknown, hosts: ReadonlyArray<string> | undefined): string | null {
	const url = typeof value === "string" && !/[\s\\]/u.test(value) ? URL.parse(value) : null
	if (
		url?.protocol !== "https:" ||
		url.username !== "" ||
		url.password !== "" ||
		url.port !== "" ||
		url.search !== "" ||
		url.hash !== "" ||
		typeof value !== "string" ||
		/[?#@]/u.test(value) ||
		hosts?.includes(url.hostname) !== true
	) {
		return null
	}
	return url.origin + url.pathname.replace(/\/+$/u, "")
}

/**
 * A channel proven by a token must say how a one-to-one conversation is recognised, and how a
 * mention of the bot is recognised in any shared conversation it admits.
 */
function tokenChannelReady(rules: ChannelSurface): boolean {
	return (
		rules.messages.every((rule) =>
			rule.kind === "direct" ? Object.keys(rule.when ?? {}).length > 0 : rule.mention !== undefined,
		) &&
		(rules.base === undefined ||
			!deliveredBase.test(rules.base) ||
			(rules.base_hosts ?? []).length > 0)
	)
}

export const CHANNEL_REPLY_IDEMPOTENCY_HEADER = "idempotency-key"

function definition(source: CatalogChannelSource) {
	if (typeof source !== "string") {
		const channel = source.surfaces?.channel
		const rules = source.reference.surfaces.channel
		if (
			channel?.protocol !== "catalog" ||
			rules === undefined ||
			!Number.isSafeInteger(channel.maxReplyCharacters) ||
			channel.maxReplyCharacters < 1
		) {
			return null
		}
		return {
			rules,
			maxReplyCharacters: channel.maxReplyCharacters,
			replyCharacterUnit: channel.replyCharacterUnit,
		}
	}
	const entry: ChannelDefinition | undefined = isOwnKey(channels, source)
		? channels[source]
		: undefined
	return entry?.channel.protocol === "catalog" && entry.surface !== undefined
		? {
				rules: entry.surface,
				maxReplyCharacters: entry.channel.maxReplyCharacters,
				replyCharacterUnit: entry.channel.replyCharacterUnit,
			}
		: null
}

function textValue(value: unknown): string | null {
	return typeof value === "number" && Number.isSafeInteger(value) ? String(value) : nonempty(value)
}

function conditionsMatch<T>(
	conditions: JsonObject | undefined,
	render: (template: string) => string | null,
	read: (name: string) => T,
) {
	return (
		conditions === undefined ||
		Object.entries(conditions).every(([key, value]) => {
			if (typeof value === "boolean") {
				const field = /^\{([^{}]+)\}$/u.exec(key)?.[1]
				return field !== undefined && read(field) === value
			}
			return (
				(typeof value === "string" || typeof value === "number") && render(key) === String(value)
			)
		})
	)
}

function interpretMessage(
	rules: ChannelSurface,
	proof: ChannelDelivery["proof"],
	event: string | null,
	payload: unknown,
	deliveryId: string | null,
	signedAccount: string | null = null,
	nested?: { readonly selector: string; readonly item: Readonly<Record<string, unknown>> },
): ChannelDelivery {
	const readBody = (name: string) =>
		name.startsWith("body.") ? bodyValue(payload, name.slice(5)) : undefined
	const read = (name: string) =>
		name.startsWith("item.") ? bodyValue(nested?.item, name.slice(5)) : readBody(name)
	const render = (template: string) => renderValue(template, (name) => textValue(read(name)))
	const readFlag = (name: string) => {
		const value = read(name)
		return value === true ? "true" : textValue(value)
	}
	const account =
		proof === "signature"
			? rules.route === undefined
				? signedAccount
				: renderValue(rules.route, (name) => textValue(readBody(name)))
			: null
	// A token does not sign the body, so its route is the delivery's claim and never an account.
	const route =
		proof === "jwt" && rules.route !== undefined
			? renderValue(rules.route, (name) => textValue(readBody(name)))
			: account
	if (rules.route_format !== undefined && !channelRouteMatches(route, rules.route_format)) {
		return { proof, messages: [] }
	}
	const delivery = { proof, ...(account === null ? {} : { account }) }
	if (rules.route !== undefined && route === null) {
		return { ...delivery, messages: [] }
	}
	const delivered = rules.base === undefined ? undefined : deliveredBase.exec(rules.base)?.[1]
	const base = delivered === undefined ? null : confinedBase(readBody(delivered), rules.base_hosts)
	if (delivered !== undefined && base === null) {
		return { ...delivery, messages: [] }
	}
	const rule = rules.messages.find(
		(rule) =>
			rule.event === event &&
			rule.each === nested?.selector &&
			conditionsMatch(rule.when, render, read) &&
			!rule.skip_if?.some((template) => renderValue(template, readFlag) !== null),
	)
	if (rule === undefined) {
		return { ...delivery, messages: [] }
	}
	const skipped = rule.skip_when?.some((conditions) =>
		Object.entries(conditions).every(([key, value]) => {
			const actual = render(key)
			const expected = typeof value === "string" && value.includes("{") ? render(value) : value
			return actual !== null && expected !== null && actual === String(expected)
		}),
	)
	const mention = rule.mention
	const mentions = mention === undefined ? undefined : read(mention.items)
	const self = mention === undefined ? null : render(mention.equals)
	const mentioned =
		mention === undefined ||
		(self !== null &&
			Array.isArray(mentions) &&
			mentions.some(
				(item) =>
					isRecord(item) &&
					matchesJsonFields(item, mention.when, false) &&
					bodyValue(item, mention.id) === self,
			))
	if (skipped === true || !mentioned) {
		return { ...delivery, messages: [] }
	}
	const rendered = render(rule.space)
	const prefix = rule.space_prefix
	const space =
		prefix === undefined || rendered === null
			? rendered
			: rendered.startsWith(prefix)
				? nonempty(rendered.slice(prefix.length))
				: null
	const sender = render(rule.sender)
	const id = rule.id === "{delivery.id}" ? nonempty(deliveryId) : render(rule.id)
	const textRule = rule.text
	const items = typeof textRule === "string" ? undefined : read(textRule.items)
	const text =
		typeof textRule === "string"
			? render(textRule)
			: Array.isArray(items)
				? nonempty(
						items
							.filter((item) => isRecord(item) && matchesJsonFields(item, textRule.when, false))
							.map((item) => nonempty(bodyValue(item, textRule.value)) ?? "")
							.join(""),
					)
				: null
	const thread = rule.thread?.map(render).find((part) => part !== null) ?? null
	if (space === null || sender === null || id === null) {
		return { ...delivery, messages: [] }
	}
	const files =
		proof === "signature" && nested === undefined && rule.files !== undefined
			? channelFiles(rule.files, payload)
			: []
	if (text === null && files.length === 0) {
		return { ...delivery, messages: [] }
	}
	const messages = [
		{
			kind: rule.kind,
			space,
			thread,
			id,
			sender,
			text: text ?? "",
			...(proof === "jwt" && route !== null ? { route } : {}),
			...(base === null ? {} : { base }),
			...(files.length === 0 ? {} : { files }),
		},
	]
	const admission =
		proof === "signature" &&
		nested === undefined &&
		rule.kind === "direct" &&
		rule.admission !== undefined
			? channelAdmission(rule.admission, payload, deliveryId, {
					account:
						rules.route === undefined
							? channelCoordinate(signedAccount)
							: renderValue(rules.route, (name) => channelCoordinate(readBody(name))),
					space,
					sender,
				})
			: null
	return { ...delivery, messages, ...(admission === null ? {} : { admission }) }
}

/** Authenticate once and interpret each delivery with its own message and account metadata. */
export async function receiveChannelDeliveries(
	source: CatalogChannelSource,
	request: WebhookRequest,
	secrets: WebhookSecrets,
	options: ChannelReceiveOptions = {},
): Promise<ReadonlyArray<ChannelDelivery> | null> {
	const channel = definition(source)
	if (channel === null) {
		return null
	}
	const verified = await verifyWebhook(source, request, secrets, options)
	if (!verified.ok || (verified.proof === "jwt" && !tokenChannelReady(channel.rules))) {
		return null
	}
	if (verified.proof === "signature" && verified.events !== undefined) {
		return verified.events.flatMap(({ event, payload, id, account }) => {
			const selector = channel.rules.messages.find(
				(rule) => rule.event === event && rule.each !== undefined,
			)?.each
			if (selector === undefined) {
				return [interpretMessage(channel.rules, "signature", event, payload, id, account)]
			}
			const items = selector.startsWith("body.") ? bodyValue(payload, selector.slice(5)) : undefined
			if (!Array.isArray(items)) {
				return []
			}
			return items
				.filter(isRecord)
				.map((item) =>
					interpretMessage(channel.rules, "signature", event, payload, id, account, {
						selector,
						item,
					}),
				)
				.filter((delivery) => delivery.messages.length !== 0)
		})
	}
	const event = verified.proof === "signature" ? verified.event : verified.claimed.event
	return [
		interpretMessage(
			channel.rules,
			verified.proof,
			event,
			verified.payload,
			verified.id,
			verified.account,
		),
	]
}

/** Authenticate and interpret a single channel delivery. */
export async function receiveChannel(
	source: CatalogChannelSource,
	request: WebhookRequest,
	secrets: WebhookSecrets,
	options: ChannelReceiveOptions = {},
): Promise<ChannelDelivery | null> {
	const deliveries = await receiveChannelDeliveries(source, request, secrets, options)
	return deliveries?.length === 1 ? (deliveries[0] ?? null) : null
}

/** Prepare the configured credential check for the channel's reply credential. */
export function channelCredentialCheckRequest(source: CatalogChannelSource) {
	const rules = definition(source)?.rules
	if (rules?.credential_check === undefined) {
		return null
	}
	const { credential } = rules.reply
	return { credential, request: checkRequest(source, credential) }
}

/** Read the credential identity from the host's direct response to its configured check. */
export async function readChannelCredentialCheck(
	source: CatalogChannelSource,
	response: Response,
): Promise<ChannelInstallation | null> {
	const check = definition(source)?.rules.credential_check
	if (check === undefined || response.status !== 200 || response.redirected) {
		await response.body?.cancel().catch(() => undefined)
		return null
	}
	const body = await readJson(response, 16 * 1024)
	if (check.required.some((path) => channelCoordinate(bodyValue(body, path)) === null)) {
		return null
	}
	return channelInstallation(check, body)
}

/** Prepare the bot identity read and a read of the configured private conversation. */
export function channelPrivateConversationChecks(source: CatalogChannelSource, space: string) {
	const rules = definition(source)?.rules
	const conversation = rules?.private_conversation_check?.conversation
	if (conversation === undefined || rules === undefined || channelCoordinate(space) === null) {
		return null
	}
	const { credential } = rules.reply
	return {
		credential,
		identity: checkRequest(source, credential),
		conversation: apiRequest(
			source,
			conversation.append_address === true
				? {
						method: "GET",
						path: `${conversation.path}/${encodeURIComponent(space)}`,
						query: conversation.query ?? {},
					}
				: {
						method: "GET",
						path: conversation.path,
						query: { ...conversation.query, [conversation.parameter]: space },
					},
		),
	}
}

/** Plan the account check for a private recipient proven by a later signed delivery. */
export function channelSignedConversationCheck(
	source: CatalogChannelSource,
	identity: string,
	space?: string,
) {
	const rules = definition(source)?.rules
	const check = rules?.signed_conversation
	if (rules === undefined || check === undefined || channelCoordinate(identity) === null) {
		return null
	}
	const { credential } = rules.reply
	try {
		if (check.request !== undefined) {
			if (space !== identity) {
				return null
			}
			const path = check.request.slice("GET ".length).replace("{address.space}", identity)
			return { credential, identity: apiRequest(source, { method: "GET", path }) }
		}
		if (!channelRouteMatches(identity, rules.route_format)) {
			return null
		}
		const request = checkRequest(source, credential, { [check.identity_setting]: identity })
		return request.method === "GET" ? { credential, identity: request } : null
	} catch {
		return null
	}
}

async function readPrivateCoordinate(
	check: ChannelPrivateConversationCheck["identity"] | undefined,
	response: Response,
) {
	if (check === undefined || response.status !== 200 || response.redirected) {
		await response.body?.cancel().catch(() => undefined)
		return null
	}
	const body = await readJson(response, 16 * 1024)
	if (!isRecord(body) || !matchesJsonFields(body, check.when, false)) {
		return null
	}
	return channelCoordinate(textValue(bodyValue(body, check.id)))
}

/** Read the vendor-issued identity bound to the credential. */
export function readChannelPrivateIdentity(source: CatalogChannelSource, response: Response) {
	return readPrivateCoordinate(
		definition(source)?.rules.private_conversation_check?.identity,
		response,
	)
}

/** Read the identity from a successful credential check. The host compares it to the binding. */
export function readChannelSignedConversationIdentity(
	source: CatalogChannelSource,
	response: Response,
) {
	const rules = definition(source)?.rules
	const check = rules?.signed_conversation
	const receipt =
		check === undefined ? undefined : { id: check.response_id, when: check.response_when ?? {} }
	const identity = readPrivateCoordinate(receipt, response)
	if (check?.request !== undefined) {
		return identity
	}
	return identity.then((value) => (channelRouteMatches(value, rules?.route_format) ? value : null))
}

/** Read the address from a successful private conversation check. */
export function readChannelPrivateConversation(source: CatalogChannelSource, response: Response) {
	return readPrivateCoordinate(
		definition(source)?.rules.private_conversation_check?.conversation,
		response,
	)
}

function sharedCoordinate<T>(value: T): value is T & string {
	return (
		typeof value === "string" &&
		value.length <= 256 &&
		/^[A-Za-z0-9][A-Za-z0-9._-]*(?:={1,2})?$/u.test(value)
	)
}

/** Prepare a read of the shared conversation with its configured reply credential. */
export function channelSharedConversationCheck(source: CatalogChannelSource, space: string) {
	const rules = definition(source)?.rules
	const check = rules?.shared_conversation
	if (rules === undefined || check === undefined || !sharedCoordinate(space)) {
		return null
	}
	return prepareChannelRequest(
		source,
		check.check,
		{ space, thread: null },
		null,
		rules.route_format,
	)
}

/** Read the exact checked organization, space and reply author. */
export async function readChannelSharedConversation(
	source: CatalogChannelSource,
	response: Response,
	organization: string,
	space: string,
): Promise<SharedChannelConversation | null> {
	const check = definition(source)?.rules.shared_conversation
	if (
		check === undefined ||
		!sharedCoordinate(organization) ||
		!sharedCoordinate(space) ||
		response.status !== 200 ||
		response.redirected
	) {
		await response.body?.cancel().catch(() => undefined)
		return null
	}
	const body = await readJson(response, 16 * 1024)
	if (
		bodyValue(body, check.space) !== space ||
		bodyValue(body, check.organization) !== organization
	) {
		return null
	}
	const botUser = bodyValue(body, check.viewer)
	return sharedCoordinate(botUser) ? { team: organization, space, botUser } : null
}

/** Accept a direct file response. The host decides how many bytes to consume. */
export async function readChannelFile(
	response: Response,
): Promise<ReadableStream<Uint8Array> | null> {
	if (response.status === 200 && !response.redirected) {
		return response.body
	}
	await response.body?.cancel().catch(() => undefined)
	return null
}

/** Split a reply at the channel's length limit, preferring paragraph and line breaks. */
export function splitText(source: CatalogChannelSource, text: string): ReadonlyArray<string> {
	const discord = source === "discord"
	const channel = discord ? null : definition(source)
	const limit = discord ? channels.discord.channel.maxReplyCharacters : channel?.maxReplyCharacters
	const utf16 = discord || channel?.replyCharacterUnit === "utf16"
	if (limit === undefined) {
		throw new Error("Unknown catalog channel.")
	}

	const chunks: Array<string> = []
	let start = 0
	while (start < text.length) {
		let end = start
		let characters = 0
		while (end < text.length && characters < limit) {
			const width = (text.codePointAt(end) ?? 0) > 0xff_ff ? 2 : 1
			const units = utf16 ? width : 1
			if (characters + units > limit) {
				break
			}
			end += width
			characters += units
		}
		if (end === text.length) {
			chunks.push(text.slice(start))
			break
		}
		if (end === start) {
			throw new Error("A character exceeds the channel reply limit.")
		}
		if (end - start > 1 && text[end - 1] === "\r" && text[end] === "\n") {
			end--
		}
		const chunk = text.slice(start, end)
		const unix = chunk.lastIndexOf("\n\n")
		const windows = chunk.lastIndexOf("\r\n\r\n")
		const paragraphEnd = Math.max(unix < 0 ? 0 : unix + 2, windows < 0 ? 0 : windows + 4)
		const lineEnd = chunk.lastIndexOf("\n") + 1
		const boundary = paragraphEnd || lineEnd || chunk.length
		chunks.push(chunk.slice(0, boundary))
		start += boundary
	}
	return chunks
}

function channelRouteMatches(route: string | null, format: ChannelSurface["route_format"]) {
	return format === undefined || (route !== null && /^[0-9]{1,256}$/u.test(route))
}

function validAddress({ space, thread }: ChannelAddress) {
	return space !== "" && space.length <= 256 && (thread?.length ?? 0) <= 256
}

/** Encode one address value as a single path segment that cannot add a separator or a dot-segment. */
function encodedSegment(value: string | null | undefined): string | null {
	if (
		typeof value !== "string" ||
		value === "" ||
		value === "." ||
		value === ".." ||
		value.length > 256 ||
		hasControlCharacter(value)
	) {
		return null
	}
	try {
		return encodeURIComponent(value)
	} catch {
		return null
	}
}

function prepareChannelRequest(
	source: CatalogChannelSource,
	rule: ChannelRequest,
	address: ChannelAddress,
	text: string | null,
	routeFormat: ChannelSurface["route_format"],
	settings: Readonly<Record<string, string>> = {},
) {
	const [method, path] = rule.request.split(" ")
	if (method === undefined || path === undefined) {
		throw new Error("Invalid channel request definition.")
	}
	const values = new Map([
		["address.space", address.space],
		["address.thread", address.thread],
		["text", text],
	])
	if (Object.keys(rule.static_body ?? {}).some((key) => Object.hasOwn(rule.body, key))) {
		throw new Error("Static and templated channel fields must be distinct.")
	}
	const declared = apiSetup(source)?.settings ?? []
	const body = {
		...rule.static_body,
		...renderChannelFields(rule.body, (name) => {
			if (!name.startsWith("settings.")) {
				return values.get(name) ?? null
			}
			const field = declared.find(({ id }) => id === name.slice("settings.".length))
			if (field === undefined) {
				throw new Error("Unknown channel setting.")
			}
			return checkedSetting(
				field,
				Object.hasOwn(settings, field.id) ? settings[field.id] : field.default,
				256,
			)
		}),
	}
	if (method === "GET" && Object.keys(body).length !== 0) {
		throw new Error("A channel read cannot send a body.")
	}
	const encoded = rule.encoded_path === true
	const coordinate = encoded ? encodedSegment : channelCoordinate
	const segments = path.split("/")
	const routed = segments.includes("{address.route}")
	const route = routed ? coordinate(address.route) : null
	if (
		routed &&
		(route === null ||
			typeof address.route !== "string" ||
			!channelRouteMatches(address.route, routeFormat))
	) {
		throw new Error("Invalid channel route.")
	}
	const addressedPath = segments
		.map((segment) => {
			if (segment === "{address.space}") {
				const space = coordinate(address.space)
				if (space === null) {
					throw new Error("Invalid channel space.")
				}
				return space
			}
			if (segment === "{address.thread}") {
				const thread = coordinate(address.thread)
				if (thread === null) {
					throw new Error("Invalid channel thread.")
				}
				return thread
			}
			return segment === "{address.route}" && route !== null ? route : segment
		})
		.join("/")
	const request = apiRequest(
		source,
		{
			method,
			path: addressedPath,
			...(encoded ? { encodedSegments: true } : {}),
			...(rule.query === undefined ? {} : { query: rule.query }),
			...(method === "GET" ? {} : { body }),
		},
		settings,
	)
	const surface = definition(source)?.rules
	if (surface?.base === undefined || !deliveredBase.test(surface.base)) {
		return { credential: rule.credential, request }
	}
	// The request goes to the address the verified delivery named, on a host the definition lists.
	const base = confinedBase(address.base, surface.base_hosts)
	if (base === null) {
		throw new Error("Invalid channel service address.")
	}
	return {
		credential: rule.credential,
		request: new Request(base + addressedPath + new URL(request.url).search, request),
	}
}

/** Prepare a reply and report the credential that the host must attach when sending it. */
export function channelReplyRequest(
	source: CatalogChannelSource,
	address: ChannelAddress,
	text: string,
	verified?: SharedChannelConversation,
	{
		idempotencyKey,
		settings,
	}: {
		readonly idempotencyKey?: string
		readonly settings?: Readonly<Record<string, string>>
	} = {},
) {
	const channel = definition(source)
	if (channel === null) {
		throw new Error("Unknown catalog channel.")
	}
	if (
		channel.rules.shared_conversation !== undefined &&
		(verified === undefined ||
			!sharedCoordinate(verified.botUser) ||
			!sharedCoordinate(address.route) ||
			!sharedCoordinate(address.space) ||
			verified.team !== address.route ||
			verified.space !== address.space)
	) {
		throw new Error("A reply requires the verified shared conversation.")
	}
	const utf16 = channel.replyCharacterUnit === "utf16"
	if (
		!validAddress(address) ||
		text === "" ||
		text.length > channel.maxReplyCharacters * (utf16 ? 1 : 2) ||
		(!utf16 && Array.from(text).length > channel.maxReplyCharacters)
	) {
		throw new Error("Invalid channel reply.")
	}
	const reply = channel.rules.reply
	const prepared = prepareChannelRequest(
		source,
		reply,
		address,
		text,
		channel.rules.route_format,
		settings,
	)
	if (reply.idempotency_key === true) {
		const header = CHANNEL_REPLY_IDEMPOTENCY_HEADER
		if (
			typeof idempotencyKey !== "string" ||
			idempotencyKey.length === 0 ||
			idempotencyKey.length > 255 ||
			/[^\u0021-\u007e]/u.test(idempotencyKey)
		) {
			throw new Error("A reply requires a valid idempotency key.")
		}
		const credential = credentialSend(source, reply.credential)
		const named = credential !== undefined && "header" in credential
		if (
			prepared.request.headers.has(header) ||
			(named &&
				(credential.header.toLowerCase() === header ||
					Object.keys(credential.headers ?? {}).some((name) => name.toLowerCase() === header)))
		) {
			throw new Error("A reply idempotency key cannot replace a configured header.")
		}
		prepared.request.headers.set(header, idempotencyKey)
	}
	return prepared
}

/** Prepare a typing indication for the authorized conversation when the channel defines one. */
export function channelTypingRequest(source: CatalogChannelSource, address: ChannelAddress) {
	const rules = definition(source)?.rules
	if (rules?.typing === undefined) {
		return null
	}
	if (!validAddress(address)) {
		throw new Error("Invalid channel typing address.")
	}
	return prepareChannelRequest(source, rules.typing, address, null, rules.route_format)
}

function receiptField(payload: unknown, path: string) {
	let value = payload
	for (const field of path.split(".")) {
		if (isList(value)) {
			if (!/^(?:0|[1-9][0-9]*)$/u.test(field) || !Object.hasOwn(value, field)) {
				return undefined
			}
			value = value[Number(field)]
		} else {
			if (!isRecord(value) || !Object.hasOwn(value, field)) {
				return undefined
			}
			value = value[field]
		}
	}
	return value
}

async function readChannelReceipt(rule: ChannelRequest | undefined, response: Response) {
	if (rule === undefined || !response.ok || response.redirected) {
		await response.body?.cancel().catch(() => undefined)
		return { ok: false, id: null }
	}
	const payload = await readJson(response, 128 * 1024)
	if (
		!isRecord(payload) ||
		Object.entries(rule.expect ?? {}).some(([field, value]) => bodyValue(payload, field) !== value)
	) {
		return { ok: false, id: null }
	}
	const id =
		rule.id === undefined
			? null
			: renderValue(rule.id, (name) =>
					textValue(
						name.startsWith("body.")
							? receiptField(payload, name.slice(5))
							: readValue(name, response.headers, payload),
					),
				)
	return { ok: rule.id === undefined || id !== null, id }
}

export async function readChannelReply(source: CatalogChannelSource, response: Response) {
	const channel = definition(source)
	if (channel === null) {
		throw new Error("Unknown catalog channel.")
	}
	return readChannelReceipt(channel.rules.reply, response)
}

export async function readChannelTyping(
	source: CatalogChannelSource,
	response: Response,
): Promise<boolean> {
	return (await readChannelReceipt(definition(source)?.rules.typing, response)).ok
}
