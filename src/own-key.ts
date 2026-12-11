// Narrows a key to the record's own keys, so a lookup never reaches Object.prototype.
export function isOwnKey<T extends object>(
	record: T,
	key: string,
): key is Extract<keyof T, string> {
	return Object.hasOwn(record, key)
}
