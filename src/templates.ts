import { encodeBase64 } from "./signatures.ts"
import type { CredentialSend, SettingField } from "./definition.js"

export type Values = Readonly<Record<string, string>>
const settingPlaceholder = /\{(?:settings\.)?([a-z][a-z0-9_]*)(?:\.([a-z][a-z0-9_]*))?\}/gu
const valuePlaceholder = /\{([A-Za-z][A-Za-z0-9_]*)\}/gu
const dnsName = /^(?:[a-z\d](?:[a-z\d-]{0,61}[a-z\d])?\.)*[a-z\d](?:[a-z\d-]{0,61}[a-z\d])?$/iu

export const settingNames = (template: string) =>
	new Set(Array.from(template.matchAll(settingPlaceholder), ([, id]) => id))

export const valueNames = (template: string) =>
	new Set(
		Array.from(template.matchAll(valuePlaceholder), ([, name]) => name).filter(
			(name) => name !== undefined,
		),
	)

function fillCredential(template: string, values: Values): string {
	return template.replaceAll(valuePlaceholder, (_, name: string) => {
		const value = Object.hasOwn(values, name) ? values[name] : undefined
		if (typeof value !== "string" || value === "") {
			throw new Error(`Missing credential field: ${name}`)
		}
		return value
	})
}

export function checkedSetting(
	field: SettingField,
	value: string | undefined,
	maxLength = Infinity,
): string {
	const { id } = field
	if (typeof value !== "string" || value === "") {
		throw new Error(`Missing setting: ${id}`)
	}
	if (
		value.length > maxLength ||
		(field.pattern !== undefined && !new RegExp(field.pattern, "u").test(value))
	) {
		throw new Error(`Invalid setting: ${id}`)
	}
	if (field.choices !== undefined && !field.choices.some((choice) => choice.value === value)) {
		throw new Error(`Invalid choice for setting: ${id}`)
	}
	return value
}

export function headersForSettings(
	templates: Readonly<Record<string, string>> | undefined,
	fields: ReadonlyArray<SettingField> = [],
	settings: Values = {},
	headers = new Headers(),
): Headers {
	for (const [name, template] of Object.entries(templates ?? {})) {
		const referenced = settingNames(template)
		const values = { ...settings }
		for (const field of fields) {
			if (referenced.has(field.id)) {
				values[field.id] = checkedSetting(
					field,
					Object.hasOwn(settings, field.id) ? settings[field.id] : field.default,
				)
			}
		}
		headers.set(name, fillCredential(template, values))
	}
	return headers
}

function fillSetting(
	field: SettingField,
	input: string | undefined,
	member: string | undefined,
	hostname: boolean,
): string {
	const { id } = field
	const value = checkedSetting(field, input, 253)
	if (field.choices !== undefined) {
		const selected = field.choices.find((choice) => choice.value === value)
		if (member !== undefined) {
			const host =
				selected !== undefined && Object.hasOwn(selected.hosts, member)
					? selected.hosts[member]
					: undefined
			if (host === undefined || !dnsName.test(host)) {
				throw new Error(`Missing host mapping for setting: ${id}`)
			}
			return host
		}
	} else if (member !== undefined) {
		throw new Error(`Missing host mapping for setting: ${id}`)
	}
	if (hostname) {
		if (!dnsName.test(value)) {
			throw new Error(`Invalid hostname for setting: ${id}`)
		}
		const host = value.toLowerCase()
		const allowed = field.host?.suffixes
		if (
			field.host?.owner_named !== true &&
			allowed !== undefined &&
			!allowed.some((suffix) => host === suffix || host.endsWith("." + suffix))
		) {
			throw new Error(`Hostname outside the allowed suffixes for setting: ${id}`)
		}
		return host
	}
	if (value === "." || value === "..") {
		throw new Error(`Invalid path setting: ${id}`)
	}
	return encodeURIComponent(value)
}

/** Expand a declared HTTPS address template. The host decides where to send requests. */
export function integrationUrl(
	template: string,
	fields: ReadonlyArray<SettingField> = [],
	values: Values = {},
): URL {
	const parts = /^https:\/\/([^/?#]+)(\/[^?#]*)?$/u.exec(template)
	if (parts === null || /[\s\\]/u.test(template)) {
		throw new Error("Expected an HTTPS integration address.")
	}
	const fill = (segment: string, hostname: boolean) =>
		segment.replaceAll(settingPlaceholder, (_, id: string, member?: string) => {
			const field = fields.find((field) => field.id === id)
			if (field === undefined) {
				throw new Error(`Unknown setting in integration address: ${id}`)
			}
			return fillSetting(
				field,
				Object.hasOwn(values, id) ? values[id] : field.default,
				member,
				hostname,
			)
		})
	const address = `https://${fill(parts[1] ?? "", true)}${fill(parts[2] ?? "", false)}`
	if (/[{}]/u.test(address)) {
		throw new Error("Invalid integration address template.")
	}
	const url = new URL(address)
	if (url.username !== "" || url.password !== "" || url.search !== "" || url.hash !== "") {
		throw new Error("An integration address cannot include credentials, a query, or a fragment.")
	}
	return url
}

const utf8 = new TextEncoder()

/** The query parameter a credential travels in, or null when it is sent another way. */
export function queryForCredential(
	send: CredentialSend | undefined,
	values: Values,
): readonly [name: string, value: string] | null {
	if (send === undefined || !("query" in send)) {
		return null
	}
	const fields = Object.keys(values)
	const field = Object.hasOwn(values, "token") || fields.length !== 1 ? "token" : fields[0]
	const value = field !== undefined && Object.hasOwn(values, field) ? values[field] : undefined
	if (typeof value !== "string" || value === "") {
		throw new Error("Missing credential field: token")
	}
	return [send.query, value]
}

export function headersForCredential(send: CredentialSend | undefined, values: Values): Headers {
	const headers = new Headers()
	const set = (name: string, value: string) => {
		try {
			headers.set(name, value)
		} catch {
			throw new Error(`Invalid connector header: ${name}`)
		}
	}
	if (send === undefined || "path" in send || "query" in send) {
		return headers
	}
	if ("basic" in send) {
		const username = fillCredential(send.basic.username, values)
		if (username.includes(":")) {
			throw new Error("Basic authentication usernames cannot contain a colon.")
		}
		const password = fillCredential(send.basic.password, values)
		set("authorization", "Basic " + encodeBase64(utf8.encode(username + ":" + password)))
	} else {
		set(send.header, fillCredential(send.value, values))
		for (const [name, template] of Object.entries(send.headers ?? {})) {
			set(name, fillCredential(template, values))
		}
	}
	return headers
}
