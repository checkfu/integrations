// True when the text holds a C0 control character (U+0000 to U+001F) or DEL (U+007F).
export function hasControlCharacter(value: string): boolean {
	for (const character of value) {
		if (character < " " || character === "\u007F") {
			return true
		}
	}
	return false
}
