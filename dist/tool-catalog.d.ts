export interface ToolCatalogEntry {
    readonly name: string;
    readonly title?: string;
    readonly description?: string;
}
export interface ToolCatalogPageOptions {
    readonly offset?: number;
    readonly limit?: number;
    /**
     * "ranked" returns every entry that matches at least one query term, best first.
     * "all" returns only entries that match every query term, for type-to-narrow filters.
     */
    readonly match?: "all" | "ranked";
}
export interface ToolCatalogPage<T extends ToolCatalogEntry> {
    readonly items: readonly T[];
    readonly total: number;
    readonly nextOffset: number | null;
}
/**
 * Searches entries supplied by the caller and returns one page of the original entries.
 * An empty query lists the catalog in input order. Ties retain that same order.
 */
export declare function searchToolCatalog<T extends ToolCatalogEntry>(tools: readonly T[], query: string, { offset, limit, match }?: ToolCatalogPageOptions): ToolCatalogPage<T>;
