import { isList } from "./json.ts"
import { hasControlCharacter } from "./control-characters.ts"
import { isModelPath, modelTemplate } from "./model-fields.ts"
import {
	hasExactValue,
	isSubscriptionLookup,
	subscriptionJsonMediaType,
	subscriptionPath,
	subscriptionResponseFieldPattern,
} from "./subscription-template.ts"

export function isMapping(value: unknown): value is Record<string, unknown> {
	return value !== null && typeof value === "object" && !Array.isArray(value)
}

export function subscriptionEventSelection(
	surface: {
		readonly subscribe?: unknown
		readonly types?: unknown
		readonly type_from_key?: unknown
	},
	path: string,
): ReadonlySet<string> | undefined {
	const selected = isMapping(surface.subscribe) ? surface.subscribe.event_types : undefined
	if (selected === undefined) {
		return undefined
	}
	const expected = `${path}.subscribe.event_types: expected a nonempty list of distinct delivery event names`
	if (!Array.isArray(selected) || selected.length === 0) {
		throw new Error(expected)
	}
	const keyTypes = isMapping(surface.type_from_key) ? surface.type_from_key.keys : undefined
	const available = new Set(
		Array.isArray(surface.types)
			? surface.types.flatMap((event) => (isMapping(event) ? [event.type] : []))
			: Array.isArray(keyTypes)
				? keyTypes
				: [],
	)
	const events = new Set<string>()
	for (const event of selected) {
		if (typeof event !== "string" || !available.has(event) || events.has(event)) {
			throw new Error(expected)
		}
		events.add(event)
	}
	return events
}

const referenceSurfaces = ["api", "mcp", "cli", "events", "channel", "poll"]

const serviceCategories = new Set([
	"accounting",
	"analytics",
	"authentication",
	"background-checks",
	"calendar",
	"chat",
	"ci-cd",
	"cms",
	"code-hosting",
	"commerce",
	"communications",
	"crm",
	"customer-support",
	"databases",
	"design",
	"documentation",
	"documents",
	"e-signature",
	"email",
	"error-monitoring",
	"feature-flags",
	"files",
	"forms",
	"hosting",
	"hr",
	"identity-verification",
	"incident-management",
	"infrastructure",
	"issue-tracking",
	"it-service-management",
	"marketing",
	"messaging",
	"monitoring",
	"payments",
	"productivity",
	"project-management",
	"recruiting",
	"sales",
	"scheduling",
	"social",
	"spreadsheets",
	"storage",
	"streaming",
	"video",
	"video-conferencing",
	"website-builder",
	"whiteboards",
])

const credentialTypes = new Set([
	"oauth",
	"oauth_discovered",
	"openid_connect",
	"secret",
	"client_credentials",
	"jwt_bearer",
])
const settingId = /^[a-z][a-z0-9_]*$/u
const gapCapability = /^[a-z]+(?:\.[a-z0-9_]+)+$/u
const placeholder = /\{[A-Za-z][A-Za-z0-9_.-]*\}/gu
const nonempty = (value: unknown) => typeof value === "string" && value.trim() !== ""
const bodyPath = /^[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)*$/u

export function channelFileBase(value: unknown): URL | null {
	if (
		typeof value !== "string" ||
		value.length > 512 ||
		!/^https:\/\/[a-z0-9.-]+\/(?:[A-Za-z0-9_-]+\/)+$/u.test(value) ||
		!URL.canParse(value)
	) {
		return null
	}
	const url = new URL(value)
	return url.href === value && !url.hostname.endsWith(".") ? url : null
}

function requireText(value: unknown, path: string): asserts value is string {
	if (!nonempty(value)) {
		throw new Error(`${path}: expected nonempty text`)
	}
}

function requireHttps(value: unknown, path: string) {
	if (typeof value === "string" && value.startsWith("https://") && !/\s/u.test(value)) {
		const sample = value.replaceAll(placeholder, "example.invalid")
		if (!/[{}]/u.test(sample) && URL.canParse(sample) && new URL(sample).hostname !== "") {
			return
		}
	}
	throw new Error(`${path}: expected an HTTPS URL or a balanced HTTPS template`)
}

function validSubscriptionRequestExample(
	request: unknown,
	keys: ReadonlyArray<string>,
	lookup = false,
): boolean {
	return (
		isMapping(request) &&
		hasOnlyKeys(request, ["method", "url", "headers", "body", ...keys]) &&
		typeof request.method === "string" &&
		(lookup
			? request.method === "GET" && request.body === undefined
			: /^(?:POST|PUT|PATCH|DELETE)$/u.test(request.method)) &&
		typeof request.url === "string" &&
		!/[{}\s]/u.test(request.url) &&
		resolvedHttps(request.url) &&
		(request.headers === undefined || stringMap(request.headers)) &&
		(request.body === undefined || isMapping(request.body) || typeof request.body === "string")
	)
}

function successfulStatus(value: unknown): value is number {
	return typeof value === "number" && Number.isInteger(value) && value >= 200 && value <= 299
}

function subscriptionExampleDate(value: unknown): value is string {
	return (
		typeof value === "string" &&
		/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/u.test(value) &&
		Number.isFinite(Date.parse(value)) &&
		new Date(value).toISOString() === value
	)
}

function validateSubscriptionExample(subscribe: Record<string, unknown>, path: string) {
	const example = subscribe.response_example
	if (example === undefined) {
		return
	}
	if (!isMapping(example)) {
		throw new Error(`${path}: expected a registration receipt mapping`)
	}
	requireHttps(example.source, `${path}.source`)
	if (!isMapping(example.body)) {
		throw new Error(`${path}.body: expected a response mapping`)
	}
	if (
		subscribe.response_callback_url !== undefined ||
		example.request_url !== undefined ||
		example.request !== undefined
	) {
		const raw = example.request_url
		const url = typeof raw === "string" && !raw.includes("#") ? URL.parse(raw) : null
		if (url === null || url.protocol !== "https:" || url.username !== "" || url.password !== "") {
			throw new Error(`${path}.request_url: expected the requested HTTPS callback URL`)
		}
	}
	if (
		subscribe.response_events !== undefined ||
		example.request_events !== undefined ||
		example.request !== undefined
	) {
		const events = example.request_events
		if (
			!Array.isArray(events) ||
			events.some((event) => typeof event !== "string" || !nonempty(event)) ||
			new Set(events).size !== events.length ||
			(subscribe.require_events === true && events.length === 0)
		) {
			throw new Error(`${path}.request_events: expected distinct requested event names`)
		}
	}
	const request = example.request
	if (
		request !== undefined &&
		(!isMapping(request) ||
			!validSubscriptionRequestExample(request, ["at", "inputs", "settings", "secret"]) ||
			(request.at !== undefined && !subscriptionExampleDate(request.at)) ||
			(request.inputs !== undefined && !stringMap(request.inputs)) ||
			(request.settings !== undefined && !stringMap(request.settings)) ||
			(request.secret !== undefined && !nonempty(request.secret)))
	) {
		throw new Error(`${path}.request: expected a resolved HTTPS request and its fixture inputs`)
	}
	const retrieval = example.secret_retrieval
	if (retrieval !== undefined) {
		const phase = `${path}.secret_retrieval`
		if (
			request === undefined ||
			!isMapping(subscribe.secret) ||
			subscribe.secret.retrieve === undefined ||
			!isMapping(retrieval) ||
			!hasOnlyKeys(retrieval, ["source", "request", "body", "secret"]) ||
			!isMapping(retrieval.body) ||
			!nonempty(retrieval.secret) ||
			!validSubscriptionRequestExample(retrieval.request, [], true)
		) {
			throw new Error(
				`${phase}: expected a credential-free secret lookup request and its response fixture`,
			)
		}
		requireHttps(retrieval.source, `${phase}.source`)
	}
	const activation = example.activation
	if (activation !== undefined) {
		const phase = `${path}.activation`
		if (
			request === undefined ||
			subscribe.activate === undefined ||
			!isMapping(activation) ||
			!hasOnlyKeys(activation, ["source", "request", "body", "confirmation", "verification"]) ||
			!isMapping(activation.body) ||
			!validSubscriptionRequestExample(activation.request, [])
		) {
			throw new Error(
				`${phase}: expected an exact activation request and JSON receipt for a staged registration`,
			)
		}
		requireHttps(activation.source, `${phase}.source`)
		const verification = activation.verification
		if (verification !== undefined) {
			if (
				!isMapping(subscribe.activate) ||
				subscribe.activate.get_challenge === undefined ||
				!isMapping(verification) ||
				!hasOnlyKeys(verification, ["source", "headers", "body"]) ||
				!stringMap(verification.headers) ||
				!isMapping(verification.body)
			) {
				throw new Error(
					`${phase}.verification: expected headers and a JSON reply for the activation GET`,
				)
			}
			requireHttps(verification.source, `${phase}.verification.source`)
		}
		const confirmation = activation.confirmation
		if (confirmation !== undefined) {
			if (
				!isMapping(subscribe.activate) ||
				subscribe.activate.confirm === undefined ||
				!isMapping(confirmation) ||
				!hasOnlyKeys(confirmation, ["source", "request", "acknowledgement_status"]) ||
				!successfulStatus(confirmation.acknowledgement_status) ||
				!validSubscriptionRequestExample(confirmation.request, [], true)
			) {
				throw new Error(
					`${phase}.confirmation: expected the activation acknowledgement and a follow-up GET fixture`,
				)
			}
			requireHttps(confirmation.source, `${phase}.confirmation.source`)
		}
	}
	const renewal = example.renewal
	if (renewal !== undefined) {
		const phase = `${path}.renewal`
		if (
			!isMapping(request) ||
			!subscriptionExampleDate(request.at) ||
			subscribe.renew === undefined ||
			!isMapping(renewal) ||
			!hasOnlyKeys(renewal, ["source", "at", "request", "body", "expires_at"]) ||
			!subscriptionExampleDate(renewal.at) ||
			renewal.at < request.at ||
			!isMapping(renewal.body) ||
			!validSubscriptionRequestExample(renewal.request, []) ||
			(renewal.expires_at !== null && !subscriptionExampleDate(renewal.expires_at))
		) {
			throw new Error(
				`${phase}: expected dated creation and renewal requests, a JSON receipt, and its expiry or null`,
			)
		}
		requireHttps(renewal.source, `${phase}.source`)
	}
	const deactivation = example.deactivation
	if (deactivation !== undefined) {
		const phase = `${path}.deactivation`
		if (
			request === undefined ||
			subscribe.deactivate === undefined ||
			!isMapping(deactivation) ||
			!hasOnlyKeys(deactivation, ["source", "request", "body"]) ||
			!isMapping(deactivation.body) ||
			!validSubscriptionRequestExample(deactivation.request, [])
		) {
			throw new Error(`${phase}: expected an exact deactivation request and JSON receipt`)
		}
		requireHttps(deactivation.source, `${phase}.source`)
	}
	if (
		example.cleanup_request !== undefined &&
		(request === undefined ||
			subscribe.unsubscribe === undefined ||
			!validSubscriptionRequestExample(example.cleanup_request, []))
	) {
		throw new Error(
			`${path}.cleanup_request: expected a resolved HTTPS cleanup request and a registration request fixture`,
		)
	}
	const cleanup = example.cleanup_response
	if (cleanup !== undefined) {
		const phase = `${path}.cleanup_response`
		if (
			example.cleanup_request === undefined ||
			!isMapping(cleanup) ||
			!hasOnlyKeys(cleanup, ["source", "status", "body"]) ||
			!successfulStatus(cleanup.status) ||
			(cleanup.body !== undefined &&
				(!isMapping(cleanup.body) || cleanup.status === 204 || cleanup.status === 205))
		) {
			throw new Error(`${phase}: expected a cleanup request fixture and a successful HTTP response`)
		}
		requireHttps(cleanup.source, `${phase}.source`)
	}
}

function validateTemplateValues(
	value: unknown,
	names: ReadonlySet<string>,
	path: string,
	options: {
		readonly kind?: "channel" | "subscription"
		readonly requestPath?: true
		readonly settings?: boolean
	} = {},
) {
	const kind = options.kind ?? "subscription"
	if (typeof value === "string") {
		const pattern = kind === "channel" ? /\{([^{}]+)\}/gu : /\{([A-Za-z][A-Za-z0-9_.]*)\}/gu
		for (const [, name] of value.matchAll(pattern)) {
			if (
				name !== undefined &&
				!names.has(name) &&
				!((options.requestPath || options.settings) && name.startsWith("settings."))
			) {
				throw new Error(`${path}: unavailable ${kind} value {${name}}`)
			}
		}
	} else if (value !== null && typeof value === "object") {
		for (const [key, field] of Object.entries(value)) {
			validateTemplateValues(field, names, `${path}.${key}`, {
				kind,
				...(options.settings === undefined ? {} : { settings: options.settings }),
			})
		}
	}
}

function validateSubscriptionTemplates(subscribe: Record<string, unknown>, path: string) {
	if (Array.isArray(subscribe.inputs)) {
		for (const [index, field] of subscribe.inputs.entries()) {
			if (
				isMapping(field) &&
				field.body_type !== undefined &&
				(field.body_type !== "integer" ||
					typeof field.id !== "string" ||
					["events_url", "types", "secret", "expires_at", "subscription_id"].includes(field.id))
			) {
				throw new Error(
					`${path}.inputs.${index}.body_type: expected integer on a named subscription input`,
				)
			}
		}
	}
	const inputs = Array.isArray(subscribe.inputs)
		? subscribe.inputs.flatMap((input) =>
				isMapping(input) && typeof input.id === "string" ? [input.id] : [],
			)
		: []
	const shared = subscribe.lasts_seconds === undefined ? inputs : [...inputs, "expires_at"]
	const create = new Set([...shared, "events_url", "types", "secret"])
	if (
		isMapping(subscribe.secret) &&
		(subscribe.secret.held === true || subscribe.secret.retrieve !== undefined)
	) {
		create.delete("secret")
	}
	const followUp = new Set([...shared, "subscription_id"])
	validateTemplateValues(subscribe.request, create, `${path}.request`, { requestPath: true })
	validateTemplateValues(subscribe.body, create, `${path}.body`)
	if (isMapping(subscribe.renew)) {
		validateTemplateValues(subscribe.renew.request, followUp, `${path}.renew.request`, {
			requestPath: true,
		})
		validateTemplateValues(subscribe.renew.body, followUp, `${path}.renew.body`)
	}
	if (isMapping(subscribe.activate)) {
		validateTemplateValues(subscribe.activate.request, followUp, `${path}.activate.request`, {
			requestPath: true,
		})
		validateTemplateValues(subscribe.activate.body, followUp, `${path}.activate.body`)
	}
	validateTemplateValues(subscribe.unsubscribe, followUp, `${path}.unsubscribe`, {
		requestPath: true,
	})
	validateTemplateValues(subscribe.unsubscribe_body, followUp, `${path}.unsubscribe_body`)
}

function validateCredential(credential: unknown, path: string) {
	if (
		!isMapping(credential) ||
		typeof credential.type !== "string" ||
		!credentialTypes.has(credential.type)
	) {
		throw new Error(`${path}.type: expected a recognized credential type`)
	}
	requireText(credential.label, `${path}.label`)
	if (credential.type === "secret") {
		if (!Array.isArray(credential.fields) || credential.fields.length === 0) {
			throw new Error(`${path}.fields: expected a nonempty field array`)
		}
		const fieldIds = new Set<string>()
		for (const [index, field] of credential.fields.entries()) {
			const at = `${path}.fields.${index}`
			if (!isMapping(field)) {
				throw new Error(`${at}: expected a field mapping`)
			}
			requireText(field.id, `${at}.id`)
			requireText(field.label, `${at}.label`)
			if (fieldIds.has(field.id)) {
				throw new Error(`${at}.id: duplicate credential field`)
			}
			fieldIds.add(field.id)
			if (field.secret !== undefined && typeof field.secret !== "boolean") {
				throw new Error(`${at}.secret: expected a boolean`)
			}
		}
		return
	}
	if (credential.type === "oauth") {
		requireHttps(credential.authorization_url, `${path}.authorization_url`)
		if (
			credential.client_auth !== undefined &&
			!oauthClientAuth.includes(String(credential.client_auth))
		) {
			throw new Error(`${path}.client_auth: expected ${oauthClientAuth.join(", ")}`)
		}
		if (isMapping(credential.refresh) && credential.refresh.url !== undefined) {
			requireHttps(credential.refresh.url, `${path}.refresh.url`)
		}
	}
	if (credential.type === "oauth_discovered") {
		requireHttps(credential.discover, `${path}.discover`)
	}
	if (credential.type === "openid_connect") {
		requireHttps(credential.metadata_url, `${path}.metadata_url`)
	} else if (credential.type !== "oauth_discovered" || credential.token_url !== undefined) {
		requireHttps(credential.token_url, `${path}.token_url`)
	}
	if (
		(credential.scopes !== undefined || credential.type === "jwt_bearer") &&
		(!Array.isArray(credential.scopes) ||
			(credential.type === "jwt_bearer" && credential.scopes.length === 0) ||
			credential.scopes.some((scope) => typeof scope !== "string"))
	) {
		throw new Error(`${path}.scopes: expected an array of strings`)
	}
}

function validateAccepts(accepts: unknown, path: string) {
	if (accepts === undefined) {
		return
	}
	if (!Array.isArray(accepts)) {
		throw new Error(`${path}: expected an array`)
	}
	for (const [index, acceptance] of accepts.entries()) {
		const at = `${path}.${index}`
		if (!isMapping(acceptance)) {
			throw new Error(`${at}: expected an acceptance mapping`)
		}
		requireText(acceptance.credential, `${at}.credential`)
		const { send } = acceptance
		if (send === undefined) {
			continue
		}
		validateSend(send, `${at}.send`)
	}
}

function validateSend(send: unknown, path: string) {
	if (!isMapping(send)) {
		throw new Error(`${path}: expected a send mapping`)
	}
	if (send.basic !== undefined) {
		if (!isMapping(send.basic)) {
			throw new Error(`${path}.basic: expected username and password`)
		}
		if (typeof send.basic.username !== "string") {
			throw new Error(`${path}.basic.username: expected text`)
		}
		if (typeof send.basic.password !== "string") {
			throw new Error(`${path}.basic.password: expected text`)
		}
		return
	}
	if (send.path !== undefined) {
		if (
			typeof send.path !== "string" ||
			!/^\/[^/?#.]*\{[A-Za-z0-9_]+\}[^/?#.]*$/u.test(send.path)
		) {
			throw new Error(`${path}.path: expected a single path segment with a credential placeholder`)
		}
		return
	}
	if (send.query !== undefined) {
		if (typeof send.query !== "string" || !/^[A-Za-z0-9_.~-]{1,64}$/u.test(send.query)) {
			throw new Error(`${path}.query: expected the name of one query parameter`)
		}
		if (Object.keys(send).length !== 1) {
			throw new Error(`${path}.query: expected no other placement beside the query parameter`)
		}
		return
	}
	requireText(send.header, `${path}.header`)
	if (typeof send.value !== "string") {
		throw new Error(`${path}.value: expected text`)
	}
}

function requireTolerance(value: unknown, path: string) {
	if (value !== "host" && (typeof value !== "number" || !Number.isFinite(value) || value < 0)) {
		throw new Error(`${path}: expected a nonnegative number or host`)
	}
}

function validateTimestamp(timestamp: unknown, path: string) {
	if (!isMapping(timestamp)) {
		throw new Error(`${path}: expected timestamp settings`)
	}
	if (timestamp.unit !== "s" && timestamp.unit !== "ms" && timestamp.unit !== "iso") {
		throw new Error(`${path}.unit: expected s, ms, or iso`)
	}
	requireTolerance(timestamp.tolerance_seconds, `${path}.tolerance_seconds`)
	if (timestamp.value !== undefined) {
		requireText(timestamp.value, `${path}.value`)
	}
}

function validateVerifier(verifier: unknown, path: string) {
	if (!isMapping(verifier)) {
		throw new Error(`${path}: expected a verifier mapping`)
	}
	switch (verifier.type) {
		case "hmac_sha1":
		case "hmac_sha256":
		case "hmac_sha512":
		case "ed25519":
			requireText(verifier.encoding, `${path}.encoding`)
			requireText(verifier.signed_content, `${path}.signed_content`)
			if (verifier.header === undefined) {
				requireText(verifier.body_field, `${path}.body_field`)
			} else {
				requireText(verifier.header, `${path}.header`)
				requireText(verifier.header_format, `${path}.header_format`)
			}
			break
		case "token":
			if (verifier.body_field === undefined) {
				requireText(verifier.header, `${path}.header`)
			} else {
				requireText(verifier.body_field, `${path}.body_field`)
			}
			break
		case "standard_webhooks":
			requireTolerance(verifier.tolerance_seconds, `${path}.tolerance_seconds`)
			break
		case "jwt":
		case "jws":
			for (const key of ["header", "algorithm", "issuer"]) {
				requireText(verifier[key], `${path}.${key}`)
			}
			if (verifier.type === "jwt") {
				requireText(verifier.keys, `${path}.keys`)
			}
			if (
				verifier.keys_format !== undefined &&
				(verifier.type !== "jwt" || !["jwks", "x509"].includes(String(verifier.keys_format)))
			) {
				throw new Error(`${path}.keys_format: expected jwks or x509`)
			}
			if (!isMapping(verifier.claims)) {
				throw new Error(`${path}.claims: expected a mapping`)
			}
			if (
				verifier.address_claims !== undefined &&
				(!isMapping(verifier.address_claims) ||
					Object.entries(verifier.address_claims).some(
						([name, value]) =>
							typeof value !== "string" ||
							!/^\{body\.[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)*\}$/u.test(value) ||
							(isMapping(verifier.claims) && Object.hasOwn(verifier.claims, name)),
					))
			) {
				throw new Error(`${path}.address_claims: expected claims compared with body fields`)
			}
			if (
				verifier.audience !== undefined &&
				(typeof verifier.audience !== "string" ||
					!/^\{credential\.[A-Za-z0-9_-]+\}$/u.test(verifier.audience))
			) {
				throw new Error(`${path}.audience: expected a credential reference`)
			}
			break
		default:
			throw new Error(`${path}.type: expected a recognized verifier`)
	}
	if (verifier.timestamp !== undefined) {
		validateTimestamp(verifier.timestamp, `${path}.timestamp`)
	}
	if (
		verifier.signing_id !== undefined &&
		(typeof verifier.type !== "string" ||
			!verifier.type.startsWith("hmac_") ||
			typeof verifier.signing_id !== "string" ||
			!/^\{header\.[a-z0-9_-]+\}$/iu.test(verifier.signing_id))
	) {
		throw new Error(`${path}.signing_id: expected a header reference for an HMAC verifier`)
	}
}

function jsonField(value: unknown): value is string {
	return typeof value === "string" && bodyPath.test(value)
}

function subscriptionEventRecords(value: unknown): boolean {
	return (
		isMapping(value) &&
		Object.keys(value).length === 1 &&
		typeof value.item_field === "string" &&
		/^(?!(?:constructor|prototype)$)[A-Za-z][A-Za-z0-9_-]{0,127}$/u.test(value.item_field)
	)
}

function requireJsonField(value: unknown, path: string) {
	if (!jsonField(value)) {
		throw new Error(`${path}: expected a JSON field path`)
	}
}

function validateJsonConditions(conditions: unknown, path: string) {
	if (
		conditions !== undefined &&
		(!isMapping(conditions) ||
			Object.entries(conditions).some(
				([field, value]) =>
					!bodyPath.test(field) ||
					(value !== null && !["boolean", "number", "string"].includes(typeof value)),
			))
	) {
		throw new Error(`${path}: expected JSON field paths and scalar values`)
	}
}

const positiveCount = (value: unknown, most: number) =>
	typeof value === "number" && Number.isSafeInteger(value) && value >= 1 && value <= most

function containsActions(value: unknown): boolean {
	if (value === "{actions}") {
		return true
	}
	return value !== null && typeof value === "object" && Object.values(value).some(containsActions)
}

const fixedSpaceStart = (value: unknown) =>
	typeof value === "string" && /^[A-Za-z0-9_.~/-]{1,64}$/u.test(value)

function validateChannelActions(actions: unknown, path: string) {
	if (
		!isMapping(actions) ||
		!positiveCount(actions.max_actions, 100) ||
		!positiveCount(actions.max_label, 1000) ||
		!positiveCount(actions.max_id, 4096) ||
		(actions.max_text !== undefined && !positiveCount(actions.max_text, 100_000))
	) {
		throw new Error(`${path}: expected limits for actions, labels, ids and text`)
	}
	const post = actions.post
	if (
		!isMapping(post) ||
		!nonempty(post.credential) ||
		!/^(?:POST|PUT|PATCH) \//u.test(String(post.request)) ||
		!isMapping(post.body) ||
		!containsActions(post.body) ||
		!isMapping(post.button) ||
		(post.layout !== undefined && post.layout !== "rows") ||
		(post.id_after !== undefined && !nonempty(post.id_after))
	) {
		throw new Error(`${path}.post: expected a write whose body places {actions} and a button`)
	}
	validateTemplateValues(
		post.button,
		new Set(["action.id", "action.label"]),
		`${path}.post.button`,
		{
			kind: "channel",
		},
	)
	if (!JSON.stringify(post.button).includes("{action.id}")) {
		throw new Error(`${path}.post.button: expected the action id`)
	}
	if (
		post.styles !== undefined &&
		(!isMapping(post.styles) ||
			Object.entries(post.styles).some(
				([style, fields]) =>
					!["default", "primary", "danger"].includes(style) || !isMapping(fields),
			))
	) {
		throw new Error(`${path}.post.styles: expected fields for default, primary or danger`)
	}
	const update = actions.update
	if (
		update !== undefined &&
		(!isMapping(update) ||
			!nonempty(update.credential) ||
			!/^(?:POST|PUT|PATCH) \//u.test(String(update.request)) ||
			!isMapping(update.body) ||
			!(
				JSON.stringify(update).includes("{message}") ||
				String(update.request).endsWith("/{address.thread}/messages/@original")
			))
	) {
		throw new Error(`${path}.update: expected a write that names {message} or the pressed message`)
	}
	if (!Array.isArray(actions.receive)) {
		throw new Error(`${path}.receive: expected press rules`)
	}
	for (const [index, rule] of actions.receive.entries()) {
		const at = `${path}.receive.${index}`
		if (
			!isMapping(rule) ||
			(rule.kind !== "direct" && rule.kind !== "shared") ||
			(rule.event !== undefined && typeof rule.event !== "string") ||
			(rule.each !== undefined && !nonempty(rule.each)) ||
			(rule.decode !== undefined && !jsonField(rule.decode)) ||
			(rule.message_after !== undefined && !nonempty(rule.message_after)) ||
			(rule.space_starts_with !== undefined && !fixedSpaceStart(rule.space_starts_with)) ||
			(rule.acknowledge !== undefined && !isMapping(rule.acknowledge)) ||
			(rule.thread !== undefined &&
				(!Array.isArray(rule.thread) || !rule.thread.every((part) => nonempty(part))))
		) {
			throw new Error(`${at}: expected a press rule`)
		}
		for (const field of ["space", "id", "sender", "action"]) {
			requireText(rule[field], `${at}.${field}`)
		}
		validateJsonConditions(
			isMapping(rule.when)
				? Object.fromEntries(
						Object.entries(rule.when).map(([key, value]) => [
							key.replaceAll(/^\{|\}$/gu, ""),
							value,
						]),
					)
				: rule.when,
			`${at}.when`,
		)
	}
}

function validateChannelManifest(surface: Record<string, unknown>, path: string) {
	const manifest = surface.manifest
	if (manifest !== undefined) {
		if (
			!isMapping(manifest) ||
			manifest.format !== "json" ||
			!isMapping(manifest.body) ||
			!jsonField(manifest.scopes) ||
			!jsonField(manifest.events) ||
			(manifest.actions !== undefined &&
				(!jsonField(manifest.actions) || !isMapping(manifest.actions_body))) ||
			(manifest.create_url !== undefined &&
				URL.parse(String(manifest.create_url))?.protocol !== "https:")
		) {
			throw new Error(`${path}.manifest: expected a JSON manifest body and where its lists go`)
		}
		validateTemplateValues(
			manifest.body,
			new Set(["name", "events_url"]),
			`${path}.manifest.body`,
			{
				kind: "channel",
			},
		)
	}
	for (const [index, rule] of (Array.isArray(surface.messages) ? surface.messages : []).entries()) {
		const event = isMapping(rule) ? rule.manifest : undefined
		if (
			event !== undefined &&
			(!isMapping(event) ||
				!nonempty(event.event) ||
				!Array.isArray(event.scopes) ||
				!event.scopes.every((scope: unknown) => nonempty(scope)))
		) {
			throw new Error(`${path}.messages.${index}.manifest: expected an event and its scopes`)
		}
	}
}

function validateSetupSteps(setup: unknown, registers: boolean, path: string) {
	if (setup === undefined) {
		return
	}
	if (!Array.isArray(setup) || setup.length === 0) {
		throw new Error(`${path}: expected a list of steps`)
	}
	for (const [index, step] of setup.entries()) {
		if (nonempty(step)) {
			continue
		}
		const at = `${path}.${index}`
		if (
			!isMapping(step) ||
			!hasOnlyKeys(step, ["text", "when"]) ||
			typeof step.text !== "string" ||
			step.text.trim() === ""
		) {
			throw new Error(`${at}: expected a step's text, or a mapping of text and when`)
		}
		if (step.when !== "always") {
			throw new Error(`${at}.when: expected always; a step written as text is manual`)
		}
		if (!registers) {
			throw new Error(`${at}.when: always needs a subscribe request that registers the address`)
		}
		if (step.text.includes("{events_url}")) {
			throw new Error(`${at}: a step naming {events_url} is manual, since registration sets it`)
		}
	}
}

function validateSubscriptionReceiptConditions(conditions: unknown, path: string) {
	if (
		!isMapping(conditions) ||
		Object.entries(conditions).some(
			([field, value]) =>
				!bodyPath.test(field) ||
				(!["boolean", "number", "string"].includes(typeof value) &&
					!(Array.isArray(value) && value.length === 0)),
		)
	) {
		throw new Error(`${path}: expected JSON field paths and scalar values or empty lists`)
	}
}

function validateSubscriptionSecretLookup(subscribe: Record<string, unknown>, path: string) {
	const secret = subscribe.secret
	if (!isMapping(secret) || secret.retrieve === undefined) {
		return
	}
	const lookup = secret.retrieve
	const idField =
		typeof subscribe.id === "string"
			? subscriptionResponseFieldPattern.exec(subscribe.id)?.[1]
			: undefined
	if (
		!isMapping(lookup) ||
		!hasOnlyKeys(lookup, ["request", "field", "expect"]) ||
		!isSubscriptionLookup(lookup.request) ||
		subscriptionPath(subscribe.request) === undefined ||
		!jsonField(idField) ||
		secret.from_response !== undefined ||
		secret.generate !== undefined ||
		secret.held !== undefined
	) {
		throw new Error(
			`${path}: expected a registration ID and an exclusive GET lookup by an entire subscription_id segment`,
		)
	}
	validateTemplateValues(lookup.request, new Set(["subscription_id"]), `${path}.request`, {
		requestPath: true,
	})
	requireJsonField(lookup.field, `${path}.field`)
	if (lookup.expect !== undefined) {
		validateSubscriptionReceiptConditions(lookup.expect, `${path}.expect`)
	}
}

function validateSubscriptionDeactivation(subscribe: Record<string, unknown>, path: string) {
	const rule = subscribe.deactivate
	if (rule === undefined) {
		return
	}
	if (
		!isMapping(rule) ||
		!hasOnlyKeys(rule, ["request", "response_id", "expect"]) ||
		typeof rule.request !== "string" ||
		rule.request.startsWith("DELETE ") ||
		!subscriptionPath(rule.request)?.includes("{subscription_id}") ||
		!subscriptionPath(subscribe.unsubscribe)?.includes("{subscription_id}") ||
		!isMapping(rule.expect) ||
		Object.keys(rule.expect).length === 0
	) {
		throw new Error(
			`${path}: expected a mutation and subsequent removal of the same subscription ID with receipt conditions`,
		)
	}
	validateTemplateValues(rule.request, new Set(["subscription_id"]), `${path}.request`, {
		requestPath: true,
	})
	requireJsonField(rule.response_id, `${path}.response_id`)
	validateSubscriptionReceiptConditions(rule.expect, `${path}.expect`)
}

function validateSubscriptionActivation(subscribe: Record<string, unknown>, path: string) {
	const activate = subscribe.activate
	if (activate === undefined) {
		return
	}
	const removalPath = subscriptionPath(subscribe.unsubscribe)
	if (
		!isMapping(activate) ||
		subscriptionPath(subscribe.request) === undefined ||
		removalPath === undefined ||
		(!removalPath.includes("{subscription_id}") &&
			!hasExactValue(subscribe.unsubscribe_body, "{subscription_id}")) ||
		typeof subscribe.id !== "string" ||
		!/^\{[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)*\}$/u.test(subscribe.id)
	) {
		throw new Error(
			`${path}: expected a registration with a response ID and removal by subscription ID`,
		)
	}
	if (
		typeof activate.request !== "string" ||
		activate.request.startsWith("DELETE ") ||
		!subscriptionPath(activate.request)?.includes("{subscription_id}")
	) {
		throw new Error(`${path}.request: expected a mutation for an entire subscription_id segment`)
	}
	requireJsonField(subscribe.response_callback_url, `${path}.create_callback_url`)
	if (activate.body !== undefined && !isMapping(activate.body)) {
		throw new Error(`${path}.body: expected a JSON object`)
	}
	requireJsonField(activate.response_id, `${path}.response_id`)
	if (activate.response_callback_url !== undefined) {
		requireJsonField(activate.response_callback_url, `${path}.response_callback_url`)
	}
	for (const name of ["create_expect", "expect"]) {
		const conditions = activate[name]
		if (!isMapping(conditions) || Object.keys(conditions).length === 0) {
			throw new Error(`${path}.${name}: expected explicit receipt conditions`)
		}
		validateSubscriptionReceiptConditions(conditions, `${path}.${name}`)
	}
	const mediaType = activate.request_media_type
	if (
		mediaType !== undefined &&
		(typeof mediaType !== "string" ||
			!subscriptionJsonMediaType.test(mediaType) ||
			!isMapping(activate.body))
	) {
		throw new Error(
			`${path}.request_media_type: expected a JSON media type for the activation body`,
		)
	}
	const confirm = activate.confirm
	if (confirm !== undefined) {
		if (
			!isMapping(confirm) ||
			!hasOnlyKeys(confirm, ["request", "acknowledgement_status"]) ||
			!isSubscriptionLookup(confirm.request) ||
			!successfulStatus(confirm.acknowledgement_status)
		) {
			throw new Error(
				`${path}.confirm: expected a success status and a GET for the entire subscription_id segment`,
			)
		}
		requireJsonField(activate.response_callback_url, `${path}.response_callback_url`)
		validateTemplateValues(
			confirm.request,
			new Set(["subscription_id"]),
			`${path}.confirm.request`,
			{ requestPath: true },
		)
	}
	const getChallenge = activate.get_challenge
	if (getChallenge !== undefined) {
		if (
			!isMapping(getChallenge) ||
			!hasOnlyKeys(getChallenge, ["header", "auth_header", "reply_field"]) ||
			activate.challenge !== undefined ||
			!isMapping(subscribe.secret) ||
			!subscribe.secret.generate ||
			typeof getChallenge.header !== "string" ||
			!/^[a-z][a-z0-9-]{0,63}$/iu.test(getChallenge.header) ||
			typeof getChallenge.auth_header !== "string" ||
			!/^[a-z][a-z0-9-]{0,63}$/iu.test(getChallenge.auth_header) ||
			getChallenge.auth_header.toLowerCase() === getChallenge.header.toLowerCase() ||
			typeof getChallenge.reply_field !== "string" ||
			!settingId.test(getChallenge.reply_field)
		) {
			throw new Error(
				`${path}.get_challenge: expected separate challenge and authentication headers and a supplied secret`,
			)
		}
	}
	const challenge = activate.challenge
	if (
		challenge !== undefined &&
		(!isMapping(challenge) ||
			typeof challenge.header !== "string" ||
			!/^[a-z][a-z0-9-]{0,63}$/iu.test(challenge.header) ||
			![challenge.value_field, challenge.id_field, challenge.reply_field].every(
				(field) => typeof field === "string" && /^[a-z][a-z0-9_]{0,63}$/iu.test(field),
			) ||
			challenge.value_field === challenge.id_field)
	) {
		throw new Error(
			`${path}.challenge: expected a header and distinct top-level challenge and ID fields with a reply field`,
		)
	}
}

function validateChannelResourceRegistration(
	registration: unknown,
	inputs: ReadonlyArray<string>,
	path: string,
) {
	if (
		!isMapping(registration) ||
		!hasOnlyKeys(registration, [
			"collection",
			"resource",
			"min_lifetime_seconds",
			"max_lifetime_seconds",
			"validation_query",
			"create",
			"renew",
			"receipt",
			"lifecycle",
			"list",
			"setup",
		]) ||
		typeof registration.collection !== "string" ||
		!/^(?:\/[a-z0-9][a-z0-9_.-]*)+$/iu.test(registration.collection) ||
		typeof registration.resource !== "string" ||
		!/^(?:\/(?:[a-z0-9][a-z0-9_.-]*|\{[a-z][a-z0-9_]*\}))+$/iu.test(registration.resource) ||
		JSON.stringify(
			Array.from(
				registration.resource.matchAll(/\{([a-z][a-z0-9_]*)\}/gu),
				(match) => match[1] ?? "",
			).sort((a, b) => (a < b ? -1 : a > b ? 1 : 0)),
		) !== JSON.stringify(inputs) ||
		typeof registration.max_lifetime_seconds !== "number" ||
		!Number.isSafeInteger(registration.max_lifetime_seconds) ||
		typeof registration.min_lifetime_seconds !== "number" ||
		!Number.isSafeInteger(registration.min_lifetime_seconds) ||
		registration.min_lifetime_seconds <= 0 ||
		registration.min_lifetime_seconds > registration.max_lifetime_seconds ||
		registration.max_lifetime_seconds > 31_536_000 ||
		typeof registration.validation_query !== "string" ||
		!/^[a-z][a-z0-9_-]{0,63}$/iu.test(registration.validation_query)
	) {
		throw new Error(
			`${path}: expected a fixed collection, scoped resource, lifetime and validation query`,
		)
	}

	const setup = registration.setup
	if (
		setup !== undefined &&
		(!isMapping(setup) ||
			!hasOnlyKeys(setup, ["tenant_label", "input_labels"]) ||
			!nonempty(setup.tenant_label) ||
			!isMapping(setup.input_labels) ||
			JSON.stringify(Object.keys(setup.input_labels).sort()) !== JSON.stringify(inputs) ||
			!Object.values(setup.input_labels).every((label) => nonempty(label)))
	) {
		throw new Error(`${path}.setup: expected labels for the tenant and every resource input`)
	}

	const list = registration.list
	if (list !== undefined) {
		if (
			!isMapping(list) ||
			!hasOnlyKeys(list, ["items", "next_link", "cursor_query"]) ||
			typeof list.next_link !== "string" ||
			!/^[a-z@][a-z0-9_.-]{0,63}$/iu.test(list.next_link) ||
			list.next_link === list.items ||
			!Array.isArray(list.cursor_query) ||
			list.cursor_query.length === 0 ||
			new Set(list.cursor_query).size !== list.cursor_query.length ||
			list.cursor_query.some(
				(key) => typeof key !== "string" || !/^\$?[a-z][a-z0-9_]{0,63}$/u.test(key),
			)
		) {
			throw new Error(`${path}.list: expected a collection envelope and declared cursor keys`)
		}
		requireJsonField(list.items, `${path}.list.items`)
	}

	const createValues = ["resource", "callback", "lifecycle_callback", "expires_at", "secret"]
	if (
		!isMapping(registration.create) ||
		!createValues.every((key) => hasExactValue(registration.create, `{${key}}`)) ||
		!isMapping(registration.renew) ||
		!hasExactValue(registration.renew, "{expires_at}")
	) {
		throw new Error(`${path}: expected all registration values in create and an expiry in renew`)
	}
	validateTemplateValues(registration.create, new Set(createValues), `${path}.create`)
	validateTemplateValues(registration.renew, new Set(["expires_at"]), `${path}.renew`)

	const { receipt, lifecycle } = registration
	const fields = [
		"id",
		"resource",
		"callback",
		"lifecycle_callback",
		"creator",
		"expires_at",
		"token",
	]
	if (
		!isMapping(receipt) ||
		!hasOnlyKeys(receipt, [...fields, "when"]) ||
		new Set(fields.map((field) => receipt[field])).size !== fields.length ||
		!isMapping(receipt.when) ||
		Object.keys(receipt.when).length === 0
	) {
		throw new Error(`${path}.receipt: expected distinct JSON field paths and receipt conditions`)
	}
	for (const field of fields) {
		requireJsonField(receipt[field], `${path}.receipt.${field}`)
	}
	validateJsonConditions(receipt.when, `${path}.receipt.when`)
	if (
		!isMapping(lifecycle) ||
		!hasOnlyKeys(lifecycle, ["event", "actions"]) ||
		!isMapping(lifecycle.actions) ||
		Object.keys(lifecycle.actions).length === 0 ||
		Object.entries(lifecycle.actions).some(
			([key, action]) =>
				!/^[a-z][a-z0-9_-]{0,63}$/iu.test(key) ||
				!["renew", "recreate", "resync"].some((value) => action === value),
		)
	) {
		throw new Error(`${path}.lifecycle: expected an event field and supported maintenance actions`)
	}
	requireJsonField(lifecycle.event, `${path}.lifecycle.event`)
}

function templateFields(value: string) {
	return Array.from(value.matchAll(/\{([a-z][a-z0-9_]*)\}/gu), (match) => match[1] ?? "").sort(
		(a, b) => (a < b ? -1 : a > b ? 1 : 0),
	)
}

function validateChannelResourceNotification(rule: unknown, path: string) {
	if (
		!isMapping(rule) ||
		!hasOnlyKeys(rule, [
			"base_url",
			"credential",
			"inputs",
			"id_pattern",
			"request",
			"resource_template",
			"notification",
			"response",
			"reply",
			"registration",
			"examples",
		]) ||
		typeof rule.base_url !== "string" ||
		!/^https:\/\/[a-z0-9-]+(?:[.][a-z0-9-]+)+$/iu.test(rule.base_url) ||
		!nonempty(rule.credential) ||
		!isMapping(rule.inputs) ||
		Object.keys(rule.inputs).length === 0 ||
		Object.keys(rule.inputs).length > 8 ||
		Object.keys(rule.inputs).some((key) => key === "id" || !/^[a-z][a-z0-9_]*$/u.test(key))
	) {
		throw new Error(`${path}: expected a fixed HTTPS API origin, a credential and scoped inputs`)
	}
	for (const pattern of [...Object.values(rule.inputs), rule.id_pattern]) {
		if (
			typeof pattern !== "string" ||
			pattern.length > 128 ||
			!pattern.startsWith("^") ||
			!pattern.endsWith("$")
		) {
			throw new Error(`${path}: expected bounded anchored coordinate patterns`)
		}
		new RegExp(pattern, "u")
	}
	const names = [...Object.keys(rule.inputs), "id"].sort()
	const expected = (value: string) =>
		JSON.stringify(templateFields(value)) === JSON.stringify(names)
	if (
		typeof rule.request !== "string" ||
		!/^(?:\/(?:[a-z0-9][a-z0-9_.-]*|\{[a-z][a-z0-9_]*\}))+$/iu.test(rule.request) ||
		!rule.request.endsWith("/{id}") ||
		!expected(rule.request) ||
		typeof rule.resource_template !== "string" ||
		!/^[a-z0-9()'{}_./-]+$/iu.test(rule.resource_template) ||
		!expected(rule.resource_template)
	) {
		throw new Error(`${path}: expected scoped lookup and notification resource templates`)
	}
	const { notification, response } = rule
	if (
		!isMapping(notification) ||
		!hasOnlyKeys(notification, [
			"items",
			"token",
			"token_max_length",
			"subscription",
			"tenant",
			"resource",
			"id",
			"when",
		]) ||
		typeof notification.token_max_length !== "number" ||
		!Number.isSafeInteger(notification.token_max_length) ||
		notification.token_max_length < 1 ||
		notification.token_max_length > 512 ||
		!isMapping(response) ||
		!hasOnlyKeys(response, [
			"inputs",
			"id",
			"sender",
			"text",
			"content_format",
			"occurred_at",
			"when",
		]) ||
		!isMapping(response.inputs) ||
		JSON.stringify([...Object.keys(response.inputs), "id"].sort()) !== JSON.stringify(names)
	) {
		throw new Error(`${path}: expected notification rows and a receipt with every scoped input`)
	}
	for (const [group, entry, paths] of [
		["notification", notification, ["items", "token", "subscription", "tenant", "resource", "id"]],
		["response", response, ["id", "sender", "text", "content_format", "occurred_at"]],
	] as const) {
		if (
			new Set(paths.map((field) => entry[field])).size !== paths.length ||
			!isMapping(entry.when) ||
			Object.keys(entry.when).length === 0
		) {
			throw new Error(`${path}.${group}: expected distinct JSON field paths and conditions`)
		}
		for (const field of paths) {
			requireJsonField(entry[field], `${path}.${group}.${field}`)
		}
		validateJsonConditions(entry.when, `${path}.${group}.when`)
	}
	for (const [key, field] of Object.entries(response.inputs)) {
		requireJsonField(field, `${path}.response.inputs.${key}`)
	}
	if (rule.registration !== undefined) {
		validateChannelResourceRegistration(
			rule.registration,
			names.filter((name) => name !== "id"),
			`${path}.registration`,
		)
	}
	if (rule.examples !== undefined) {
		const at = `${path}.examples`
		if (!Array.isArray(rule.examples) || rule.examples.length === 0) {
			throw new Error(`${at}: expected at least one documented resource example`)
		}
		for (const [index, example] of rule.examples.entries()) {
			const item = `${at}.${index}`
			if (
				!isMapping(example) ||
				!hasOnlyKeys(example, [
					"from",
					"inputs",
					"tenant",
					"subscription",
					"secret",
					"notification",
					"response",
					"expected",
				]) ||
				!isMapping(example.inputs) ||
				JSON.stringify([...Object.keys(example.inputs), "id"].sort()) !== JSON.stringify(names) ||
				Object.values(example.inputs).some((value) => !nonempty(value)) ||
				!isMapping(example.notification) ||
				!isMapping(example.response) ||
				!isMapping(example.expected) ||
				!hasOnlyKeys(example.expected, [
					"url",
					"id",
					"sender",
					"content",
					"format",
					"occurred_at",
				]) ||
				(example.expected.format !== "text" && example.expected.format !== "html") ||
				typeof example.expected.occurred_at !== "string" ||
				!Number.isFinite(Date.parse(example.expected.occurred_at))
			) {
				throw new Error(
					`${item}: expected scoped coordinates, notification, response and projected message`,
				)
			}
			requireHttps(example.from, `${item}.from`)
			requireHttps(example.expected.url, `${item}.expected.url`)
			for (const field of ["tenant", "subscription", "secret"]) {
				requireText(example[field], `${item}.${field}`)
			}
			for (const field of ["id", "sender", "content"]) {
				requireText(example.expected[field], `${item}.expected.${field}`)
			}
		}
	}
	const { reply } = rule
	if (reply !== undefined) {
		const at = `${path}.reply`
		if (
			!isMapping(reply) ||
			!hasOnlyKeys(reply, ["suffix", "body", "id", "parent", "sender", "tenant", "identity"]) ||
			typeof reply.suffix !== "string" ||
			!/^\/[a-z][a-z0-9_-]*$/iu.test(reply.suffix) ||
			!isMapping(reply.body) ||
			!hasExactValue(reply.body, "{text}") ||
			!isMapping(reply.identity) ||
			!hasOnlyKeys(reply.identity, ["request", "id"]) ||
			typeof reply.identity.request !== "string" ||
			!/^(?:\/[a-z0-9][a-z0-9_.-]*)+$/iu.test(reply.identity.request)
		) {
			throw new Error(`${at}: expected a fixed identity read and a scoped reply body and suffix`)
		}
		for (const field of ["id", "parent", "sender", "tenant"]) {
			requireJsonField(reply[field], `${at}.${field}`)
		}
		requireJsonField(reply.identity.id, `${at}.identity.id`)
	}
}

function validateFormMessageLookup(lookup: unknown, path: string) {
	if (
		!isMapping(lookup) ||
		!hasOnlyKeys(lookup, [
			"request",
			"credential",
			"form_id",
			"id_pattern",
			"account_pattern",
			"address_pattern",
			"response",
			"transport",
		]) ||
		typeof lookup.request !== "string" ||
		!/^GET (?:\/[a-z0-9_-][a-z0-9_.-]*|\/\{account\}|\/\{resource_id\}(?:\.[a-z0-9]+)?)+$/iu.test(
			lookup.request,
		) ||
		lookup.request.split("{account}").length !== 2 ||
		lookup.request.split("{resource_id}").length !== 2 ||
		!nonempty(lookup.credential) ||
		typeof lookup.form_id !== "string" ||
		!/^[a-z][a-z0-9_.-]{0,127}$/iu.test(lookup.form_id)
	) {
		throw new Error(
			`${path}: expected a credentialed GET using the account and one form resource ID`,
		)
	}
	for (const key of ["id_pattern", "account_pattern", "address_pattern"]) {
		const pattern = lookup[key]
		if (
			typeof pattern !== "string" ||
			pattern.length > 128 ||
			!pattern.startsWith("^") ||
			!pattern.endsWith("$")
		) {
			throw new Error(`${path}.${key}: expected a bounded anchored pattern`)
		}
		new RegExp(pattern, "u")
	}
	const response = lookup.response
	const fields = ["id", "account", "recipient", "sender", "text", "occurred_at"]
	if (
		!isMapping(response) ||
		!hasOnlyKeys(response, [...fields, "timestamp_format", "when"]) ||
		new Set(fields.map((field) => response[field])).size !== fields.length ||
		response.timestamp_format !== "rfc2822_utc" ||
		!isMapping(response.when) ||
		Object.keys(response.when).length === 0
	) {
		throw new Error(
			`${path}.response: expected distinct JSON fields, a UTC timestamp and conditions`,
		)
	}
	for (const field of fields) {
		requireJsonField(response[field], `${path}.response.${field}`)
	}
	validateJsonConditions(response.when, `${path}.response.when`)
}

function validateFormMessageTransport(transport: unknown, reply: unknown, path: string) {
	const installation = isMapping(transport) ? transport.installation : undefined
	const ack = isMapping(transport) ? transport.acknowledge : undefined
	const setup = isMapping(transport) ? transport.setup : undefined
	if (
		setup !== undefined &&
		(!isMapping(setup) ||
			!hasOnlyKeys(setup, ["account_label", "secret_label"]) ||
			!nonempty(setup.account_label) ||
			!nonempty(setup.secret_label))
	) {
		throw new Error(`${path}.setup: expected account and signing key field labels`)
	}
	if (
		!isMapping(transport) ||
		!isMapping(installation) ||
		!isMapping(installation.when) ||
		Object.keys(installation.when).length === 0 ||
		typeof installation.request !== "string" ||
		!/^GET (?:\/[a-z0-9_][a-z0-9_.-]*|\/\{account\})+$/iu.test(installation.request) ||
		installation.request.split("{account}").length !== 2 ||
		typeof installation.recipient_parameter !== "string" ||
		!/^[a-z][a-z0-9_]*$/iu.test(installation.recipient_parameter) ||
		!isMapping(ack) ||
		typeof ack.content_type !== "string" ||
		!/^[a-z]+\/[a-z0-9+.-]+$/iu.test(ack.content_type) ||
		typeof ack.body !== "string" ||
		ack.body.length > 1024 ||
		typeof transport.reply_max_characters !== "number" ||
		!Number.isSafeInteger(transport.reply_max_characters) ||
		transport.reply_max_characters <= 0 ||
		!isMapping(reply) ||
		typeof reply.request !== "string" ||
		!/^POST (?:\/[a-z0-9_][a-z0-9_.-]*|\/\{account\})+$/iu.test(reply.request) ||
		reply.request.split("{account}").length !== 2 ||
		!isMapping(reply.body) ||
		Object.keys(reply.body).length !== 3 ||
		!hasExactValue(reply.body, "{address.space}") ||
		!hasExactValue(reply.body, "{address.route}") ||
		!hasExactValue(reply.body, "{text}")
	) {
		throw new Error(
			`${path}: expected a scoped installation read, fixed acknowledgement and addressed reply`,
		)
	}
	for (const field of ["items", "next", "account", "recipient"]) {
		requireJsonField(installation[field], `${path}.installation.${field}`)
	}
	validateJsonConditions(installation.when, `${path}.installation.when`)
}

function validateChannelFiles(files: unknown, path: string) {
	if (!isMapping(files)) {
		throw new Error(`${path}: expected a file mapping`)
	}
	for (const name of ["items", "id", "name", "media_type", "size"]) {
		const field = files[name]
		if (field === undefined && name !== "items" && name !== "id") {
			continue
		}
		requireJsonField(field, `${path}.${name}`)
	}
	if (
		!Array.isArray(files.url) ||
		files.url.length < 1 ||
		files.url.length > 4 ||
		!files.url.every(jsonField)
	) {
		throw new Error(`${path}.url: expected one to four JSON field paths`)
	}
	if (channelFileBase(files.base_url) === null) {
		throw new Error(
			`${path}.base_url: expected a fixed HTTPS address with a non-root path ending in /`,
		)
	}
	requireText(files.credential, `${path}.credential`)
	if (
		files.scopes !== undefined &&
		(!Array.isArray(files.scopes) ||
			files.scopes.length === 0 ||
			files.scopes.some(
				(scope) => typeof scope !== "string" || !/^[A-Za-z0-9._:-]{1,128}$/u.test(scope),
			))
	) {
		throw new Error(`${path}.scopes: expected an array of scope names`)
	}
	for (const name of ["when", "skip_when", "skip_delivery_when"]) {
		validateJsonConditions(files[name], `${path}.${name}`)
	}
}

function validateInstallation(installation: Record<string, unknown>, path: string) {
	requireJsonField(installation.team, `${path}.team`)
	requireJsonField(installation.bot_user, `${path}.bot_user`)
	validateJsonConditions(installation.when, `${path}.when`)
	validateJsonConditions(installation.when_present, `${path}.when_present`)
}

function validateChannelAdmission(admission: unknown, path: string) {
	if (!isMapping(admission) || !isMapping(admission.installation)) {
		throw new Error(`${path}: expected an admission mapping with an installation`)
	}
	for (const field of ["application", "message", "parent"]) {
		requireJsonField(admission[field], `${path}.${field}`)
	}
	if (
		admission.account_fields !== undefined &&
		(!Array.isArray(admission.account_fields) || !admission.account_fields.every(jsonField))
	) {
		throw new Error(`${path}.account_fields: expected an array of JSON field paths`)
	}
	validateJsonConditions(admission.when, `${path}.when`)
	validateJsonConditions(admission.when_present, `${path}.when_present`)
	validateInstallation(admission.installation, `${path}.installation`)
	requireJsonField(admission.installation.items, `${path}.installation.items`)
}

function messageField(value: unknown, source: "body" | "item"): boolean {
	const prefix = `{${source}.`
	return (
		typeof value === "string" &&
		value.startsWith(prefix) &&
		value.endsWith("}") &&
		jsonField(value.slice(prefix.length, -1))
	)
}

const stringMap = (value: unknown) =>
	isMapping(value) && Object.values(value).every((item) => typeof item === "string")

function resolvedHttps(value: unknown): boolean {
	const url = typeof value === "string" ? URL.parse(value) : null
	return url?.protocol === "https:" && url.username === "" && url.password === "" && url.hash === ""
}

function hasOnlyKeys(value: Record<string, unknown>, keys: ReadonlyArray<string>): boolean {
	return Object.keys(value).every((key) => keys.includes(key))
}

function validateApiActionExamples(examples: unknown, path: string) {
	if (examples === undefined) {
		return
	}
	if (!Array.isArray(examples) || examples.length === 0) {
		throw new Error(`${path}: expected action examples`)
	}
	for (const [index, example] of examples.entries()) {
		const at = `${path}.${index}`
		if (!isMapping(example) || !isMapping(example.input)) {
			throw new Error(`${at}.input: expected a JSON object`)
		}
		if (
			!hasOnlyKeys(example, [
				"source",
				"input",
				"settings",
				"request",
				"rejected_inputs",
				"operation",
			])
		) {
			throw new Error(`${at}: unexpected action example field`)
		}
		if (example.source !== undefined) {
			requireHttps(example.source, `${at}.source`)
		}
		const { request, settings, rejected_inputs, operation } = example
		if (settings !== undefined && !stringMap(settings)) {
			throw new Error(`${at}.settings: expected string settings`)
		}
		if (
			!isMapping(request) ||
			!hasOnlyKeys(request, ["url", "method", "headers", "body"]) ||
			typeof request.method !== "string" ||
			!/^(?:GET|HEAD|OPTIONS|POST|PUT|PATCH|DELETE)$/u.test(request.method) ||
			!resolvedHttps(request.url) ||
			(request.headers !== undefined && !stringMap(request.headers)) ||
			(request.body !== undefined &&
				(request.method === "GET" ||
					request.method === "HEAD" ||
					(!isMapping(request.body) && typeof request.body !== "string")))
		) {
			throw new Error(`${at}.request: expected a resolved HTTPS request`)
		}
		if (
			rejected_inputs !== undefined &&
			(!Array.isArray(rejected_inputs) || !rejected_inputs.every(isMapping))
		) {
			throw new Error(`${at}.rejected_inputs: expected JSON input objects`)
		}
		if (
			operation !== undefined &&
			(!isMapping(operation) ||
				!hasOnlyKeys(operation, ["path", "status", "media_type"]) ||
				typeof operation.path !== "string" ||
				!operation.path.startsWith("/") ||
				(operation.status === 202 || operation.status === 204
					? operation.media_type !== undefined
					: (operation.status !== 200 && operation.status !== 201) ||
						typeof operation.media_type !== "string" ||
						!/^application\/(?:json|[\w.+-]+\+json)$/u.test(operation.media_type)))
		) {
			throw new Error(
				`${at}.operation: expected an OpenAPI path with a JSON 200/201 or an empty 202/204 response`,
			)
		}
	}
}

function validateApiCheckExamples(
	surface: Record<string, unknown>,
	examples: unknown,
	path: string,
) {
	if (examples === undefined) {
		return
	}
	if (!Array.isArray(examples) || examples.length === 0) {
		throw new Error(`${path}: expected check examples`)
	}
	const accepts = Array.isArray(surface.accepts)
		? new Set(surface.accepts.filter(isMapping).map((accepted) => accepted.credential))
		: new Set()
	const actions = Array.isArray(surface.actions)
		? new Set(surface.actions.filter(isMapping).map((action) => action.name))
		: new Set()
	const responseBody = (value: unknown) => isMapping(value) || Array.isArray(value)

	for (const [index, example] of examples.entries()) {
		const at = `${path}.${index}`
		if (
			!isMapping(example) ||
			typeof example.credential !== "string" ||
			!accepts.has(example.credential)
		) {
			throw new Error(`${at}.credential: expected a credential accepted by the API`)
		}
		if (example.source !== undefined) {
			requireHttps(example.source, `${at}.source`)
		}
		const {
			request,
			response,
			settings,
			credential_values,
			auth_headers,
			denied_status,
			refused_responses,
			setup_credentials,
			action,
			rejected_settings,
		} = example
		if (
			!isMapping(request) ||
			(request.method !== "GET" && request.method !== "POST") ||
			!resolvedHttps(request.url) ||
			(request.headers !== undefined && !stringMap(request.headers)) ||
			(request.body !== undefined && (request.method !== "POST" || !isMapping(request.body)))
		) {
			throw new Error(`${at}.request: expected a resolved HTTPS GET or POST example`)
		}
		if (
			!stringMap(credential_values) ||
			!stringMap(auth_headers) ||
			(settings !== undefined && !stringMap(settings)) ||
			(setup_credentials !== undefined &&
				(!Array.isArray(setup_credentials) ||
					setup_credentials.some(
						(credential) => typeof credential !== "string" || !accepts.has(credential),
					)))
		) {
			throw new Error(
				`${at}: expected string settings, sample credential values and headers, and declared setup credentials`,
			)
		}
		if (
			!isMapping(response) ||
			!responseBody(response.body) ||
			(typeof response.account !== "string" && response.account !== null) ||
			(denied_status !== undefined &&
				(typeof denied_status !== "number" ||
					!Number.isInteger(denied_status) ||
					denied_status < 400 ||
					denied_status > 499)) ||
			(refused_responses !== undefined &&
				(!Array.isArray(refused_responses) || !refused_responses.every(responseBody)))
		) {
			throw new Error(
				`${at}.response: expected a response body, an account or null, and optional denial examples`,
			)
		}
		if (action !== undefined && (typeof action !== "string" || !actions.has(action))) {
			throw new Error(`${at}.action: expected a declared action`)
		}
		if (
			rejected_settings !== undefined &&
			(!Array.isArray(rejected_settings) ||
				rejected_settings.length === 0 ||
				rejected_settings.some(
					(rejection) =>
						!isMapping(rejection) ||
						!hasOnlyKeys(rejection, ["setting", "value"]) ||
						!nonempty(rejection.setting) ||
						typeof rejection.value !== "string",
				))
		) {
			throw new Error(
				`${at}.rejected_settings: expected one or more setting names and sample values`,
			)
		}
	}
}

function containsAddressSpace(value: unknown): boolean {
	if (value === "{address.space}") {
		return true
	}
	if (Array.isArray(value)) {
		return value.some(containsAddressSpace)
	}
	return isMapping(value) && Object.values(value).some(containsAddressSpace)
}

function targetsSharedSpace(request: Record<string, unknown>): boolean {
	return (
		typeof request.request === "string" &&
		(request.request.split("/").includes("{address.space}") || containsAddressSpace(request.body))
	)
}

const apiResponseField = /^[A-Za-z0-9_$:-]+(?:\.[A-Za-z0-9_$:-]+)*$/u

function validateApiCheck(check: unknown, path: string): Record<string, unknown> | undefined {
	if (check === undefined) {
		return undefined
	}
	if (
		!isMapping(check) ||
		!hasOnlyKeys(check, [
			"request",
			"account",
			"body",
			"body_credential",
			"body_settings",
			"expect",
			"name",
			"require_anonymous_denial",
			"response_fields",
			"response_type",
			"examples",
		])
	) {
		throw new Error(`${path}: expected a credential check with recognized fields`)
	}

	if (
		typeof check.request !== "string" ||
		!/^(?:GET|POST) \/(?!\/)[^\s#\\]*$/u.test(check.request)
	) {
		throw new Error(`${path}.request: expected a relative GET or POST request`)
	}
	for (const key of ["account", "name"]) {
		const template = check[key]
		if (
			template !== undefined &&
			(typeof template !== "string" ||
				template.trim() === "" ||
				/[{}]/u.test(
					template.replaceAll(/\{([^{}]+)\}/gu, (match, field: string) =>
						apiResponseField.test(field) ? "" : match,
					),
				))
		) {
			throw new Error(`${path}.${key}: expected text with dotted JSON receipt fields`)
		}
	}
	if (check.expect !== undefined && !isMapping(check.expect)) {
		throw new Error(`${path}.expect: expected a mapping of JSON response conditions`)
	}
	return check
}

function validateMcpEvents(events: unknown, path: string) {
	if (
		!isMapping(events) ||
		!hasOnlyKeys(events, [
			"delivery",
			"capability_advertisement",
			"signing",
			"challenge",
			"subscription_header",
			"replay",
			"lease",
			"reconciliation",
			"arguments",
		])
	) {
		throw new Error(`${path}: expected a validated MCP Events webhook profile`)
	}
	if (events.delivery !== "webhook") {
		throw new Error(`${path}.delivery: expected webhook`)
	}
	if (events.capability_advertisement !== true) {
		throw new Error(`${path}.capability_advertisement: expected true`)
	}
	if (events.signing !== "standard_webhooks") {
		throw new Error(`${path}.signing: expected standard_webhooks`)
	}
	if (events.challenge !== "signed_body") {
		throw new Error(`${path}.challenge: expected signed_body`)
	}
	if (
		events.subscription_header !== undefined &&
		events.subscription_header !== "x-mcp-subscription-id"
	) {
		throw new Error(`${path}.subscription_header: expected x-mcp-subscription-id`)
	}
	if (events.replay !== "unsupported") {
		throw new Error(`${path}.replay: expected unsupported`)
	}

	const lease = events.lease
	if (
		!isMapping(lease) ||
		!hasOnlyKeys(lease, ["renewable", "default_ttl_seconds", "max_ttl_seconds"]) ||
		typeof lease.renewable !== "boolean"
	) {
		throw new Error(`${path}.lease: expected renewable lease metadata`)
	}
	const ttlBound = (value: unknown, field: string) => {
		if (value === undefined) {
			return undefined
		}
		if (
			typeof value !== "number" ||
			!Number.isSafeInteger(value) ||
			value < 60 ||
			value > 2_592_000
		) {
			throw new Error(`${path}.lease.${field}: expected an integer between 60 and 2592000`)
		}
		return value
	}
	const defaultTtl = ttlBound(lease.default_ttl_seconds, "default_ttl_seconds")
	const maxTtl = ttlBound(lease.max_ttl_seconds, "max_ttl_seconds")
	if (defaultTtl !== undefined && maxTtl !== undefined && defaultTtl > maxTtl) {
		throw new Error(`${path}.lease.default_ttl_seconds: cannot exceed max_ttl_seconds`)
	}

	const reconciliation = events.reconciliation
	if (
		!isMapping(reconciliation) ||
		!hasOnlyKeys(reconciliation, ["matching_tuple_resubscribe", "source"]) ||
		typeof reconciliation.matching_tuple_resubscribe !== "boolean"
	) {
		throw new Error(
			`${path}.reconciliation: expected matching_tuple_resubscribe reconciliation metadata`,
		)
	}
	if (reconciliation.source !== undefined) {
		if (typeof reconciliation.source !== "string" || /[{}]/u.test(reconciliation.source)) {
			throw new Error(`${path}.reconciliation.source: expected a resolved HTTPS evidence URL`)
		}
		requireHttps(reconciliation.source, `${path}.reconciliation.source`)
	}
	if (reconciliation.matching_tuple_resubscribe && reconciliation.source === undefined) {
		throw new Error(
			`${path}.reconciliation.source: matching_tuple_resubscribe requires an HTTPS protocol evidence URL`,
		)
	}

	const args = events.arguments
	if (args === undefined) {
		return
	}
	if (
		!isMapping(args) ||
		!hasOnlyKeys(args, ["max_bytes", "max_depth", "max_nodes", "editor_hints"])
	) {
		throw new Error(`${path}.arguments: expected bounded MCP Events argument metadata`)
	}
	const bound = (value: unknown, field: string, max: number) => {
		if (
			value !== undefined &&
			(typeof value !== "number" || !Number.isSafeInteger(value) || value < 1 || value > max)
		) {
			throw new Error(`${path}.arguments.${field}: expected an integer from 1 to ${max}`)
		}
	}
	bound(args.max_bytes, "max_bytes", 32 * 1024)
	bound(args.max_depth, "max_depth", 16)
	bound(args.max_nodes, "max_nodes", 1024)

	const hints = args.editor_hints
	if (hints === undefined) {
		return
	}
	if (!Array.isArray(hints) || hints.length > 64) {
		throw new Error(
			`${path}.arguments.editor_hints: expected at most 64 bounded event editor hints`,
		)
	}
	const seenNames = new Set<string>()
	for (const [index, hint] of hints.entries()) {
		const at = `${path}.arguments.editor_hints.${index}`
		if (
			!isMapping(hint) ||
			!hasOnlyKeys(hint, ["name", "summary", "arguments"]) ||
			typeof hint.name !== "string" ||
			hint.name.length === 0 ||
			hint.name.length > 256 ||
			hasControlCharacter(hint.name) ||
			hint.name.includes(" ") ||
			seenNames.has(hint.name)
		) {
			throw new Error(`${at}: expected a distinct event name`)
		}
		seenNames.add(hint.name)
		if (
			hint.summary !== undefined &&
			(typeof hint.summary !== "string" || hint.summary.trim() === "" || hint.summary.length > 240)
		) {
			throw new Error(`${at}.summary: expected bounded text up to 240 characters`)
		}
		if (hint.arguments === undefined) {
			continue
		}
		if (!isMapping(hint.arguments)) {
			throw new Error(`${at}.arguments: expected a mapping of argument hints`)
		}
		const entries = Object.entries(hint.arguments)
		if (entries.length > 32) {
			throw new Error(`${at}.arguments: expected at most 32 argument hints`)
		}
		for (const [fieldName, field] of entries) {
			const fieldPath = `${at}.arguments.${fieldName}`
			if (
				!/^[A-Za-z_][A-Za-z0-9_.-]{0,127}$/u.test(fieldName) ||
				!isMapping(field) ||
				!hasOnlyKeys(field, ["type", "description", "required", "enum"]) ||
				(field.type !== "string" &&
					field.type !== "boolean" &&
					field.type !== "integer" &&
					field.type !== "number")
			) {
				throw new Error(
					`${fieldPath}: expected a bounded scalar argument hint without remote schema references`,
				)
			}
			if (
				field.description !== undefined &&
				(typeof field.description !== "string" ||
					field.description.trim() === "" ||
					field.description.length > 240)
			) {
				throw new Error(`${fieldPath}.description: expected bounded text up to 240 characters`)
			}
			if (field.required !== undefined && typeof field.required !== "boolean") {
				throw new Error(`${fieldPath}.required: expected a boolean`)
			}
			if (field.enum !== undefined) {
				const primitiveMatch = (item: unknown) =>
					field.type === "string"
						? typeof item === "string" && item.length <= 256
						: field.type === "boolean"
							? typeof item === "boolean"
							: field.type === "integer"
								? typeof item === "number" && Number.isSafeInteger(item)
								: typeof item === "number" && Number.isFinite(item)
				if (
					!Array.isArray(field.enum) ||
					field.enum.length === 0 ||
					field.enum.length > 64 ||
					!field.enum.every(primitiveMatch)
				) {
					throw new Error(`${fieldPath}.enum: expected up to 64 typed primitive values`)
				}
			}
		}
	}
}

function validateSurface(
	name: string,
	surface: Record<string, unknown>,
	path: string,
	hasBatch = false,
) {
	validateAccepts(surface.accepts, `${path}.accepts`)
	if (name === "mcp") {
		requireHttps(surface.url, `${path}.url`)
	}
	if (name === "api") {
		for (const key of ["base_url", "document_base_url", "url", "description"]) {
			if (surface[key] !== undefined) {
				requireHttps(surface[key], `${path}.${key}`)
			}
		}
		// The request builders refuse these, so a definition that has them cannot be used.
		for (const key of ["base_url", "document_base_url"]) {
			const value = surface[key]
			const address =
				typeof value === "string"
					? URL.parse(value.replaceAll(placeholder, "example.invalid"))
					: undefined
			if (
				address === null ||
				(address !== undefined &&
					(address.username !== "" ||
						address.password !== "" ||
						address.search !== "" ||
						address.hash !== ""))
			) {
				throw new Error(
					`${path}.${key}: expected an address without credentials, a query, or a fragment`,
				)
			}
		}
		const operations = surface.document_operations
		if (operations !== undefined) {
			const address =
				typeof surface.description === "string" && !/[?#{}]/u.test(surface.description)
					? URL.parse(surface.description)
					: null
			if (
				surface.type !== "openapi" ||
				address?.protocol !== "https:" ||
				address.username !== "" ||
				address.password !== "" ||
				!Array.isArray(operations) ||
				operations.length === 0 ||
				operations.length > 256 ||
				operations.some(
					(name) => typeof name !== "string" || !/^[A-Za-z_][A-Za-z0-9_]{0,63}$/u.test(name),
				) ||
				new Set(operations).size !== operations.length
			) {
				throw new Error(
					`${path}.document_operations: expected 1 to 256 distinct tool names and an HTTPS OpenAPI document URL without a query or fragment`,
				)
			}
		}
		if (
			surface.document_response_schemas !== undefined &&
			(surface.document_response_schemas !== false || operations === undefined)
		) {
			throw new Error(
				`${path}.document_response_schemas: expected false with explicit linked operations`,
			)
		}
		const pathItem = surface.document_path_item
		if (
			pathItem !== undefined &&
			(operations === undefined ||
				!isMapping(pathItem) ||
				!hasOnlyKeys(pathItem, ["path", "openapi"]) ||
				typeof pathItem.path !== "string" ||
				!/^\/[^?#]{0,2047}$/u.test(pathItem.path) ||
				typeof pathItem.openapi !== "string" ||
				!/^3\.[01]\.\d+$/u.test(pathItem.openapi))
		) {
			throw new Error(
				`${path}.document_path_item: expected an OpenAPI 3 path and version with explicit linked operations`,
			)
		}
		const omittedQuery = surface.document_omit_query_parameters
		if (
			omittedQuery !== undefined &&
			(operations === undefined ||
				!Array.isArray(omittedQuery) ||
				omittedQuery.length === 0 ||
				omittedQuery.length > 64 ||
				!omittedQuery.every(
					(value) => typeof value === "string" && value.length > 0 && value.length <= 256,
				) ||
				new Set(omittedQuery).size !== omittedQuery.length)
		) {
			throw new Error(
				`${path}.document_omit_query_parameters: expected distinct query names with explicit linked operations`,
			)
		}
		const check = validateApiCheck(surface.check, `${path}.check`)
		if (
			check?.require_anonymous_denial !== undefined &&
			((check.require_anonymous_denial !== true &&
				check.require_anonymous_denial !== "include_not_found") ||
				typeof check.request !== "string" ||
				!check.request.startsWith("GET ") ||
				surface.headers !== undefined ||
				!Array.isArray(surface.accepts) ||
				surface.accepts.length === 0 ||
				surface.accepts.some(
					(accepted) =>
						!isMapping(accepted) ||
						!isMapping(accepted.send) ||
						"path" in accepted.send ||
						"query" in accepted.send,
				))
		) {
			throw new Error(
				`${path}.check.require_anonymous_denial: expected true or include_not_found on a GET with header credentials and no preset headers`,
			)
		}
		if (
			check?.require_anonymous_denial === "include_not_found" &&
			(!isMapping(check.expect) ||
				!Object.values(check.expect).some(
					(value) =>
						nonempty(value) ||
						typeof value === "boolean" ||
						(typeof value === "number" && Number.isFinite(value)),
				))
		) {
			throw new Error(
				`${path}.check.require_anonymous_denial: include_not_found requires an exact expect field on the authenticated response`,
			)
		}
		if (
			check?.body !== undefined &&
			(!isMapping(check.body) ||
				typeof check.request !== "string" ||
				!check.request.startsWith("POST "))
		) {
			throw new Error(`${path}.check.body: expected a JSON object on a POST request`)
		}
		validateApiCheckExamples(surface, check?.examples, `${path}.check.examples`)
		if (Array.isArray(surface.actions)) {
			for (const [index, action] of surface.actions.entries()) {
				if (isMapping(action)) {
					validateApiActionExamples(action.examples, `${path}.actions.${index}.examples`)
				}
			}
		}
		const responseType = check?.response_type
		if (responseType !== undefined && responseType !== "array" && responseType !== "object") {
			throw new Error(`${path}.check.response_type: expected array or object`)
		}
		const required = check?.response_fields
		if (
			required !== undefined &&
			(!Array.isArray(required) ||
				required.length === 0 ||
				required.some((field) => typeof field !== "string" || !apiResponseField.test(field)))
		) {
			throw new Error(`${path}.check.response_fields: expected JSON field paths`)
		}
	}
	if (
		name === "channel" &&
		surface.base !== undefined &&
		(typeof surface.base !== "string" || !/^\{body\.[A-Za-z][A-Za-z0-9_.-]*\}$/u.test(surface.base))
	) {
		requireHttps(surface.base, `${path}.base`)
	}
	if (
		name === "channel" &&
		surface.route_format !== undefined &&
		(surface.route_format !== "digits" || !nonempty(surface.route))
	) {
		throw new Error(`${path}.route_format: expected a format for a channel route`)
	}
	if (name === "channel" && Array.isArray(surface.messages)) {
		const itemPaths = new Map<unknown, unknown>()
		for (const [index, rule] of surface.messages.entries()) {
			if (!isMapping(rule)) {
				continue
			}
			const at = `${path}.messages.${index}`
			if (
				rule.each !== undefined &&
				(!hasBatch ||
					typeof rule.each !== "string" ||
					!rule.each.startsWith("body.") ||
					!jsonField(rule.each.slice(5)) ||
					rule.files !== undefined ||
					rule.admission !== undefined)
			) {
				throw new Error(`${at}.each: expected a signed webhook batch and a text item path`)
			}
			if (itemPaths.has(rule.event) && itemPaths.get(rule.event) !== rule.each) {
				throw new Error(`${at}.each: rules for one event must use the same item path`)
			}
			itemPaths.set(rule.event, rule.each)
			if (typeof rule.text !== "string") {
				const text = rule.text
				if (
					!isMapping(text) ||
					typeof text.items !== "string" ||
					(!messageField(`{${text.items}}`, "body") &&
						(rule.each === undefined || !messageField(`{${text.items}}`, "item")))
				) {
					throw new Error(
						`${at}.text.items: expected a JSON item path in the body or selected message`,
					)
				}
				requireJsonField(text.value, `${at}.text.value`)
				validateJsonConditions(text.when, `${at}.text.when`)
			}
			if (
				rule.space_prefix !== undefined &&
				(typeof rule.space_prefix !== "string" ||
					!/^[A-Za-z0-9_.~/-]{1,64}$/u.test(rule.space_prefix))
			) {
				throw new Error(`${at}.space_prefix: expected fixed text`)
			}
			if (rule.files !== undefined) {
				validateChannelFiles(rule.files, `${at}.files`)
			}
			if (rule.admission !== undefined) {
				validateChannelAdmission(rule.admission, `${at}.admission`)
			}
		}
	}
	if (name === "channel") {
		const reply = isMapping(surface.reply) ? surface.reply : undefined
		if (
			reply?.idempotency_key !== undefined &&
			(reply.idempotency_key !== true ||
				typeof reply.request !== "string" ||
				!/^(?:POST|PUT|PATCH|DELETE) \//u.test(reply.request) ||
				surface.resource_notification !== undefined ||
				(isMapping(surface.form_message_lookup) &&
					surface.form_message_lookup.transport !== undefined))
		) {
			throw new Error(`${path}.reply.idempotency_key: expected true on a direct write request`)
		}
		if (surface.resource_notification !== undefined) {
			validateChannelResourceNotification(
				surface.resource_notification,
				`${path}.resource_notification`,
			)
		}
		if (surface.form_message_lookup !== undefined) {
			validateFormMessageLookup(surface.form_message_lookup, `${path}.form_message_lookup`)
			if (
				isMapping(surface.form_message_lookup) &&
				surface.form_message_lookup.transport !== undefined
			) {
				validateFormMessageTransport(
					surface.form_message_lookup.transport,
					surface.reply,
					`${path}.form_message_lookup.transport`,
				)
			}
		}
		const shared = surface.shared_conversation
		const check = isMapping(shared) ? shared.check : undefined
		// A definition can retain its account-scoped form reply while using only the event verifier.
		const formReply =
			typeof reply?.request === "string" && reply.request.split("/").includes("{account}")
		const replyValues = new Set([
			"text",
			"address.space",
			formReply ? "address.route" : "address.thread",
		])
		const typingValues = new Set(["address.space", "address.thread", "message"])
		const checkValues = new Set(["address.space"])
		const actions = isMapping(surface.actions) ? surface.actions : undefined
		const postValues = new Set(["address.space", "address.thread", "text", "actions"])
		const updateValues = new Set(["address.space", "address.thread", "text", "message"])
		for (const [field, request, values] of [
			["reply", surface.reply, replyValues],
			["typing", surface.typing, typingValues],
			["shared_conversation.check", check, checkValues],
			["actions.post", actions?.post, postValues],
			["actions.update", actions?.update, updateValues],
		] as const) {
			if (isMapping(request)) {
				validateTemplateValues(request.body, values, `${path}.${field}.body`, {
					kind: "channel",
					settings: field === "reply",
				})
				if (request.encoded_path !== undefined && request.encoded_path !== true) {
					throw new Error(`${path}.${field}.encoded_path: expected true`)
				}
				if (request.json !== undefined && request.json !== true) {
					throw new Error(`${path}.${field}.json: expected true`)
				}
				if (
					request.scopes !== undefined &&
					(!Array.isArray(request.scopes) ||
						request.scopes.length === 0 ||
						!request.scopes.every((scope: unknown) => nonempty(scope)))
				) {
					throw new Error(`${path}.${field}.scopes: expected scope names`)
				}
				if (
					request.requires !== undefined &&
					(field !== "typing" ||
						!Array.isArray(request.requires) ||
						request.requires.length === 0 ||
						!request.requires.every(
							(name: unknown) =>
								(name === "address.thread" || name === "message") &&
								JSON.stringify(request).includes(`{${name}}`),
						))
				) {
					throw new Error(`${path}.${field}.requires: expected values the typing request uses`)
				}
				if (
					request.space_starts_with !== undefined &&
					(field !== "typing" || !fixedSpaceStart(request.space_starts_with))
				) {
					throw new Error(`${path}.${field}.space_starts_with: expected fixed text on typing`)
				}
				if (
					request.query !== undefined &&
					(!isMapping(request.query) ||
						Object.keys(request.query).length === 0 ||
						Object.entries(request.query).some(
							([name, value]) =>
								!/^[A-Za-z0-9_.~-]{1,64}$/u.test(name) ||
								typeof value !== "string" ||
								!/^[A-Za-z0-9_.~,-]{1,256}$/u.test(value),
						))
				) {
					throw new Error(`${path}.${field}.query: expected fixed query parameters`)
				}
				if (
					typeof request.request === "string" &&
					request.request
						.split("/")
						.some(
							(segment) =>
								/[{}]/u.test(segment) &&
								![
									"{address.space}",
									"{address.route}",
									"{address.thread}",
									"{account}",
									...(values.has("message") ? ["{message}"] : []),
								].includes(segment),
						)
				) {
					throw new Error(
						`${path}.${field}.request: expected an address value as a whole path segment`,
					)
				}
			}
			if (!isMapping(request) || request.static_body === undefined) {
				continue
			}
			const body = request.body
			if (
				!isMapping(request.static_body) ||
				!isMapping(body) ||
				Object.keys(request.static_body).some((key) => Object.hasOwn(body, key))
			) {
				throw new Error(
					`${path}.${field}.static_body: expected fields distinct from the templated body`,
				)
			}
		}
		if (shared !== undefined) {
			const at = `${path}.shared_conversation`
			if (
				!isMapping(shared) ||
				!isMapping(check) ||
				!isMapping(surface.reply) ||
				!nonempty(check.credential) ||
				check.credential !== surface.reply.credential ||
				typeof check.request !== "string" ||
				!/^(?:GET|POST) \/[^\s]+$/u.test(check.request) ||
				!isMapping(check.body) ||
				(check.request.startsWith("GET ") &&
					(Object.keys(check.body).length !== 0 || check.static_body !== undefined)) ||
				!targetsSharedSpace(check) ||
				!targetsSharedSpace(surface.reply)
			) {
				throw new Error(
					`${at}: expected a read and reply bound to the shared conversation with the same credential`,
				)
			}
			for (const field of ["organization", "viewer", "space"]) {
				requireJsonField(shared[field], `${at}.${field}`)
			}
		}
	}
	if (name === "channel") {
		validateChannelManifest(surface, path)
	}
	if (name === "channel" && surface.actions !== undefined) {
		validateChannelActions(surface.actions, `${path}.actions`)
	}
	if (name === "channel" && surface.typing !== undefined) {
		const typing = surface.typing
		if (
			!isMapping(typing) ||
			!nonempty(typing.credential) ||
			!nonempty(typing.request) ||
			!isMapping(typing.body)
		) {
			throw new Error(`${path}.typing: expected a credential, request, and body`)
		}
		validateJsonConditions(typing.expect, `${path}.typing.expect`)
	}
	if (name === "channel" && surface.credential_check !== undefined) {
		const check = surface.credential_check
		const at = `${path}.credential_check`
		if (
			!isMapping(check) ||
			!Array.isArray(check.required) ||
			check.required.length === 0 ||
			!check.required.every(jsonField)
		) {
			throw new Error(`${at}: expected a mapping with required JSON field paths`)
		}
		validateInstallation(check, at)
	}
	if (name === "channel" && surface.signed_conversation !== undefined) {
		const check = surface.signed_conversation
		const at = `${path}.signed_conversation`
		if (
			surface.private_conversation_check !== undefined ||
			!isMapping(check) ||
			!isMapping(surface.reply) ||
			typeof surface.reply.request !== "string" ||
			typeof check.retry_seconds !== "number" ||
			!Number.isSafeInteger(check.retry_seconds) ||
			check.retry_seconds <= 0 ||
			check.retry_seconds > Number.MAX_SAFE_INTEGER / 1000
		) {
			throw new Error(`${at}: expected a scoped reply and valid retry window`)
		}
		requireJsonField(check.response_id, `${at}.response_id`)
		const direct = Array.isArray(surface.messages)
			? surface.messages.flatMap((rule: unknown) =>
					isMapping(rule) && rule.kind === "direct" ? [rule] : [],
				)
			: []
		if (check.request !== undefined) {
			const read =
				typeof check.request === "string"
					? /^GET ((?:\/[A-Za-z0-9_-]+)+\/\{address\.space\})$/u.exec(check.request)?.[1]
					: undefined
			const prefix = `POST ${read}`
			if (
				read === undefined ||
				!surface.reply.request.startsWith(prefix) ||
				!/^(?:\/[A-Za-z0-9_-]+)+$/u.test(surface.reply.request.slice(prefix.length)) ||
				check.identity_setting !== undefined ||
				check.reply_recipient !== undefined ||
				(surface.route !== undefined && !messageField(surface.route, "body"))
			) {
				throw new Error(
					`${at}.request: expected a read and reply scoped to the same conversation path`,
				)
			}
			if (!isMapping(check.response_when) || Object.keys(check.response_when).length === 0) {
				throw new Error(`${at}.response_when: expected a private conversation receipt predicate`)
			}
			validateJsonConditions(check.response_when, `${at}.response_when`)
			if (
				direct.length === 0 ||
				direct.some(
					(rule) =>
						rule.each !== undefined ||
						rule.thread !== undefined ||
						!messageField(rule.space, "body") ||
						!messageField(rule.sender, "body") ||
						!messageField(rule.id, "body"),
				)
			) {
				throw new Error(
					`${at}: expected an unthreaded direct message with signed conversation, sender and message fields`,
				)
			}
		} else {
			if (
				!hasBatch ||
				check.response_when !== undefined ||
				!messageField(surface.route, "body") ||
				!surface.reply.request.split("/").includes("{address.route}")
			) {
				throw new Error(
					`${at}: expected a signed event batch and a reply scoped to the account route`,
				)
			}
			requireText(check.identity_setting, `${at}.identity_setting`)
			if (
				direct.length === 0 ||
				direct.some((rule) => {
					const source = rule.each === undefined ? "body" : "item"
					return (
						rule.sender !== rule.space ||
						!messageField(rule.sender, source) ||
						!messageField(rule.id, source) ||
						!messageField(rule.text, source)
					)
				})
			) {
				throw new Error(
					`${at}: expected the direct sender, message ID and text to come from signed fields`,
				)
			}
			requireJsonField(check.reply_recipient, `${at}.reply_recipient`)
			let recipient: unknown = surface.reply.body
			for (const field of String(check.reply_recipient).split(".")) {
				recipient =
					isMapping(recipient) && Object.hasOwn(recipient, field) ? recipient[field] : undefined
			}
			if (recipient !== "{address.space}") {
				throw new Error(`${at}.reply_recipient: expected the bound conversation in the reply body`)
			}
		}
	}
	if (name === "channel" && surface.private_conversation_check !== undefined) {
		const at = `${path}.private_conversation_check`
		const check = surface.private_conversation_check
		if (!isMapping(check) || !isMapping(check.identity) || !isMapping(check.conversation)) {
			throw new Error(`${at}: expected identity and private conversation checks`)
		}
		const { conversation, identity } = check
		if (
			check.proof !== undefined &&
			check.proof !== "shared_token" &&
			check.proof !== "signature"
		) {
			throw new Error(`${at}.proof: expected shared_token or signature`)
		}
		const location =
			conversation.append_address === true
				? conversation.parameter === undefined
				: conversation.append_address === undefined &&
					typeof conversation.parameter === "string" &&
					settingId.test(conversation.parameter)
		if (
			typeof conversation.path !== "string" ||
			!/^(?:\/[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)*)+$/u.test(conversation.path) ||
			!location
		) {
			throw new Error(`${at}.conversation: expected a fixed API path and one address location`)
		}
		if (
			conversation.query !== undefined &&
			(!isMapping(conversation.query) ||
				Object.entries(conversation.query).some(
					([key, value]) =>
						!settingId.test(key) || key === conversation.parameter || !nonempty(value),
				))
		) {
			throw new Error(
				`${at}.conversation.query: expected fixed query values separate from the address`,
			)
		}
		for (const [name, rule] of Object.entries({ conversation, identity })) {
			requireJsonField(rule.id, `${at}.${name}.id`)
			if (!isMapping(rule.when)) {
				throw new Error(`${at}.${name}.when: expected a response condition mapping`)
			}
			validateJsonConditions(rule.when, `${at}.${name}.when`)
		}
	}

	if (name === "mcp" && surface.events !== undefined) {
		validateMcpEvents(surface.events, `${path}.events`)
	}
	if (name === "events") {
		validateVerifier(surface.verify, `${path}.verify`)
		if (
			surface.event_id_from !== undefined &&
			surface.event_id_from !== "signed_body_without_timestamp" &&
			surface.event_id_from !== "authenticated_signature"
		) {
			throw new Error(
				`${path}.event_id_from: expected signed_body_without_timestamp or authenticated_signature`,
			)
		}
		subscriptionEventSelection(surface, path)
		const subscribe = isMapping(surface.subscribe) ? surface.subscribe : undefined
		validateSetupSteps(surface.setup, typeof subscribe?.request === "string", `${path}.setup`)
		if (typeof subscribe?.request === "string") {
			validateSubscriptionTemplates(subscribe, `${path}.subscribe`)
		}
		const generate = isMapping(subscribe?.secret) ? subscribe.secret.generate : undefined
		if (
			generate !== undefined &&
			typeof generate !== "boolean" &&
			(!isMapping(generate) ||
				typeof generate.max_length !== "number" ||
				!Number.isSafeInteger(generate.max_length) ||
				generate.max_length < 30 ||
				generate.max_length > 512)
		) {
			throw new Error(
				`${path}.subscribe.secret.generate: expected a boolean or a max_length from 30 to 512`,
			)
		}
		if (
			subscribe?.body_encoding !== undefined &&
			(subscribe.body_encoding !== "form" ||
				!isMapping(subscribe.body) ||
				typeof subscribe.request !== "string")
		) {
			throw new Error(
				`${path}.subscribe.body_encoding: expected form on a registration request with a body`,
			)
		}
		for (const field of ["response_callback_url", "response_events"]) {
			const value = subscribe?.[field]
			if (value !== undefined) {
				requireJsonField(value, `${path}.subscribe.${field}`)
			}
		}
		if (typeof subscribe?.types_as === "object" && !subscriptionEventRecords(subscribe.types_as)) {
			throw new Error(`${path}.subscribe.types_as: expected a safe item_field name`)
		}
		const responseFormat = subscribe?.response_events_format
		if (
			responseFormat !== undefined &&
			(subscribe?.response_events === undefined ||
				(responseFormat !== "comma" &&
					responseFormat !== "single" &&
					responseFormat !== "flags" &&
					!subscriptionEventRecords(responseFormat)))
		) {
			throw new Error(
				`${path}.subscribe.response_events_format: expected comma, single, flags, or item_field and a response_events field`,
			)
		}
		if (responseFormat === "flags") {
			const names = (Array.isArray(surface.types) ? surface.types : []).map((type) => {
				const alias = isMapping(type) ? type.subscribe_as : undefined
				return jsonField(alias) ? alias.slice(alias.lastIndexOf(".") + 1) : null
			})
			if (
				subscribe?.types_as !== "flags" ||
				names.length === 0 ||
				names.includes(null) ||
				new Set(names).size !== names.length
			) {
				throw new Error(
					`${path}.subscribe.response_events_format: flags require request flags with distinct field names`,
				)
			}
		}
		const renew = subscribe?.renew
		if (isMapping(renew) && renew.response_id !== undefined) {
			requireJsonField(renew.response_id, `${path}.subscribe.renew.response_id`)
		}
		if (
			subscribe?.unsubscribe_body !== undefined &&
			(typeof subscribe.unsubscribe !== "string" || !isMapping(subscribe.unsubscribe_body))
		) {
			throw new Error(
				`${path}.subscribe.unsubscribe_body: expected an unsubscribe request with a JSON object`,
			)
		}
		if (subscribe?.unsubscribe_response_id !== undefined) {
			if (typeof subscribe.unsubscribe !== "string") {
				throw new Error(
					`${path}.subscribe.unsubscribe_response_id: expected an unsubscribe request`,
				)
			}
			requireJsonField(
				subscribe.unsubscribe_response_id,
				`${path}.subscribe.unsubscribe_response_id`,
			)
		}
		const cleanupExpectation = subscribe?.unsubscribe_expect
		if (cleanupExpectation !== undefined) {
			if (
				typeof subscribe?.unsubscribe !== "string" ||
				!isMapping(cleanupExpectation) ||
				Object.keys(cleanupExpectation).length === 0
			) {
				throw new Error(
					`${path}.subscribe.unsubscribe_expect: expected an unsubscribe request with receipt conditions`,
				)
			}
			validateSubscriptionReceiptConditions(
				cleanupExpectation,
				`${path}.subscribe.unsubscribe_expect`,
			)
		}
		if (subscribe !== undefined) {
			validateSubscriptionSecretLookup(subscribe, `${path}.subscribe.secret.retrieve`)
			if (subscribe.expect !== undefined) {
				validateSubscriptionReceiptConditions(subscribe.expect, `${path}.subscribe.expect`)
			}
			validateSubscriptionActivation(subscribe, `${path}.subscribe.activate`)
			validateSubscriptionDeactivation(subscribe, `${path}.subscribe.deactivate`)
			validateSubscriptionExample(subscribe, `${path}.subscribe.response_example`)
		}
		const requireEvents = subscribe?.require_events
		if (requireEvents !== undefined && typeof requireEvents !== "boolean") {
			throw new Error(`${path}.subscribe.require_events: expected a boolean`)
		}
		if (surface.delivery_types !== undefined) {
			const types = Array.isArray(surface.types)
				? surface.types.filter(isMapping).map((item) => item.type)
				: []
			const verified = surface.delivery_types
			if (
				!Array.isArray(verified) ||
				verified.length === 0 ||
				new Set(verified).size !== verified.length ||
				!verified.every((type) => typeof type === "string" && types.includes(type))
			) {
				throw new Error(
					`${path}.delivery_types: expected unique names from the declared event types`,
				)
			}
		}
		if (
			surface.body_formats !== undefined &&
			(!Array.isArray(surface.body_formats) ||
				surface.body_formats.length === 0 ||
				surface.body_formats.some((format) => format !== "json" && format !== "form"))
		) {
			throw new Error(`${path}.body_formats: expected json or form`)
		}
		if (surface.examples !== undefined) {
			if (!Array.isArray(surface.examples) || surface.examples.length === 0) {
				throw new Error(`${path}.examples: expected a nonempty array`)
			}
			const hasMetadata = (value: unknown) =>
				isMapping(value) &&
				["event", "id", "account"].every(
					(field) => value[field] === null || typeof value[field] === "string",
				)
			for (const [index, example] of surface.examples.entries()) {
				const at = `${path}.examples.${index}`
				const expected = isMapping(example) && isMapping(example.expected) ? example.expected : null
				const wakeExample =
					isMapping(surface.notification_poll) &&
					surface.notification_poll.auth === "registration_token" &&
					expected?.proof === "shared_token" &&
					expected.event === null &&
					expected.id === null &&
					expected.account === null &&
					expected.events === undefined
				if (
					!isMapping(example) ||
					!isMapping(example.headers) ||
					Object.keys(example.headers).length === 0 ||
					Object.values(example.headers).some((value) => typeof value !== "string") ||
					expected === null ||
					(expected.proof !== "signature" && !wakeExample) ||
					!hasMetadata(expected) ||
					(expected.events !== undefined &&
						(!Array.isArray(expected.events) || !expected.events.every(hasMetadata))) ||
					typeof example.at !== "string" ||
					!Number.isFinite(Date.parse(example.at))
				) {
					throw new Error(
						`${at}: expected dated request bytes, headers and an expected verification result`,
					)
				}
				const claimed = expected.claimed
				if (
					claimed !== undefined &&
					(expected.proof !== "signature" ||
						!isMapping(claimed) ||
						!hasOnlyKeys(claimed, ["event", "id"]) ||
						!["event", "id"].every(
							(field) => claimed[field] === null || typeof claimed[field] === "string",
						))
				) {
					throw new Error(
						`${at}.expected.claimed: expected event and id claims from a signed delivery`,
					)
				}
				if (expected.payload !== undefined && expected.proof !== "signature") {
					throw new Error(`${at}.expected.payload: expected a signed delivery`)
				}
				requireText(example.name, `${at}.name`)
				requireText(example.secret, `${at}.secret`)
				requireText(example.body, `${at}.body`)
				requireHttps(example.source, `${at}.source`)
			}
		}

		if (surface.more_verify !== undefined) {
			if (!Array.isArray(surface.more_verify)) {
				throw new Error(`${path}.more_verify: expected an array`)
			}
			surface.more_verify.forEach((verifier, index) =>
				validateVerifier(verifier, `${path}.more_verify.${index}`),
			)
		}
	}
}

function validateSettingReferences(value: unknown, declared: ReadonlySet<string>, path: string) {
	if (typeof value === "string") {
		for (const [, id] of value.matchAll(/\{settings\.([^{}]*)\}/gu)) {
			if (id === undefined || !declared.has(id)) {
				throw new Error(`${path}: refers to an undeclared setting`)
			}
		}
	} else if (value !== null && typeof value === "object") {
		for (const [key, field] of Object.entries(value)) {
			validateSettingReferences(field, declared, `${path}.${key}`)
		}
	}
}

function validateSettings(reference: Record<string, unknown>) {
	const declared = new Set<string>()
	if (reference.settings !== undefined) {
		if (!Array.isArray(reference.settings)) {
			throw new Error("reference.settings: expected an array")
		}
		for (const [index, field] of reference.settings.entries()) {
			const path = `reference.settings.${index}`
			if (
				!isMapping(field) ||
				typeof field.id !== "string" ||
				!settingId.test(field.id) ||
				typeof field.label !== "string" ||
				field.label.trim() === "" ||
				field.secret === true
			) {
				throw new Error(`${path}: expected a named non-secret setting`)
			}
			if (declared.has(field.id)) {
				throw new Error(`${path}.id: duplicate setting`)
			}
			declared.add(field.id)
			if (
				field.choices !== undefined &&
				(!Array.isArray(field.choices) ||
					field.choices.length === 0 ||
					field.choices.some(
						(choice) =>
							!isMapping(choice) ||
							typeof choice.value !== "string" ||
							typeof choice.label !== "string" ||
							!isMapping(choice.hosts),
					))
			) {
				throw new Error(`${path}.choices: expected named host choices`)
			}
			if (field.host !== undefined && !isMapping(field.host)) {
				throw new Error(`${path}.host: expected host rules`)
			}
		}
	}
	if (
		reference.gaps !== undefined &&
		(!Array.isArray(reference.gaps) ||
			reference.gaps.some(
				(gap) =>
					!isMapping(gap) ||
					typeof gap.surface !== "string" ||
					![...referenceSurfaces, "sign-in", "settings"].includes(gap.surface) ||
					typeof gap.needs !== "string" ||
					!gapCapability.test(gap.needs) ||
					typeof gap.detail !== "string" ||
					gap.detail.trim() === "",
			))
	) {
		throw new Error("reference.gaps: expected capability caveats")
	}
	if (
		reference.probe !== undefined &&
		(reference.probe !== false ||
			typeof reference.probe_reason !== "string" ||
			reference.probe_reason.trim() === "")
	) {
		throw new Error("reference.probe: expected false with a probe_reason")
	}
	if (reference.probe === undefined && reference.probe_reason !== undefined) {
		throw new Error("reference.probe_reason: expected only with probe: false")
	}
	for (const key of ["credentials", "surfaces", "speaks", "models"]) {
		validateSettingReferences(reference[key], declared, `reference.${key}`)
	}
}

const deliveredAddress = /^\{body\.[A-Za-z][A-Za-z0-9_.-]*\}$/u
const hostName = /^(?=.{1,253}$)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/u

/**
 * A channel whose deliveries are proven by a vendor-signed token, which does not sign the body.
 * The definition must state every fact the proof rests on and how a delivery is admitted.
 */
function validateTokenChannel(events: unknown, channel: unknown) {
	if (!isMapping(channel) || !Array.isArray(channel.messages)) {
		return
	}
	const at = "reference.surfaces.channel"
	const delivered = typeof channel.base === "string" && deliveredAddress.test(channel.base)
	if (channel.base_hosts !== undefined || delivered) {
		const hosts = channel.base_hosts
		if (
			!delivered ||
			!Array.isArray(hosts) ||
			hosts.length === 0 ||
			hosts.some((host) => typeof host !== "string" || !hostName.test(host))
		) {
			throw new Error(
				`${at}.base_hosts: expected the host names a delivered service address may use`,
			)
		}
	}
	for (const [index, rule] of channel.messages.entries()) {
		if (!isMapping(rule)) {
			continue
		}
		const mention = rule.mention
		if (
			mention !== undefined &&
			(!isMapping(mention) ||
				typeof mention.items !== "string" ||
				!/^body\.[A-Za-z][A-Za-z0-9_.-]*$/u.test(mention.items) ||
				!isMapping(mention.when) ||
				Object.keys(mention.when).length === 0 ||
				typeof mention.id !== "string" ||
				!/^[A-Za-z][A-Za-z0-9_.-]*$/u.test(mention.id) ||
				typeof mention.equals !== "string" ||
				!deliveredAddress.test(mention.equals))
		) {
			throw new Error(
				`${at}.messages.${index}.mention: expected items, when, id and the bot's own account field`,
			)
		}
		const skips = rule.skip_when
		if (
			skips !== undefined &&
			(!Array.isArray(skips) ||
				skips.length === 0 ||
				skips.some(
					(conditions) =>
						!isMapping(conditions) ||
						Object.keys(conditions).length === 0 ||
						Object.entries(conditions).some(
							([key, value]) =>
								!deliveredAddress.test(key) ||
								(typeof value !== "string" && typeof value !== "number") ||
								(typeof value === "string" && /[{}]/u.test(value) && !deliveredAddress.test(value)),
						),
				))
		) {
			throw new Error(`${at}.messages.${index}.skip_when: expected a list of field conditions`)
		}
	}
	const verify = isMapping(events) ? events.verify : undefined
	if (!isMapping(verify) || verify.type !== "jwt") {
		return
	}
	const path = "reference.surfaces.events.verify"
	if (verify.algorithm !== "RS256") {
		throw new Error(`${path}.algorithm: a token channel accepts RS256 only`)
	}
	requireHttps(verify.keys, `${path}.keys`)
	requireText(verify.issuer, `${path}.issuer`)
	const audience =
		typeof verify.audience === "string"
			? /^\{credential\.([A-Za-z0-9_-]+)\}$/u.exec(verify.audience)?.[1]
			: undefined
	const accepts = isMapping(events) && Array.isArray(events.accepts) ? events.accepts : []
	if (
		audience === undefined ||
		!accepts.some((row) => isMapping(row) && row.credential === audience)
	) {
		throw new Error(
			`${path}.audience: a token channel names the events credential that holds the host's own audience`,
		)
	}
	for (const key of ["skew_seconds", "keys_max_age_seconds"]) {
		const value = verify[key]
		if (typeof value !== "number" || !Number.isSafeInteger(value) || value < 0) {
			throw new Error(`${path}.${key}: a token channel states its time limits`)
		}
	}
	const bound = isMapping(verify.address_claims) ? Object.values(verify.address_claims) : []
	if (delivered && !bound.includes(channel.base)) {
		throw new Error(
			`${path}.address_claims: a token channel binds the delivered service address to a claim`,
		)
	}
	for (const [index, rule] of channel.messages.entries()) {
		if (!isMapping(rule)) {
			continue
		}
		if (rule.kind === "direct" && (!isMapping(rule.when) || Object.keys(rule.when).length === 0)) {
			throw new Error(
				`${at}.messages.${index}.when: a token channel says how a one-to-one conversation is recognised`,
			)
		}
		if (rule.kind !== "direct" && rule.mention === undefined) {
			throw new Error(
				`${at}.messages.${index}.mention: a token channel admits a shared conversation only on a mention of the bot`,
			)
		}
	}
}

const oauthClientAuth = ["client_secret_post", "client_secret_basic", "none"]

/** An OAuth credential the API accepts carries its token in one header with one placeholder. */
function validateApiOAuth(api: unknown, credentials: Record<string, unknown>) {
	if (!isMapping(api) || !Array.isArray(api.accepts)) {
		return
	}
	for (const [index, acceptance] of api.accepts.entries()) {
		const credential = isMapping(acceptance) ? credentials[String(acceptance.credential)] : null
		const send = isMapping(acceptance) ? acceptance.send : undefined
		if (!isMapping(credential) || credential.type !== "oauth" || send === undefined) {
			continue
		}
		if (
			!isMapping(send) ||
			typeof send.header !== "string" ||
			typeof send.value !== "string" ||
			[...send.value.matchAll(/\{[A-Za-z][A-Za-z0-9_-]*\}/gu)].length !== 1
		) {
			throw new Error(
				`reference.surfaces.api.accepts.${index}.send: expected one header with one placeholder for an OAuth access token`,
			)
		}
	}
}

function validateCredentialReferences(
	value: unknown,
	credentials: Record<string, unknown>,
	path: string,
) {
	if (value === null || typeof value !== "object") {
		return
	}
	for (const [key, field] of Object.entries(value)) {
		const at = `${path}.${key}`
		if (key === "credential") {
			if (typeof field !== "string" || !Object.hasOwn(credentials, field)) {
				throw new Error(`${at}: expected a declared credential`)
			}
		} else {
			validateCredentialReferences(field, credentials, at)
		}
	}
}

const providerFormats = [
	"anthropic-messages",
	"gemini-generate-content",
	"openai-responses",
	"openai-completions",
]
const modelKeys = [
	"request",
	"send",
	"headers",
	"items",
	"id",
	"name",
	"context_window",
	"max_output",
	"only",
]

function validateModels(models: Record<string, unknown>, path: string) {
	for (const key of Object.keys(models)) {
		if (!modelKeys.includes(key)) {
			throw new Error(`${path}.${key}: expected one of ${modelKeys.join(", ")}`)
		}
	}
	const { request, items } = models
	if (request !== undefined) {
		if (typeof request !== "string" || !request.startsWith("GET https://")) {
			throw new Error(`${path}.request: expected GET and an HTTPS address`)
		}
		requireHttps(request.slice("GET ".length), `${path}.request`)
	}
	if (Object.hasOwn(models, "send")) {
		validateSend(models.send, `${path}.send`)
		if (
			isMapping(models.send) &&
			(models.send.path !== undefined || models.send.query !== undefined)
		) {
			throw new Error(`${path}.send: model lists use header credentials`)
		}
	}
	if (isMapping(models.headers)) {
		for (const [name, value] of Object.entries(models.headers)) {
			requireText(value, `${path}.headers.${name}`)
		}
	} else if (models.headers !== undefined) {
		throw new Error(`${path}.headers: expected header names and values`)
	}
	if (items !== undefined && (typeof items !== "string" || !isModelPath(items))) {
		throw new Error(`${path}.items: expected a dotted path to the list`)
	}
	for (const key of ["id", "name", "context_window", "max_output"]) {
		const template = models[key]
		if (template === undefined) {
			continue
		}
		const parts = typeof template === "string" ? modelTemplate(template) : null
		if (parts === null) {
			throw new Error(`${path}.${key}: expected a template with one {dotted.path} placeholder`)
		}
		if ((key === "context_window" || key === "max_output") && parts.before + parts.after !== "") {
			throw new Error(`${path}.${key}: expected one {dotted.path} placeholder and no other text`)
		}
	}
	if (isMapping(models.only) && Object.keys(models.only).every(isModelPath)) {
		for (const [field, value] of Object.entries(models.only)) {
			if (value !== null && !["string", "number", "boolean"].includes(typeof value)) {
				throw new Error(`${path}.only.${field}: expected text, a number, true, false, or null`)
			}
		}
	} else if (models.only !== undefined) {
		throw new Error(`${path}.only: expected dotted paths mapped to required values`)
	}
}

export function validateReference(
	reference: unknown,
	folder: string,
	{ requireSources = true }: { readonly requireSources?: boolean } = {},
) {
	if (reference === undefined) {
		return
	}
	const provider = folder === "providers"
	if (
		!isMapping(reference) ||
		typeof reference.domain !== "string" ||
		reference.domain.trim() === "" ||
		!isMapping(reference.credentials) ||
		!isMapping(reference.sources) ||
		(requireSources && Object.keys(reference.sources).length === 0)
	) {
		throw new Error("Invalid vendor domain, credentials, or sources")
	}

	for (const [name, credential] of Object.entries(reference.credentials)) {
		validateCredential(credential, `reference.credentials.${name}`)
	}
	for (const [name, source] of Object.entries(reference.sources)) {
		if (
			!isMapping(source) ||
			typeof source.read !== "string" ||
			!/^\d{4}-\d{2}-\d{2}$/u.test(source.read) ||
			!Array.isArray(source.from) ||
			source.from.length === 0 ||
			source.from.some(
				(url) => typeof url !== "string" || !/^https:\/\//u.test(url) || !URL.canParse(url),
			)
		) {
			throw new Error(`Invalid sources for ${name}`)
		}
	}
	validateSettings(reference)
	if (provider) {
		if (
			(reference.kind !== "direct" && reference.kind !== "gateway") ||
			!Array.isArray(reference.speaks) ||
			reference.speaks.length === 0 ||
			!(reference.models === undefined || isMapping(reference.models))
		) {
			throw new Error("Invalid provider protocols")
		}
		for (const [index, protocol] of reference.speaks.entries()) {
			const at = `reference.speaks.${index}`
			if (!isMapping(protocol)) {
				throw new Error(`${at}: expected a protocol mapping`)
			}
			if (typeof protocol.format !== "string" || !providerFormats.includes(protocol.format)) {
				throw new Error(
					`${at}.format: expected ${providerFormats.slice(0, -1).join(", ")}, or ${providerFormats.at(-1)}`,
				)
			}
			requireHttps(protocol.base_url, `${at}.base_url`)
			validateSend(protocol.send, `${at}.send`)
			if (
				isMapping(protocol.send) &&
				(protocol.send.path !== undefined || protocol.send.query !== undefined)
			) {
				throw new Error(`${at}.send: inference routes use header credentials`)
			}
		}
		if (isMapping(reference.models)) {
			validateModels(reference.models, "reference.models")
		}
		validateCredentialReferences(
			{ speaks: reference.speaks, models: reference.models },
			reference.credentials,
			"reference",
		)
		return
	}

	if (
		!Array.isArray(reference.categories) ||
		!isMapping(reference.surfaces) ||
		Object.keys(reference.surfaces).length === 0
	) {
		throw new Error("Invalid service categories or surfaces")
	}
	for (const category of reference.categories) {
		if (typeof category !== "string" || !serviceCategories.has(category)) {
			throw new Error(`Unknown service category: ${category}`)
		}
	}
	const api = reference.surfaces.api
	const check = isMapping(api) && isMapping(api.check) ? api.check : undefined
	const attachment = check?.body_credential
	const bodySettings = check?.body_settings
	const checkBodyField = /^(?!(?:__proto__|constructor|prototype)$)[A-Za-z_][A-Za-z0-9_-]{0,127}$/u
	if (bodySettings !== undefined) {
		const settingIds = new Set(
			Array.isArray(reference.settings)
				? reference.settings.filter(isMapping).map((setting) => setting.id)
				: [],
		)
		if (
			!isMapping(bodySettings) ||
			Object.keys(bodySettings).length === 0 ||
			typeof check?.request !== "string" ||
			!check.request.startsWith("POST ") ||
			Object.entries(bodySettings).some(
				([field, setting]) =>
					!checkBodyField.test(field) ||
					typeof setting !== "string" ||
					!settingIds.has(setting) ||
					(isMapping(check.body) && Object.hasOwn(check.body, field)) ||
					(isMapping(attachment) && attachment.field === field),
			)
		) {
			throw new Error(
				"reference.surfaces.api.check.body_settings: expected unused JSON fields mapped to declared settings on POST",
			)
		}
	}
	if (attachment !== undefined) {
		const accepted =
			isMapping(attachment) && isMapping(api) && isList(api.accepts)
				? api.accepts.find(
						(option) => isMapping(option) && option.credential === attachment.credential,
					)
				: undefined
		const credential =
			isMapping(attachment) &&
			typeof attachment.credential === "string" &&
			Object.hasOwn(reference.credentials, attachment.credential)
				? reference.credentials[attachment.credential]
				: undefined
		if (
			!isMapping(attachment) ||
			typeof attachment.field !== "string" ||
			!checkBodyField.test(attachment.field) ||
			!isMapping(accepted) ||
			accepted.send !== undefined ||
			!isMapping(credential) ||
			credential.type !== "secret" ||
			!isList(credential.fields) ||
			credential.fields.length !== 1 ||
			(isMapping(credential.fields[0]) && credential.fields[0].secret === false) ||
			typeof check?.request !== "string" ||
			!check.request.startsWith("POST ") ||
			(isMapping(check.body) && Object.hasOwn(check.body, attachment.field))
		) {
			throw new Error(
				"reference.surfaces.api.check.body_credential: expected one accepted secret and an unused JSON field on POST",
			)
		}
	}
	const channel = reference.surfaces.channel
	if (
		isMapping(channel) &&
		isMapping(channel.resource_notification) &&
		(!isMapping(reference.credentials) ||
			typeof channel.resource_notification.credential !== "string" ||
			!Object.hasOwn(reference.credentials, channel.resource_notification.credential))
	) {
		throw new Error(
			"reference.surfaces.channel.resource_notification requires a declared read credential",
		)
	}
	if (isMapping(channel) && isMapping(channel.form_message_lookup)) {
		const rule = channel.form_message_lookup
		const { api, events } = reference.surfaces
		const verifier = isMapping(events) ? events.verify : undefined
		const accepted =
			isMapping(api) && isList(api.accepts)
				? api.accepts.find((option) => isMapping(option) && option.credential === rule.credential)
				: undefined
		if (
			!isMapping(api) ||
			typeof api.base_url !== "string" ||
			api.base_url.includes("{") ||
			!isMapping(accepted) ||
			!isMapping(accepted.send) ||
			"body" in accepted.send ||
			"path" in accepted.send ||
			"query" in accepted.send ||
			!isMapping(verifier) ||
			verifier.signed_content !== "{url}{form_sorted}" ||
			!isMapping(channel.reply) ||
			channel.reply.credential !== rule.credential
		) {
			throw new Error(
				"reference.surfaces.channel.form_message_lookup requires signed form notification and a fixed API origin accepting the reply credential",
			)
		}
	}
	if (isMapping(channel)) {
		const { events } = reference.surfaces
		for (const [index, rule] of (Array.isArray(channel.messages)
			? channel.messages
			: []
		).entries()) {
			if (!isMapping(rule)) {
				continue
			}
			const at = `reference.surfaces.channel.messages.${index}`
			for (const field of ["space", "sender", "text", "thread"]) {
				if (JSON.stringify(rule[field] ?? null).includes("{delivery.")) {
					throw new Error(`${at}.${field}: the delivery ID is available to the message id only`)
				}
			}
			if (
				typeof rule.id === "string" &&
				rule.id.includes("{delivery.") &&
				(rule.id !== "{delivery.id}" || !isMapping(events) || !nonempty(events.event_id))
			) {
				throw new Error(`${at}.id: expected {delivery.id} alone and a declared events.event_id`)
			}
		}
	}
	validateTokenChannel(reference.surfaces.events, channel)
	const signed = isMapping(channel) ? channel.signed_conversation : undefined
	if (isMapping(signed) && signed.request === undefined) {
		const api = reference.surfaces.api
		const check = isMapping(api) ? api.check : undefined
		if (
			!isMapping(check) ||
			typeof check.request !== "string" ||
			!check.request.startsWith("GET ") ||
			!Array.isArray(reference.settings) ||
			!reference.settings.some(
				(setting) => isMapping(setting) && setting.id === signed.identity_setting,
			) ||
			!check.request.includes(`{${String(signed.identity_setting)}}`)
		) {
			throw new Error(
				"reference.surfaces.channel.signed_conversation.identity_setting: expected a setting used in the API credential check",
			)
		}
	}
	const resourceConversation = isMapping(signed) && signed.request !== undefined
	if (isMapping(channel) && (resourceConversation || channel.shared_conversation !== undefined)) {
		const api = reference.surfaces.api
		const reply = channel.reply
		const accepted =
			isMapping(api) && isList(api.accepts) && isMapping(reply)
				? api.accepts.find(
						(credential) => isMapping(credential) && credential.credential === reply.credential,
					)
				: undefined
		if (
			!isMapping(api) ||
			!nonempty(api.base_url) ||
			!isMapping(accepted) ||
			!isMapping(accepted.send)
		) {
			const path = resourceConversation
				? "signed_conversation.request"
				: "shared_conversation.check"
			throw new Error(
				`reference.surfaces.channel.${path}: expected an API accepting the reply credential`,
			)
		}
	}
	for (const [name, surface] of Object.entries(reference.surfaces)) {
		if (
			!referenceSurfaces.includes(name) ||
			(name === "cli" || name === "poll"
				? !Array.isArray(surface) || surface.length === 0 || !surface.every(isMapping)
				: !isMapping(surface))
		) {
			throw new Error(`Invalid service surface ${name}`)
		}
		if (name === "poll" && Array.isArray(surface)) {
			for (const [index, poll] of surface.entries()) {
				const path = `reference.surfaces.poll.${index}`
				if (
					!isMapping(poll) ||
					!isMapping(poll.cursor) ||
					!isMapping(poll.occurred_at) ||
					typeof poll.items !== "string" ||
					!Array.isArray(poll.examples) ||
					(requireSources && poll.examples.length === 0)
				) {
					throw new Error(`${path}: expected a poll definition with a position and vendor example`)
				}
				for (const field of ["id", "summary", "credential", "request", "item_id"]) {
					requireText(poll[field], `${path}.${field}`)
				}
				for (const [exampleIndex, example] of poll.examples.entries()) {
					const at = `${path}.examples.${exampleIndex}`
					if (!isMapping(example)) {
						throw new Error(`${at}: expected a poll example`)
					}
					const request = example.request
					if (
						request !== undefined &&
						(!isMapping(request) ||
							!hasOnlyKeys(request, ["url", "headers"]) ||
							!resolvedHttps(request.url) ||
							(request.headers !== undefined && !stringMap(request.headers)))
					) {
						throw new Error(
							`${at}.request: expected a resolved HTTPS URL and optional string headers`,
						)
					}
				}
				const timestampPath = poll.occurred_at.value
				if (Array.isArray(timestampPath)) {
					if (timestampPath.length === 0) {
						throw new Error(`${path}.occurred_at.value: expected a field path`)
					}
					for (const segment of timestampPath) {
						requireText(segment, `${path}.occurred_at.value`)
					}
				} else {
					requireText(timestampPath, `${path}.occurred_at.value`)
				}
				const cursor = poll.cursor
				requireText(cursor.parameter, `${path}.cursor.parameter`)
				if (cursor.stream_link_header !== undefined && cursor.kind !== "opaque") {
					throw new Error(`${path}.cursor.stream_link_header: expected an opaque cursor`)
				}
				const pageParameter =
					cursor.kind === "opaque" ? cursor.initial_parameter : cursor.page_parameter
				let endParameter: string | undefined
				if (cursor.kind === "opaque") {
					for (const field of ["parameter", "initial_parameter"]) {
						const value = cursor[field]
						if (typeof value !== "string" || !/^[A-Za-z][A-Za-z0-9_-]*$/u.test(value)) {
							throw new Error(`${path}.cursor.${field}: expected a query parameter name`)
						}
					}
					if (cursor.stream_link_header !== undefined) {
						if (
							cursor.stream_link_header !== "link" ||
							cursor.token_link_field !== undefined ||
							cursor.token_field !== undefined ||
							cursor.token_from_item_id !== undefined ||
							cursor.end_field !== undefined ||
							cursor.initial_range !== undefined
						) {
							throw new Error(
								`${path}.cursor.stream_link_header: expected the Link header as the only continuation for an open stream`,
							)
						}
					} else if (cursor.token_link_field === undefined) {
						requireText(cursor.token_field, `${path}.cursor.token_field`)
					} else {
						requireText(cursor.token_link_field, `${path}.cursor.token_link_field`)
						if (cursor.token_field !== undefined || cursor.token_from_item_id !== undefined) {
							throw new Error(
								`${path}.cursor.token_link_field: expected a continuation URL as the only token source`,
							)
						}
					}
					if (cursor.end_field !== undefined) {
						requireText(cursor.end_field, `${path}.cursor.end_field`)
					}
					if (
						cursor.initial_unit !== undefined &&
						cursor.initial_unit !== "s" &&
						cursor.initial_unit !== "iso"
					) {
						throw new Error(`${path}.cursor.initial_unit: expected s or iso`)
					}
					const delay = cursor.initial_delay_seconds
					if (
						(cursor.initial_unit !== "iso" || delay !== undefined) &&
						(typeof delay !== "number" || !Number.isSafeInteger(delay) || delay < 1)
					) {
						throw new Error(
							`${path}.cursor.initial_delay_seconds: expected a positive delay in seconds`,
						)
					}
					if (cursor.token_from_item_id !== undefined && cursor.token_from_item_id !== true) {
						throw new Error(
							`${path}.cursor.token_from_item_id: expected true when using the last item ID`,
						)
					}
					const range = cursor.initial_range
					if (range !== undefined) {
						if (
							!isMapping(range) ||
							cursor.initial_unit !== "iso" ||
							delay !== undefined ||
							typeof range.end_parameter !== "string" ||
							!/^[A-Za-z][A-Za-z0-9_-]*$/u.test(range.end_parameter) ||
							typeof range.max_seconds !== "number" ||
							!Number.isSafeInteger(range.max_seconds) ||
							range.max_seconds < 1 ||
							typeof range.lag_seconds !== "number" ||
							!Number.isSafeInteger(range.lag_seconds) ||
							range.lag_seconds < 0 ||
							range.lag_seconds >= range.max_seconds
						) {
							throw new Error(
								`${path}.cursor.initial_range: expected an ISO range with a separate end parameter and bounded lag`,
							)
						}
						endParameter = range.end_parameter
					}
					const reserved =
						endParameter === undefined
							? [cursor.parameter, pageParameter]
							: [cursor.parameter, pageParameter, endParameter]
					const query = poll.query
					if (
						new Set(reserved).size !== reserved.length ||
						(isMapping(query) &&
							reserved.some((name) => typeof name === "string" && Object.hasOwn(query, name)))
					) {
						throw new Error(
							`${path}.query: expected distinct opaque cursor parameters outside the fixed query`,
						)
					}
				} else if (cursor.kind === "sequence") {
					const { parameter, initial, next_field: next, more_field: more } = cursor
					if (
						typeof parameter !== "string" ||
						!/^[A-Za-z][A-Za-z0-9_-]*$/u.test(parameter) ||
						typeof initial !== "number" ||
						!Number.isSafeInteger(initial) ||
						initial < 1
					) {
						throw new Error(
							`${path}.cursor: expected a sequence parameter and a positive initial position`,
						)
					}
					requireJsonField(next, `${path}.cursor.next_field`)
					requireJsonField(more, `${path}.cursor.more_field`)
					if (next === more || (isMapping(poll.query) && Object.hasOwn(poll.query, parameter))) {
						throw new Error(
							`${path}.cursor: expected separate sequence fields and no fixed query position`,
						)
					}
				} else if (cursor.kind === "window_offset") {
					for (const field of ["parameter", "end_parameter", "page_parameter"]) {
						const value = cursor[field]
						if (typeof value !== "string" || !/^[A-Za-z][A-Za-z0-9_-]*$/u.test(value)) {
							throw new Error(`${path}.cursor.${field}: expected a query parameter name`)
						}
					}
					for (const field of ["offset_field", "limit_field", "more_field", "ordinal_field"]) {
						requireText(cursor[field], `${path}.cursor.${field}`)
					}
					const { precision_ms: precision, max_seconds: seconds, max_records: records } = cursor
					if (
						typeof precision !== "number" ||
						!Number.isSafeInteger(precision) ||
						precision < 1 ||
						typeof seconds !== "number" ||
						!Number.isSafeInteger(seconds * 1000) ||
						seconds < 1 ||
						(seconds * 1000) % precision !== 0 ||
						typeof records !== "number" ||
						!Number.isSafeInteger(records) ||
						records < 1
					) {
						throw new Error(
							`${path}.cursor: expected a bounded offset window with aligned precision`,
						)
					}
					requireText(cursor.end_parameter, `${path}.cursor.end_parameter`)
					endParameter = cursor.end_parameter
					const reserved = [cursor.parameter, endParameter, pageParameter]
					const query = poll.query
					if (
						new Set(reserved).size !== reserved.length ||
						(isMapping(query) &&
							reserved.some((name) => typeof name === "string" && Object.hasOwn(query, name)))
					) {
						throw new Error(
							`${path}.query: expected distinct window cursor parameters outside the fixed query`,
						)
					}
				} else if (cursor.kind === "watermark") {
					for (const field of ["parameter", "page_parameter"]) {
						const value = cursor[field]
						if (
							typeof value !== "string" ||
							!/^[A-Za-z][A-Za-z0-9_-]*(?:\[[A-Za-z][A-Za-z0-9_-]*\])?$/u.test(value)
						) {
							throw new Error(`${path}.cursor.${field}: expected a query parameter name`)
						}
					}
					const {
						precision_ms: precision,
						next,
						unit,
						settle_seconds: settle,
						value_template: template,
					} = cursor
					const nextFields = isMapping(next) ? Object.entries(next) : []
					const validNext =
						nextFields.length === 1 &&
						nextFields.every(
							([name, value]) =>
								(name === "link_field" || name === "token_field") &&
								typeof value === "string" &&
								/^[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)*$/u.test(value),
						)
					if (
						typeof precision !== "number" ||
						!Number.isSafeInteger(precision) ||
						precision < 1 ||
						!validNext ||
						(unit !== undefined && unit !== "iso" && unit !== "ms" && unit !== "s") ||
						(unit === "s" && precision % 1000 !== 0) ||
						(settle !== undefined &&
							(typeof settle !== "number" ||
								!Number.isSafeInteger(settle) ||
								settle < 0 ||
								settle > 86_400)) ||
						(template !== undefined &&
							(typeof template !== "string" ||
								template.length > 256 ||
								!/^[^{}]*\{watermark\}[^{}]*$/u.test(template)))
					) {
						throw new Error(
							`${path}.cursor: expected a timestamp watermark, query template, and continuation field`,
						)
					}
					const query = poll.query
					if (
						cursor.parameter === pageParameter ||
						(isMapping(query) &&
							[cursor.parameter, pageParameter].some(
								(name) => typeof name === "string" && Object.hasOwn(query, name),
							))
					) {
						throw new Error(
							`${path}.query: expected distinct watermark cursor parameters outside the fixed query`,
						)
					}
				} else {
					requireText(cursor.page_parameter, `${path}.cursor.page_parameter`)
					if (
						cursor.kind !== undefined ||
						typeof cursor.precision_ms !== "number" ||
						!Number.isSafeInteger(cursor.precision_ms) ||
						cursor.precision_ms < 1
					) {
						throw new Error(
							`${path}.cursor: expected a numeric page and positive timestamp precision`,
						)
					}
					const maxPages = cursor.max_pages
					if (
						maxPages !== undefined &&
						(typeof maxPages !== "number" ||
							!Number.isSafeInteger(maxPages) ||
							maxPages < 1 ||
							maxPages >= 100_000_000 ||
							poll.page_size_parameter === undefined)
					) {
						throw new Error(
							`${path}.cursor.max_pages: expected a positive page cap with an explicit page size`,
						)
					}
				}
				const parameter = poll.page_size_parameter
				const minimum = poll.minimum_page_size
				if (
					minimum !== undefined &&
					(typeof minimum !== "number" ||
						!Number.isSafeInteger(minimum) ||
						minimum < 1 ||
						parameter === undefined)
				) {
					throw new Error(
						`${path}.minimum_page_size: expected a positive minimum with an explicit page size`,
					)
				}
				if (
					(cursor.kind === "window_offset" ||
						cursor.kind === "watermark" ||
						cursor.kind === "sequence" ||
						cursor.stream_link_header !== undefined) &&
					parameter === undefined
				) {
					throw new Error(`${path}.page_size_parameter: expected a bounded page size query field`)
				}
				if (parameter !== undefined) {
					const size =
						typeof parameter === "string" && isMapping(poll.query)
							? poll.query[parameter]
							: undefined
					if (
						typeof size !== "number" ||
						!Number.isSafeInteger(size) ||
						size < (typeof minimum === "number" ? minimum : 1) ||
						size > 100 ||
						parameter === cursor.parameter ||
						parameter === pageParameter ||
						parameter === endParameter
					) {
						throw new Error(
							`${path}.page_size_parameter: expected a separate bounded page size query field`,
						)
					}
				}
			}
		}
		if (name !== "cli" && name !== "poll" && isMapping(surface)) {
			validateSurface(
				name,
				surface,
				`reference.surfaces.${name}`,
				isMapping(reference.surfaces.events) && reference.surfaces.events.batch !== undefined,
			)
		}
	}
	validateCredentialReferences(reference.surfaces, reference.credentials, "reference.surfaces")
	validateApiOAuth(reference.surfaces.api, reference.credentials)
}
