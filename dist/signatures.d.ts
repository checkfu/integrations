export declare function decodeHex(value: string, byteLength: number): Uint8Array<ArrayBuffer> | null;
export declare function encodeHex(bytes: Uint8Array): string;
export declare function signedBytes(prefix: string, body: Uint8Array): Uint8Array<ArrayBuffer>;
export declare function isFreshTimestamp(value: string, toleranceSeconds: number, nowMs: number): boolean;
export declare function decodeBase64(value: string): Uint8Array<ArrayBuffer> | null;
export declare const standardSignatureLimit = 1024;
export declare function encodeBase64(bytes: Uint8Array): string;
export declare function decodeStandardSigningSecret(secret: string): Uint8Array<ArrayBuffer> | null;
export declare function signHmacSha256(key: Uint8Array<ArrayBuffer>, content: Uint8Array<ArrayBuffer>): Promise<Uint8Array>;
/** Verify a Standard Webhooks signature using the transport's decoded key and header values. */
export declare function verifyStandardDelivery(body: Uint8Array, { id, timestamp, signatures, }: {
    readonly id: string | null;
    readonly timestamp: string | null;
    readonly signatures: string | null;
}, secret: Uint8Array<ArrayBuffer>, nowMs: number, toleranceSeconds: number): Promise<"signature" | "timestamp" | null>;
