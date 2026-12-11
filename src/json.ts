// Array.isArray narrows to any[]; these guards keep the element type.
export function isList(value: unknown): value is ReadonlyArray<unknown> {
	return Array.isArray(value)
}

export function isJsonArray<T>(value: T): value is Extract<T, ReadonlyArray<unknown>> {
	return Array.isArray(value)
}

// Any non-null object, arrays included, read by own key.
export function isObject(value: unknown): value is Readonly<Record<string, unknown>> {
	return value !== null && typeof value === "object"
}
