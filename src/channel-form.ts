import { safePath } from "./api-document.js"
import type { ServiceDefinition } from "./definition.js"
import { readFields, requiredValue } from "./form-fields.js"
import type { FormValues, GuidedField } from "./form-fields.js"
import { integrationUrl } from "./templates.js"
import { forms, webhookFromForm } from "./webhook-forms.js"
import type { WebhookFormKind } from "./webhook-forms.js"

const replyCredential = { id: "token", label: "Reply bearer token", secret: true } as const
const bodyPath = String.raw`^[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)*$`
const jsonKey = "^[A-Za-z0-9_-]+$"
const verifierField: GuidedField = {
	id: "verifier",
	label: "Incoming verification",
	required: true,
	options: [
		{ value: "standard_webhooks", label: "Standard Webhooks" },
		{ value: "hmac_header", label: "HMAC signature header" },
		{ value: "shared_token", label: "Shared receiver token" },
	],
}

const fields: ReadonlyArray<GuidedField> = [
	verifierField,
	{
		id: "event_path",
		label: "Event name in the JSON body",
		required: true,
		pattern: bodyPath,
		placeholder: "type",
	},
	{
		id: "message_event",
		label: "Event name for chat messages",
		required: true,
		placeholder: "message",
	},
	{
		id: "message_id",
		label: "Message ID",
		required: true,
		pattern: bodyPath,
		placeholder: "message.id",
	},
	{
		id: "account",
		label: "Account ID",
		pattern: bodyPath,
		placeholder: "workspace",
		help: "Use with signed deliveries.",
	},
	{
		id: "space",
		label: "Conversation ID",
		required: true,
		pattern: bodyPath,
		placeholder: "message.room",
	},
	{
		id: "sender",
		label: "Sender ID",
		required: true,
		pattern: bodyPath,
		placeholder: "message.author",
	},
	{
		id: "text",
		label: "Message text",
		required: true,
		pattern: bodyPath,
		placeholder: "message.text",
	},
	{ id: "thread", label: "Thread ID", pattern: bodyPath, placeholder: "message.thread" },
	{
		id: "kind",
		label: "Conversation type",
		required: true,
		options: [
			{ value: "direct", label: "Direct message" },
			{ value: "shared", label: "Shared conversation" },
		],
	},
	{
		id: "reply_url",
		label: "HTTPS reply endpoint",
		required: true,
		placeholder: "https://chat.example.com/v1/messages",
	},
	{ id: "reply_space", label: "Reply conversation field", required: true, pattern: jsonKey },
	{ id: "reply_text", label: "Reply text field", required: true, pattern: jsonKey },
	{ id: "reply_thread", label: "Reply thread field", pattern: jsonKey },
	{ id: "reply_response_id", label: "Reply ID in the response", pattern: bodyPath },
	{
		id: "reply_idempotency_key",
		label: "Reply idempotency key",
		options: [
			{ value: "none", label: "None" },
			{ value: "required", label: "Required" },
		],
	},
	{
		id: "max_reply_characters",
		label: "Reply character limit",
		pattern: "^[0-9]{1,5}$",
		placeholder: "4096",
	},
]

export const channelForm = { fields, verifiers: forms.webhook, replyCredential } as const

const isWebhookFormKind = (value: string): value is WebhookFormKind =>
	Object.hasOwn(forms.webhook, value)

export function channelFromForm(input: FormValues): ServiceDefinition {
	const values = readFields(fields, input)
	const {
		message_id,
		account,
		space,
		sender,
		text,
		thread,
		kind,
		reply_thread,
		reply_response_id,
		reply_idempotency_key,
	} = values
	const verifier = requiredValue(values, "verifier")
	const message_event = requiredValue(values, "message_event")
	const reply_url = requiredValue(values, "reply_url")
	const reply_space = requiredValue(values, "reply_space")
	const reply_text = requiredValue(values, "reply_text")
	if (!isWebhookFormKind(verifier)) {
		throw new Error("kind: unknown webhook form")
	}
	const webhook = webhookFromForm(verifier, input)
	if (account !== undefined && verifier === "shared_token") {
		throw new Error("account: account routing requires a signed delivery")
	}

	let endpoint: URL
	const path = /^https:\/\/[^/]+(\/.*)?$/u.exec(reply_url)?.[1] ?? "/"
	try {
		endpoint = integrationUrl(reply_url)
		if (!safePath(path)) {
			throw new Error("Unsafe reply path.")
		}
	} catch {
		throw new Error(
			"reply_url: enter a fixed HTTPS endpoint with a safe path and no credentials, query, or fragment",
		)
	}

	if (reply_space === reply_text) {
		throw new Error("reply_text: use a separate field for reply text")
	}
	if (reply_thread !== undefined) {
		if (thread === undefined) {
			throw new Error("reply_thread: enter a thread field for incoming messages")
		}
		if (reply_thread === reply_text || reply_thread === reply_space) {
			throw new Error("reply_thread: use a separate field for the reply thread")
		}
	}
	const maxReplyCharacters = Number(values.max_reply_characters ?? 4096)
	if (maxReplyCharacters < 1 || maxReplyCharacters > 16_384) {
		throw new Error("max_reply_characters: enter a limit from 1 to 16384")
	}

	return {
		...webhook,
		surfaces: { ...webhook.surfaces, channel: { protocol: "catalog", maxReplyCharacters } },
		reference: {
			...webhook.reference,
			credentials: {
				...webhook.reference.credentials,
				reply: { type: "secret", label: replyCredential.label, fields: [replyCredential] },
			},
			surfaces: {
				...webhook.reference.surfaces,
				api: {
					type: "actions",
					base_url: endpoint.origin,
					accepts: [
						{ credential: "reply", send: { header: "Authorization", value: "Bearer {token}" } },
					],
				},
				channel: {
					...(account === undefined ? {} : { route: `{body.${account}}` }),
					messages: [
						{
							event: message_event,
							id: `{body.${message_id}}`,
							kind: kind === "direct" ? "direct" : "shared",
							space: `{body.${space}}`,
							sender: `{body.${sender}}`,
							text: `{body.${text}}`,
							...(thread === undefined ? {} : { thread: [`{body.${thread}}`] }),
						},
					],
					reply: {
						request: `POST ${path}`,
						credential: "reply",
						...(reply_idempotency_key === "required" ? { idempotency_key: true } : {}),
						...(reply_response_id === undefined ? {} : { id: `{body.${reply_response_id}}` }),
						body: {
							[reply_space]: "{address.space}",
							[reply_text]: "{text}",
							...(reply_thread === undefined ? {} : { [reply_thread]: "{address.thread}" }),
						},
					},
				},
			},
		},
	}
}
