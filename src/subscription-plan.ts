import type { ApiSurface, ServiceDefinition, SettingField } from "./definition.js"
import type { SubscriptionDefinition } from "./subscriptions.js"
import { subscriptionEventSelection } from "./validation.ts"
import { settingNames, valueNames } from "./templates.js"
import { subscriptionJsonMediaType } from "./subscription-template.js"
import { webhookPlan } from "./webhook-plan.js"

const headerName = /^[!#$%&'*+.^_`|~0-9A-Za-z-]+$/u

function apiHeaderTemplates(
	api: ApiSurface,
	selected: ReadonlyArray<string> | undefined,
	settings: ReadonlyArray<SettingField> = [],
): Readonly<Record<string, string>> | undefined {
	if (selected === undefined) {
		return undefined
	}
	if (!Array.isArray(selected)) {
		throw new Error("Invalid subscription API headers.")
	}
	const reserved = new Set([
		"authorization",
		"proxy-authorization",
		"cookie",
		"set-cookie",
		"api-key",
		"x-api-key",
		"host",
		"content-length",
		"transfer-encoding",
		"connection",
		"keep-alive",
		"te",
		"trailer",
		"upgrade",
	])
	for (const { send } of api.accepts ?? []) {
		if (send === undefined || !("header" in send)) {
			continue
		}
		reserved.add(send.header.toLowerCase())
		for (const extra of Object.keys(send.headers ?? {})) {
			reserved.add(extra.toLowerCase())
		}
	}
	const settingsNames = new Set(
		settings.flatMap((field) => (field.secret === true ? [] : [field.id])),
	)
	const templates = new Map<string, string>()
	for (const name of selected) {
		if (typeof name !== "string") {
			throw new Error("Invalid subscription API header.")
		}
		const normalized = name.toLowerCase()
		const available = Object.entries(api.headers ?? {}).filter(
			([header]) => header.toLowerCase() === normalized,
		)
		const template = available.length === 1 ? available[0]?.[1] : undefined
		if (
			!headerName.test(name) ||
			reserved.has(normalized) ||
			templates.has(normalized) ||
			typeof template !== "string" ||
			(normalized === "content-type" && !subscriptionJsonMediaType.test(template.trim())) ||
			[...valueNames(template)].some((field) => !settingsNames.has(field))
		) {
			throw new Error(`Invalid subscription API header: ${name}`)
		}
		templates.set(normalized, template)
	}
	return Object.fromEntries(templates)
}

export function configuredSubscription(source: ServiceDefinition): SubscriptionDefinition | null {
	const { id, reference } = source
	const {
		surfaces: { api, events },
		settings,
	} = reference
	if (events === undefined) {
		return null
	}
	const registration = events.subscribe
	const needsAccountPlans =
		registration?.account_input !== undefined ||
		registration?.endpoint_input !== undefined ||
		registration?.account_check !== undefined ||
		registration?.response_account !== undefined
	const handshake =
		events.handshake !== undefined || needsAccountPlans
			? webhookPlan(id, source)?.handshake
			: undefined
	if (api?.base_url === undefined || registration === undefined) {
		return null
	}
	const {
		api_headers,
		response_example: _responseExample,
		event_types: _eventTypes,
		...subscribe
	} = registration
	const provisioningAcknowledgement =
		handshake?.kind === "response" && handshake.field === undefined
	if (
		provisioningAcknowledgement &&
		(subscribe.secret.held === true ||
			subscribe.secret.from_response !== undefined ||
			subscribe.secret.retrieve !== undefined ||
			!subscribe.secret.generate)
	) {
		throw new Error(
			"A signed provisioning acknowledgement requires a signing key supplied at creation",
		)
	}
	const selection = subscriptionEventSelection(events, "reference.surfaces.events")
	const declaredTypes =
		events.types?.map(({ type, subscribe_as }) => ({ type, subscribe_as })) ??
		events.type_from_key?.keys.map((type) => ({ type }))
	const types =
		selection === undefined
			? declaredTypes
			: declaredTypes?.filter(({ type }) => selection.has(type))
	const send = api.accepts?.find((option) => option.credential === subscribe.credential)?.send
	const headers = apiHeaderTemplates(api, api_headers, settings)
	// Only the settings the registration requests read: a setting used elsewhere, such as in a
	// reply, does not hold up registration.
	const used = new Set([
		...settingNames(api.base_url),
		...Object.values(headers ?? {}).flatMap((template) => [...settingNames(template)]),
		...Array.from(
			JSON.stringify(subscribe).matchAll(/\{settings\.([a-z][a-z0-9_]*)/gu),
			([, id]) => id,
		),
	])
	const needed = settings?.filter(({ id }) => used.has(id))
	return {
		base: api.base_url,
		...(needed === undefined || needed.length === 0 ? {} : { settings: needed }),
		...(types === undefined ? {} : { types }),
		subscribe,
		...(provisioningAcknowledgement ? { provisioningAcknowledgement: true } : {}),
		...(send === undefined ? {} : { send }),
		...(headers === undefined ? {} : { headers }),
	}
}
