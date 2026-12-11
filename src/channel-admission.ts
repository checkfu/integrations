import { isJsonArray } from "./json.js"
import type {
	ChannelAdmissionRule,
	ChannelInstallationFields,
	JsonObject,
	JsonValue,
} from "./definition.js"
import { bodyValue, isRecord, renderValue } from "./webhook-values.js"

export interface ChannelInstallation {
	readonly team: string
	readonly botUser: string
}

export interface ChannelAdmission {
	readonly deliveryId: string
	readonly appId: string
	readonly installation: ChannelInstallation
	readonly reply: { readonly space: string; readonly thread: string }
}

export function channelCoordinate(value: unknown): string | null {
	return typeof value === "string" && /^[A-Za-z0-9][A-Za-z0-9._-]{0,255}$/u.test(value)
		? value
		: null
}

export function matchesJsonFields(
	value: unknown,
	conditions: JsonObject | undefined,
	optional: boolean,
) {
	return Object.entries(conditions ?? {}).every(([path, expected]) => {
		const actual = bodyValue(value, path)
		return actual === expected || (optional && actual === undefined)
	})
}

export function channelInstallation(
	fields: ChannelInstallationFields,
	value: unknown,
): ChannelInstallation | null {
	if (
		!isRecord(value) ||
		!matchesJsonFields(value, fields.when, false) ||
		!matchesJsonFields(value, fields.when_present, true)
	) {
		return null
	}
	const team = channelCoordinate(bodyValue(value, fields.team))
	const botUser = channelCoordinate(bodyValue(value, fields.bot_user))
	return team === null || botUser === null ? null : { team, botUser }
}

/** Project routing coordinates from a signature-verified payload and mapped direct message. */
export function channelAdmission(
	rule: ChannelAdmissionRule,
	payload: unknown,
	id: string | null,
	route: { readonly account: string | null; readonly space: string; readonly sender: string },
): ChannelAdmission | null {
	const deliveryId = channelCoordinate(id)
	const appId = channelCoordinate(bodyValue(payload, rule.application))
	const message = channelCoordinate(bodyValue(payload, rule.message))
	const space = channelCoordinate(route.space)
	const sender = channelCoordinate(route.sender)
	if (
		deliveryId === null ||
		appId === null ||
		message === null ||
		space === null ||
		sender === null ||
		route.account === null ||
		!matchesJsonFields(payload, rule.when, false) ||
		!matchesJsonFields(payload, rule.when_present, true)
	) {
		return null
	}
	const parent = bodyValue(payload, rule.parent)
	const thread = parent === undefined ? message : channelCoordinate(parent)
	if (
		thread === null ||
		rule.account_fields?.some((path) => {
			const account = bodyValue(payload, path)
			return account !== undefined && account !== route.account
		})
	) {
		return null
	}

	const items = bodyValue(payload, rule.installation.items)
	if (!Array.isArray(items) || items.length !== 1) {
		return null
	}
	const installation = channelInstallation(rule.installation, items[0])
	return installation === null ||
		installation.team !== route.account ||
		installation.botUser === sender
		? null
		: { deliveryId, appId, installation, reply: { space, thread } }
}

function renderChannelBody(value: JsonValue, read: (name: string) => string | null): JsonValue {
	if (typeof value === "string") {
		return renderValue(value, read)
	}
	if (isJsonArray(value)) {
		return value.map((item) => renderChannelBody(item, read))
	}
	if (!isRecord(value)) {
		return value
	}
	return renderChannelFields(value, read)
}

export function renderChannelFields(
	value: JsonObject,
	read: (name: string) => string | null,
): JsonObject {
	return Object.fromEntries(
		Object.entries(value).flatMap(([key, field]) => {
			const rendered = renderChannelBody(field, read)
			return rendered === null ? [] : [[key, rendered]]
		}),
	)
}
