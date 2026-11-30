export declare function decodeHex(value: string, byteLength: number): Uint8Array<ArrayBuffer> | null;
export declare function encodeHex(bytes: Uint8Array): string;
export declare function signedBytes(prefix: string, body: Uint8Array): Uint8Array<ArrayBuffer>;
export declare function isFreshTimestamp(value: string, toleranceSeconds: number, nowMs: number): boolean;
export declare function decodeBase64(value: string): Uint8Array<ArrayBuffer> | null;
