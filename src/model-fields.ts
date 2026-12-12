// A dotted path into one listed model, such as top_provider.max_completion_tokens.
const fieldPath = /^[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)*$/u
const reserved = new Set(["__proto__", "constructor", "prototype"])

export const isModelPath = (path: string) =>
	fieldPath.test(path) && !path.split(".").some((key) => reserved.has(key))

/** Split a template that holds exactly one {dotted.path} placeholder. */
export function modelTemplate(template: string) {
	const parts = /^([^{}]*)\{([^{}]*)\}([^{}]*)$/u.exec(template)
	const path = parts?.[2] ?? ""
	return parts === null || !isModelPath(path)
		? null
		: { before: parts[1] ?? "", path, after: parts[3] ?? "" }
}
