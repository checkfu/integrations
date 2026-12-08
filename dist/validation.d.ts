export declare function isMapping(value: unknown): value is Record<string, unknown>;
export declare function subscriptionEventSelection(surface: {
    readonly subscribe?: unknown;
    readonly types?: unknown;
    readonly type_from_key?: unknown;
}, path: string): ReadonlySet<string> | undefined;
export declare const referenceSurfaces: string[];
export declare function channelFileBase(value: unknown): URL | null;
export declare function validateReference(reference: unknown, folder: string, { requireSources }?: {
    readonly requireSources?: boolean;
}): void;
