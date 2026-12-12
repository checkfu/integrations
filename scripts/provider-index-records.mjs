import { addressKey } from "./index-records.mjs"

const formats = {
	"openai-completions": "Authorization",
	"openai-responses": "Authorization",
	"anthropic-messages": "x-api-key",
}

/** The ids and hosts an indexed provider may never reuse: every curated id, route host and domain. */
export function curatedProviders(definitions) {
	const hosts = new Set()
	for (const { reference } of definitions) {
		hosts.add(reference.domain.toLowerCase())
		for (const { base_url } of reference.speaks) {
			const host = /^https:\/\/([^/?#]+)/u.exec(base_url)?.[1]
			if (host !== undefined && !/[{}]/u.test(host)) {
				hosts.add(host.toLowerCase())
			}
		}
	}
	return {
		ids: new Set(definitions.map(({ id }) => id)),
		hosts: [...hosts].sort((left, right) => left.localeCompare(right, "en")),
	}
}

export function imitatesCurated(row, curated) {
	return (
		curated.ids.has(row.id) ||
		curated.hosts.some((host) => row.domain === host || row.domain.endsWith("." + host))
	)
}

const sameAddress = (left, right) =>
	left.base_url === right.base_url && left.format === right.format

/**
 * Choose the rows of the next index from converted feed entries. Drops an entry that reuses a
 * curated id or host, keeps the smallest id for each base address, and carries the first-seen date
 * and the probe history of an entry whose address did not change.
 */
export function importedRows(candidates, previous, curated) {
	const earlier = new Map(previous.map((row) => [row.id, row]))
	const byAddress = new Map()
	const counts = { accepted: candidates.length, curated: 0, duplicates: 0 }
	for (const row of candidates) {
		if (imitatesCurated(row, curated)) {
			counts.curated++
			continue
		}
		const key = addressKey(row.base_url)
		const held = byAddress.get(key)
		if (held !== undefined) {
			counts.duplicates++
		}
		if (held === undefined || row.id < held.id) {
			byAddress.set(key, row)
		}
	}
	const rows = [...byAddress.values()]
		.map((row) => {
			const before = earlier.get(row.id)
			if (before === undefined) {
				return row
			}
			const { checked, status, failedWeeks, lastFailureWeek } = before
			return {
				...row,
				found: before.found,
				...(sameAddress(before, row) && checked !== undefined
					? {
							checked,
							status,
							failedWeeks,
							...(lastFailureWeek === undefined ? {} : { lastFailureWeek }),
						}
					: {}),
			}
		})
		.sort((left, right) => (left.id < right.id ? -1 : 1))
	return { rows, counts }
}

/** The model list address a probe asks, with no credential. */
export function probeAddress(row) {
	return row.base_url + (row.format === "anthropic-messages" ? "/v1/models" : "/models")
}

/** 200, 401 and 403 show a live API that lists publicly or asks for a key. */
export const answersAsApi = (status) => status === 200 || status === 401 || status === 403

/**
 * Record one probe. A row that has never answered is left out until it does; a row that stops
 * answering is stale, and gone after four unsuccessful weeks in a row.
 */
export function providerObservation(row, live, date) {
	const { checked, status, failedWeeks, lastFailureWeek, ...candidate } = row
	if (live) {
		return { ...candidate, checked: date, status: "active", failedWeeks: 0 }
	}
	if (checked === undefined) {
		return null
	}
	const week = Math.floor((Date.parse(date + "T00:00:00Z") + 3 * 86_400_000) / 604_800_000)
	const failed =
		status === "gone" || lastFailureWeek === week
			? failedWeeks
			: lastFailureWeek === week - 1
				? failedWeeks + 1
				: 1
	return {
		...candidate,
		checked: date,
		status: failed >= 4 ? "gone" : "stale",
		failedWeeks: failed,
		lastFailureWeek: week,
	}
}

export function readRows(text) {
	return text
		.split("\n")
		.filter(Boolean)
		.map((line) => JSON.parse(line))
}

export const writeRows = (rows) => rows.map((row) => JSON.stringify(row)).join("\n") + "\n"

function date(value) {
	return (
		typeof value === "string" &&
		/^\d{4}-\d\d-\d\d$/u.test(value) &&
		Number.isFinite(Date.parse(value)) &&
		new Date(value).toISOString().slice(0, 10) === value
	)
}

function qualify(row) {
	const {
		id,
		name,
		domain,
		base_url,
		format,
		header,
		environment,
		source,
		source_id,
		found,
		checked,
		status,
		failedWeeks,
		documentation,
	} = row
	const address = URL.parse(base_url)
	const reference = documentation === undefined ? null : URL.parse(documentation)
	if (
		typeof id !== "string" ||
		!/^[a-z][a-z0-9-]{0,63}$/u.test(id) ||
		typeof name !== "string" ||
		name.trim().length === 0 ||
		name.length > 128 ||
		address === null ||
		address.href.replace(/\/$/u, "") !== base_url ||
		address.protocol !== "https:" ||
		address.port !== "" ||
		address.username !== "" ||
		address.password !== "" ||
		/[?#{}]/u.test(base_url) ||
		address.hostname !== domain ||
		!Object.hasOwn(formats, format) ||
		formats[format] !== header ||
		(environment !== undefined && !/^[A-Z][A-Z0-9_]{0,127}$/u.test(environment)) ||
		source !== "models.dev" ||
		source_id !== id ||
		(documentation !== undefined &&
			(reference === null ||
				reference.protocol !== "https:" ||
				reference.href !== documentation ||
				documentation.length > 300)) ||
		!date(found) ||
		!date(checked) ||
		checked < found ||
		!Number.isSafeInteger(failedWeeks) ||
		failedWeeks < 0 ||
		status !== (failedWeeks === 0 ? "active" : failedWeeks < 4 ? "stale" : "gone")
	) {
		throw new Error(
			"Expected source, public HTTPS base address, wire format, and probe date for an indexed provider",
		)
	}
	return {
		id,
		name,
		domain,
		base_url,
		format,
		header,
		...(environment === undefined ? {} : { environment }),
		tier: "indexed",
		source,
		source_id,
		found,
		checked,
		status,
		...(documentation === undefined ? {} : { documentation }),
	}
}

/** Read the committed provider index. An entry that imitates a curated provider is an error. */
export function verifiedProviderIndex(text, curated) {
	const ids = new Set()
	const addresses = new Set()
	const rows = []
	let last = ""
	for (const [line, input] of text.split("\n").entries()) {
		if (input === "") {
			continue
		}
		let row
		try {
			row = qualify(JSON.parse(input))
		} catch (error) {
			throw new Error(`Invalid indexed provider on line ${line + 1}`, { cause: error })
		}
		const key = addressKey(row.base_url)
		if (imitatesCurated(row, curated)) {
			throw new Error(`Indexed provider ${row.id} reuses a curated id or host`)
		}
		if (ids.has(row.id) || addresses.has(key) || row.id <= last) {
			throw new Error(`Indexed provider ${row.id} is duplicated or out of order`)
		}
		ids.add(row.id)
		addresses.add(key)
		last = row.id
		rows.push(row)
	}
	return rows
}
