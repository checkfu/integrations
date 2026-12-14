import { isList } from "./json.js"
import { renderChannelFields } from "./channel-admission.js"
import type { ChannelAction, ChannelDelivery } from "./channel-messages.js"
import type { ChannelActionReceiveRule, ChannelSurface, JsonObject } from "./definition.js"
import { bodyValue, isRecord, nonempty, renderValue } from "./webhook-values.js"

export const deliveredBase = /^\{(body\.[A-Za-z][A-Za-z0-9_.-]*)\}$/u

/** A delivered service address, kept only when it is plain HTTPS on a host the definition lists. */
export function confinedBase(
	value: unknown,
	hosts: ReadonlyArray<string> | undefined,
): string | null {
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

export function textValue(value: unknown): string | null {
	return typeof value === "number" && Number.isSafeInteger(value) ? String(value) : nonempty(value)
}

export function conditionsMatch<T>(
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

function decodedPress(
	rule: ChannelActionReceiveRule,
	payload: unknown,
): Readonly<Record<string, unknown>> | undefined {
	if (rule.decode === undefined) {
		return isRecord(payload) ? payload : undefined
	}
	const text = bodyValue(payload, rule.decode)
	if (typeof text !== "string" || text.length > 256 * 1024) {
		return undefined
	}
	try {
		const decoded: unknown = JSON.parse(text)
		return isRecord(decoded) ? decoded : undefined
	} catch {
		return undefined
	}
}

export function afterLast(value: string | null, marker: string | undefined): string | null {
	if (value === null || marker === undefined) {
		return value
	}
	const at = value.lastIndexOf(marker)
	return at === -1 ? null : nonempty(value.slice(at + marker.length))
}

export function interpretAction(
	rules: ChannelSurface,
	proof: ChannelDelivery["proof"],
	event: string | null,
	payload: unknown,
	deliveryId: string | null,
	signedAccount: string | null,
	nested?: { readonly selector: string; readonly item: Readonly<Record<string, unknown>> },
): { readonly account: string | null; readonly action: ChannelAction } | null {
	for (const rule of rules.actions?.receive ?? []) {
		if ((rule.event ?? null) !== event || rule.each !== nested?.selector) {
			continue
		}
		const body = decodedPress(rule, payload)
		const readBody = (name: string) =>
			name.startsWith("body.") ? receiptField(body, name.slice(5)) : undefined
		const read = (name: string) =>
			name.startsWith("item.") ? receiptField(nested?.item, name.slice(5)) : readBody(name)
		const render = (template: string) => renderValue(template, (name) => textValue(read(name)))
		if (
			body === undefined ||
			!conditionsMatch(rule.when, render, read) ||
			(rule.space_starts_with !== undefined &&
				render(rule.space)?.startsWith(rule.space_starts_with) !== true)
		) {
			continue
		}
		const skipped = rule.skip_when?.some((conditions) =>
			Object.entries(conditions).every(([key, value]) => {
				const actual = render(key)
				const expected = typeof value === "string" && value.includes("{") ? render(value) : value
				return actual !== null && expected !== null && actual === String(expected)
			}),
		)
		const routeTemplate = rule.route ?? rules.route
		const claimed =
			routeTemplate === undefined
				? null
				: renderValue(routeTemplate, (name) => textValue(readBody(name)))
		const account =
			proof === "signature" ? (routeTemplate === undefined ? signedAccount : claimed) : null
		const route = proof === "jwt" ? claimed : account
		const delivered = rules.base === undefined ? undefined : deliveredBase.exec(rules.base)?.[1]
		const base =
			delivered === undefined ? null : confinedBase(readBody(delivered), rules.base_hosts)
		const rendered = render(rule.space)
		const prefix = rule.space_prefix
		const space =
			prefix === undefined || rendered === null
				? rendered
				: rendered.startsWith(prefix)
					? nonempty(rendered.slice(prefix.length))
					: null
		const id = rule.id === "{delivery.id}" ? nonempty(deliveryId) : render(rule.id)
		const sender = render(rule.sender)
		const action = render(rule.action)
		const message =
			rule.message === undefined ? null : afterLast(render(rule.message), rule.message_after)
		const thread = rule.thread?.map(render).find((part) => part !== null) ?? null
		if (
			skipped === true ||
			(rules.route_format !== undefined && !channelRouteMatches(route, rules.route_format)) ||
			(routeTemplate !== undefined && route === null) ||
			(delivered !== undefined && base === null) ||
			space === null ||
			id === null ||
			sender === null ||
			action === null ||
			action === "" ||
			(rule.message !== undefined && message === null)
		) {
			return null
		}
		const acknowledgement =
			rule.acknowledge === undefined
				? undefined
				: JSON.stringify(renderChannelFields(rule.acknowledge, (name) => textValue(read(name))))
		return {
			account,
			action: {
				id,
				kind: rule.kind,
				space,
				thread,
				sender,
				action,
				message,
				...(proof === "jwt" && route !== null ? { route } : {}),
				...(base === null ? {} : { base }),
				...(acknowledgement === undefined ? {} : { acknowledgement }),
			},
		}
	}
	return null
}

export function channelRouteMatches(route: string | null, format: ChannelSurface["route_format"]) {
	return format === undefined || (route !== null && /^[0-9]{1,256}$/u.test(route))
}

export function receiptField(payload: unknown, path: string) {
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
