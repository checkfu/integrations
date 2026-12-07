export declare function isRecord(value: unknown): value is Readonly<Record<string, unknown>>;
export declare function parsePayload(body: Uint8Array, allowForm?: boolean): unknown;
export declare function nonempty(value: unknown): string | null;
export declare function bodyValue(payload: unknown, path: string): unknown;
export declare function readValue(input: string, headers: Headers, payload: unknown): unknown;
export declare function renderValue(template: string, value: (input: string) => string | null): string | null;
export declare function eventName(type: string | null, action: string | null): string | null;
export declare function normalizedUuid(value: unknown): string | null;
export declare function isOpaqueId(value: string): boolean;
