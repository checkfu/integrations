export interface ToolCatalogEntry {
  readonly name: string
  readonly title?: string
  readonly description?: string
}

export interface ToolCatalogPageOptions {
  readonly offset?: number
  readonly limit?: number
  /**
   * "ranked" returns every entry that matches at least one query term, best first.
   * "all" returns only entries that match every query term, for type-to-narrow filters.
   */
  readonly match?: "all" | "ranked"
}

export interface ToolCatalogPage<T extends ToolCatalogEntry> {
  readonly items: readonly T[]
  readonly total: number
  readonly nextOffset: number | null
}

const maxQueryChars = 256
const maxSearchableChars = 4096
const maxPageSize = 100

function splitCase(text: string): string {
  return text
    .replace(/(\p{Lu})(\p{Lu}\p{Ll})/gu, "$1 $2")
    .replace(/([\p{Ll}\p{N}])(\p{Lu})/gu, "$1 $2")
}

function words(text: string): readonly string[] {
  return splitCase(text.slice(0, maxSearchableChars).normalize("NFKC"))
    .toLowerCase()
    .match(/[\p{L}\p{N}]+/gu) ?? []
}

function matches(query: readonly string[], available: readonly string[]): boolean {
  return query.every(term => available.some(word => word.startsWith(term)))
}

function rankAll(tool: ToolCatalogEntry, exactName: string, query: readonly string[]): number {
  if (tool.name.toLowerCase() === exactName) return 4
  if (query.length === 0) return 0
  const name = words(tool.name)
  if (matches(query, name)) return 3
  const headings = [...name, ...words(tool.title ?? "")]
  if (matches(query, headings)) return 2
  return matches(query, [...headings, ...words(tool.description ?? "")]) ? 1 : 0
}

interface Token {
  readonly word: string
  readonly stem: string
  readonly parts: readonly string[]
}

const stopWords = new Set([
  "a", "an", "the", "to", "of", "for", "in", "on", "with", "and", "or", "by", "from",
  "my", "me", "please", "tool", "tools", "api",
])

function stem(word: string): string {
  for (const suffix of ["ing", "ed", "es", "s", "e"]) {
    if (!word.endsWith(suffix) || word.length - suffix.length < 3) continue
    if (suffix === "s" && word.endsWith("ss")) return word
    return word.slice(0, -suffix.length)
  }
  return word
}

function tokens(text: string): readonly Token[] {
  const runs = text.slice(0, maxSearchableChars).normalize("NFKC").match(/[\p{L}\p{N}]+/gu) ?? []
  return runs.map(run => ({
    word: run.toLowerCase(),
    stem: stem(run.toLowerCase()),
    parts: (splitCase(run).toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? []).map(stem),
  }))
}

function fieldWords(text: string | undefined): readonly string[] {
  return tokens(text ?? "").flatMap(token => [token.stem, ...token.parts])
}

const synonymGroups = [
  ["create", "add", "new", "make"],
  ["update", "edit", "change", "modify", "set"],
  ["delete", "remove"],
  ["list", "get", "find", "search", "fetch", "read"],
  ["send", "post"],
].map(group => group.map(stem))

function synonyms(word: string): readonly string[] {
  return synonymGroups.find(group => group.includes(word))?.filter(other => other !== word) ?? []
}

function hits(term: Token, available: readonly string[]): boolean {
  const has = (word: string) => available.some(candidate => candidate.startsWith(word))
  return has(term.stem) || (term.parts.length > 1 && term.parts.every(has))
}

function rankScored(tool: ToolCatalogEntry, exactName: string, query: readonly Token[]): number {
  if (tool.name.toLowerCase() === exactName) return Number.MAX_SAFE_INTEGER
  const fields = [
    { weight: 3, words: fieldWords(tool.name) },
    { weight: 2, words: fieldWords(tool.title) },
    { weight: 1, words: fieldWords(tool.description) },
  ]
  let score = 0
  let matched = 0
  for (const term of query) {
    let best = 0
    for (const field of fields) {
      if (field.weight > best && hits(term, field.words)) best = field.weight
    }
    if (best === 0) {
      const alternatives = synonyms(term.stem).map(word => ({ word, stem: word, parts: [word] }))
      for (const field of fields) {
        const weight = field.weight / 2
        if (weight > best && alternatives.some(alternative => hits(alternative, field.words))) best = weight
      }
    }
    if (best > 0) matched += 1
    score += best
  }
  if (matched === 0) return 0
  return matched === query.length ? score + 2 : score
}

/**
 * Searches entries supplied by the caller and returns one page of the original entries.
 * An empty query lists the catalog in input order. Ties retain that same order.
 */
export function searchToolCatalog<T extends ToolCatalogEntry>(
  tools: readonly T[],
  query: string,
  { offset = 0, limit = 20, match = "ranked" }: ToolCatalogPageOptions = {},
): ToolCatalogPage<T> {
  if (query.length > maxQueryChars) throw new RangeError("Tool search accepts up to 256 characters.")
  if (!Number.isSafeInteger(offset) || offset < 0) throw new RangeError("Tool search offset must be a nonnegative safe integer.")
  if (!Number.isSafeInteger(limit) || limit < 1 || limit > maxPageSize) {
    throw new RangeError("Tool search limit must be an integer from 1 to 100.")
  }

  const exactName = query.trim().toLowerCase()
  let rank: (tool: T) => number
  if (match === "all") {
    const terms = words(query)
    rank = tool => rankAll(tool, exactName, terms)
  } else {
    const terms = tokens(query).filter(token => !stopWords.has(token.word))
    rank = tool => rankScored(tool, exactName, terms)
  }
  const found = exactName === "" ? tools : tools
    .map(tool => ({ tool, rank: rank(tool) }))
    .filter(entry => entry.rank > 0)
    .sort((left, right) => right.rank - left.rank)
    .map(entry => entry.tool)
  const items = found.slice(offset, offset + limit)
  const next = offset + items.length
  return { items, total: found.length, nextOffset: next < found.length ? next : null }
}
