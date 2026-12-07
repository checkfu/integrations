export declare function isMapping(value: unknown): value is Record<string, unknown>;
export declare const referenceSurfaces: string[];
export declare function validateReference(reference: unknown, folder: string, { requireSources }?: {
    readonly requireSources?: boolean;
}): void;
