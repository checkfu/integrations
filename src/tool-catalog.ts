export interface ToolCatalogEntry {
  readonly name: string
  readonly title?: string
  readonly description?: string
}

export interface ToolCatalogPageOptions {
  readonly offset?: number
  readonly limit?: number
}

export interface ToolCatalogPage<T extends ToolCatalogEntry> {
  readonly items: readonly T[]
  readonly total: number
  readonly nextOffset: number | null
}

const maxQueryChars = 256
const maxSearchableChars = 4096
const maxPageSize = 100

function words(text: string): readonly string[] {
  return text.slice(0, maxSearchableChars)
    .normalize("NFKC")
    .replace(/(\p{Lu})(\p{Lu}\p{Ll})/gu, "$1 $2")
    .replace(/([\p{Ll}\p{N}])(\p{Lu})/gu, "$1 $2")
    .toLowerCase()
    .match(/[\p{L}\p{N}]+/gu) ?? []
}

function matches(query: readonly string[], available: readonly string[]): boolean {
  return query.every(term => available.some(word => word.startsWith(term)))
}

function rank(tool: ToolCatalogEntry, exactName: string, query: readonly string[]): number {
  if (tool.name.toLowerCase() === exactName) return 4
  if (query.length === 0) return 0
  const name = words(tool.name)
  if (matches(query, name)) return 3
  const headings = [...name, ...words(tool.title ?? "")]
  if (matches(query, headings)) return 2
  return matches(query, [...headings, ...words(tool.description ?? "")]) ? 1 : 0
}

/**
 * Searches entries supplied by the caller and returns one page of the original entries.
 * An empty query lists the catalog in input order. Ties retain that same order.
 */
export function searchToolCatalog<T extends ToolCatalogEntry>(
  tools: readonly T[],
  query: string,
  { offset = 0, limit = 20 }: ToolCatalogPageOptions = {},
): ToolCatalogPage<T> {
  if (query.length > maxQueryChars) throw new RangeError("Tool search accepts up to 256 characters.")
  if (!Number.isSafeInteger(offset) || offset < 0) throw new RangeError("Tool search offset must be a nonnegative safe integer.")
  if (!Number.isSafeInteger(limit) || limit < 1 || limit > maxPageSize) {
    throw new RangeError("Tool search limit must be an integer from 1 to 100.")
  }

  const exactName = query.trim().toLowerCase()
  const terms = words(query)
  const found = exactName === "" ? tools : tools
    .map(tool => ({ tool, rank: rank(tool, exactName, terms) }))
    .filter(entry => entry.rank > 0)
    .sort((left, right) => right.rank - left.rank)
    .map(entry => entry.tool)
  const items = found.slice(offset, offset + limit)
  const next = offset + items.length
  return { items, total: found.length, nextOffset: next < found.length ? next : null }
}
