import { apiRequest } from "./api.js"
import { matchesJsonFields } from "./channel-admission.js"
import type { CatalogChannelSource, ChannelMessage } from "./channel-messages.js"
import type { ChannelRequest, FormMessageLookup } from "./definition.js"
import { channel_form_lookup } from "./generated/channel-form-lookup.js"
import { readJson } from "./json-response.js"
import { bodyValue, isRecord, nonempty, renderValue } from "./webhook-values.js"
import { verifyWebhook } from "./webhooks.js"
import type { WebhookRequest, WebhookSecrets } from "./webhooks.js"

export interface FormMessageChannel {
	readonly lookup: FormMessageLookup
	readonly reply: ChannelRequest
}

type Recipient = { readonly account: string; readonly recipient: string }

interface PreparedFormMessageLookup extends Recipient {
	/** Untrusted form value. Use only for the configured resource lookup. */
	readonly resourceId: string
	readonly credential: string
	readonly request: Request
}

const lookupDefinitions: Readonly<Record<string, FormMessageChannel | undefined>> =
	channel_form_lookup

function channelFor(source: CatalogChannelSource): FormMessageChannel | undefined {
	if (typeof source === "string") {
		return Object.hasOwn(lookupDefinitions, source) ? lookupDefinitions[source] : undefined
	}
	const channel = source.reference.surfaces.channel
	return channel?.form_message_lookup === undefined
		? undefined
		: { lookup: channel.form_message_lookup, reply: channel.reply }
}

function matching<T>(value: T, pattern: string): value is T & string {
	if (typeof value !== "string" || value.length === 0 || value.length > 128) {
		return false
	}
	// Require a whole-value match, including when the pattern uses a final dollar anchor.
	return new RegExp(pattern, "u").exec(value)?.[0] === value
}

/** Verify the callback and prepare a bounded read using only the form's resource locator. */
export async function prepareFormMessageLookup(
	source: CatalogChannelSource,
	delivery: WebhookRequest,
	secret: WebhookSecrets,
	{ account, recipient, receiverUrl }: Recipient & { readonly receiverUrl: string },
): Promise<PreparedFormMessageLookup | null> {
	const rule = channelFor(source)?.lookup
	if (
		rule === undefined ||
		delivery.body.byteLength > 32 * 1024 ||
		!matching(account, rule.account_pattern) ||
		!matching(recipient, rule.address_pattern)
	) {
		return null
	}
	const verified = await verifyWebhook(source, delivery, secret, { receiverUrl })
	if (!verified.ok || verified.proof !== "signature" || verified.payload !== null) {
		return null
	}
	const form = new URLSearchParams(new TextDecoder().decode(delivery.body))
	const [resourceId, duplicate] = form.getAll(rule.form_id)
	if (
		duplicate !== undefined ||
		!matching(resourceId, rule.id_pattern) ||
		!/^[a-z0-9_-]+$/iu.test(resourceId) ||
		!/^[a-z0-9_-]+$/iu.test(account)
	) {
		return null
	}
	const path = rule.request
		.slice("GET ".length)
		.replace("{account}", account)
		.replace("{resource_id}", resourceId)
	return {
		account,
		recipient,
		resourceId,
		credential: rule.credential,
		request: apiRequest(source, { method: "GET", path }),
	}
}

function utcReceiptTime(value: unknown): number {
	if (typeof value !== "string" || value.length > 32) {
		return Number.NaN
	}
	const utc = value.replace(/ \+0000$/u, " GMT")
	const time = Date.parse(utc)
	return Number.isFinite(time) && new Date(time).toUTCString() === utc ? time : Number.NaN
}

/** Read the host's response from that request. No message fields come from the callback. */
export async function readFormMessageLookup(
	source: CatalogChannelSource,
	response: Response,
	lookup: Pick<PreparedFormMessageLookup, "account" | "recipient" | "resourceId">,
	{
		account,
		recipient,
		nowMs,
		maxAgeMs,
	}: Recipient & { readonly nowMs: number; readonly maxAgeMs: number },
): Promise<ChannelMessage | null> {
	const rule = channelFor(source)?.lookup
	if (
		rule === undefined ||
		response.status !== 200 ||
		response.redirected ||
		lookup.account !== account ||
		lookup.recipient !== recipient ||
		!matching(account, rule.account_pattern) ||
		!matching(recipient, rule.address_pattern) ||
		!Number.isSafeInteger(nowMs) ||
		!Number.isSafeInteger(maxAgeMs) ||
		maxAgeMs <= 0
	) {
		await response.body?.cancel().catch(() => undefined)
		return null
	}
	const { response: fields } = rule
	const body = await readJson(response, 32 * 1024)
	const id = bodyValue(body, fields.id)
	const sender = bodyValue(body, fields.sender)
	const time = utcReceiptTime(bodyValue(body, fields.occurred_at))
	const text = nonempty(bodyValue(body, fields.text))
	if (
		id !== lookup.resourceId ||
		!matching(id, rule.id_pattern) ||
		bodyValue(body, fields.account) !== account ||
		bodyValue(body, fields.recipient) !== recipient ||
		!matching(sender, rule.address_pattern) ||
		text === null ||
		!matchesJsonFields(body, fields.when, false) ||
		!Number.isFinite(time) ||
		time > nowMs ||
		nowMs - time > maxAgeMs
	) {
		return null
	}
	return { kind: "direct", id, route: recipient, space: sender, sender, text, thread: null }
}

export function formMessageTransport(source: CatalogChannelSource) {
	const transport = channelFor(source)?.lookup.transport
	return transport === undefined
		? null
		: {
				acknowledgement: {
					status: 200,
					text: transport.acknowledge.body,
					headers: { "content-type": transport.acknowledge.content_type },
				},
				maxReplyCharacters: transport.reply_max_characters,
			}
}

export function formMessageSetup(source: CatalogChannelSource) {
	const setup = channelFor(source)?.lookup.transport?.setup
	return setup === undefined
		? null
		: { accountLabel: setup.account_label, secretLabel: setup.secret_label }
}

/** Plan the URLs a scoped host credential must cover to install and use the channel. */
export function formMessageSetupDestinations(
	source: CatalogChannelSource,
	address: Recipient,
	sender: string,
) {
	const rule = channelFor(source)?.lookup
	const installation = formMessageInstallationRequest(source, address)
	const reply = formMessageReplyRequest(source, address, sender, "Check credential scope")
	if (rule === undefined || installation === null || reply === null) {
		return null
	}
	const resourceAt = rule.request.indexOf("/{resource_id}")
	const beforeResource = resourceAt === -1 ? rule.request : rule.request.slice(0, resourceAt)
	const path = beforeResource.slice("GET ".length).replace("{account}", address.account)
	const lookup = apiRequest(source, { method: "GET", path })
	return { installation: installation.url, lookupPrefix: lookup.url, reply: reply.url }
}

export function formMessageInstallationRequest(
	source: CatalogChannelSource,
	{ account, recipient }: Recipient,
) {
	const rule = channelFor(source)?.lookup
	const check = rule?.transport?.installation
	if (
		rule === undefined ||
		check === undefined ||
		!matching(account, rule.account_pattern) ||
		!matching(recipient, rule.address_pattern) ||
		!/^[a-z0-9_-]+$/iu.test(account)
	) {
		return null
	}
	const path = check.request.slice("GET ".length).replace("{account}", account)
	return apiRequest(source, {
		method: "GET",
		path,
		query: { [check.recipient_parameter]: recipient },
	})
}

export async function readFormMessageInstallation(
	source: CatalogChannelSource,
	response: Response,
	{ account, recipient }: Recipient,
) {
	const check = channelFor(source)?.lookup.transport?.installation
	if (check === undefined || response.status !== 200 || response.redirected) {
		await response.body?.cancel().catch(() => undefined)
		return false
	}
	const body = await readJson(response, 16 * 1024)
	const list = bodyValue(body, check.items)
	return (
		bodyValue(body, check.next) === null &&
		Array.isArray(list) &&
		list.length === 1 &&
		bodyValue(list[0], check.account) === account &&
		bodyValue(list[0], check.recipient) === recipient &&
		matchesJsonFields(list[0], check.when, false)
	)
}

export function formMessageReplyRequest(
	source: CatalogChannelSource,
	{ account, recipient }: Recipient,
	sender: string,
	text: string,
) {
	const channel = channelFor(source)
	const rule = channel?.lookup
	const max = rule?.transport?.reply_max_characters
	if (
		channel === undefined ||
		rule === undefined ||
		max === undefined ||
		!matching(account, rule.account_pattern) ||
		!/^[a-z0-9_-]+$/iu.test(account) ||
		!matching(recipient, rule.address_pattern) ||
		!matching(sender, rule.address_pattern) ||
		sender === recipient ||
		text === "" ||
		text.length > max
	) {
		return null
	}
	const path = channel.reply.request.slice("POST ".length).replace("{account}", account)
	const values = new Map([
		["address.space", sender],
		["address.route", recipient],
		["text", text],
	])
	const body = Object.fromEntries(
		Object.entries(channel.reply.body).map(([key, template]) => [
			key,
			typeof template === "string"
				? renderValue(template, (name) => values.get(name) ?? null)
				: null,
		]),
	)
	if (Object.values(body).some((value) => value === null)) {
		return null
	}
	return apiRequest(source, { method: "POST", path, body })
}

export async function readFormMessageReply(
	source: CatalogChannelSource,
	response: Response,
	{ account, recipient }: Recipient,
	sender: string,
) {
	const fields = channelFor(source)?.lookup.response
	if (fields === undefined || !response.ok || response.redirected) {
		await response.body?.cancel().catch(() => undefined)
		return false
	}
	const body = await readJson(response, 16 * 1024)
	return (
		isRecord(body) &&
		nonempty(bodyValue(body, fields.id)) !== null &&
		bodyValue(body, fields.account) === account &&
		bodyValue(body, fields.recipient) === sender &&
		bodyValue(body, fields.sender) === recipient
	)
}
