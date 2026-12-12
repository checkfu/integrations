import { isObject } from "./json.js"

/** What a call does: read state, add or change it, or possibly remove or overwrite it. */
export type Effect = "read" | "write" | "destructive"

// RFC 9110 section 9.2.1 names these four methods safe.
const safeMethods = new Set(["GET", "HEAD", "OPTIONS", "TRACE"])

// Operation extensions that declare whether a call needs confirmation. Each is documented by
// its publisher: https://developers.openai.com/api/docs/actions/production
const consequentialExtensions = ["x-openai-isConsequential"] as const

/**
 * The effect of an OpenAPI operation. The HTTP method decides: a safe method reads, DELETE is
 * destructive, and every other method writes. An operation object from a document the host
 * trusts can move the label one way each: declared not consequential, a write becomes a read;
 * declared consequential, a read becomes a write. DELETE stays destructive. The path, summary
 * and description are never read.
 */
export function operationEffect(method: string, operation?: unknown): Effect {
	const verb = method.toUpperCase()
	if (verb === "DELETE") {
		return "destructive"
	}
	const base: Effect = safeMethods.has(verb) ? "read" : "write"
	if (!isObject(operation)) {
		return base
	}
	const declared = new Set(
		consequentialExtensions.map((name) =>
			Object.hasOwn(operation, name) ? operation[name] : undefined,
		),
	)
	if (declared.has(true)) {
		return "write"
	}
	return declared.has(false) ? "read" : base
}

export interface ToolEffectOptions {
	/** Whether the host trusts the server that listed the tool. Not trusted unless true. */
	readonly trusted?: boolean
}

/**
 * The effect of an MCP tool, from its `annotations`. Annotations are hints, so they count only
 * from a server the host trusts; from any other server every tool is destructive. With trust,
 * `readOnlyHint: true` is a read, `destructiveHint: false` is a write, and anything else,
 * including no annotations, is destructive, which is the default the specification gives.
 */
export function toolEffect(tool: unknown, { trusted = false }: ToolEffectOptions = {}): Effect {
	const annotations = isObject(tool) && Object.hasOwn(tool, "annotations") ? tool.annotations : null
	if (!trusted || !isObject(annotations)) {
		return "destructive"
	}
	const hint = (name: string) => (Object.hasOwn(annotations, name) ? annotations[name] : undefined)
	if (hint("readOnlyHint") === true) {
		return "read"
	}
	return hint("destructiveHint") === false ? "write" : "destructive"
}
