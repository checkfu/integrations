import type { EventVerifier } from "./definition.js";
import type { SignedWebhookOptions, WebhookRequest } from "./webhooks.js";
export declare const sortedFormSignedContent = "{url}{form_sorted}";
export declare const timestampSuffixSignedContent = "{body}{timestamp}";
declare const algorithms: {
    readonly hmac_sha1: {
        readonly hash: "SHA-1";
        readonly byteLength: 20;
    };
    readonly hmac_sha256: {
        readonly hash: "SHA-256";
        readonly byteLength: 32;
    };
    readonly hmac_sha512: {
        readonly hash: "SHA-512";
        readonly byteLength: 64;
    };
};
type HmacType = keyof typeof algorithms;
export declare function isHmacType(type: unknown): type is HmacType;
export type HmacVerifier = EventVerifier & {
    readonly type: HmacType;
    readonly encoding: "hex" | "base64";
    readonly header: string;
    readonly header_format: string;
    readonly signed_content: string;
};
export type SignatureResult = {
    readonly signature: string | null;
} | "secret" | "signature" | "timestamp";
export interface HmacVerificationOptions extends SignedWebhookOptions {
    readonly nowMs: number;
}
export declare function hmacKeyBytes(spec: Pick<EventVerifier, "secret">, secret: string): Uint8Array<ArrayBuffer> | null;
export declare function verifyHmac(spec: HmacVerifier, request: WebhookRequest, secret: string, { nowMs, receiverUrl, timestampToleranceSeconds }: HmacVerificationOptions): Promise<SignatureResult>;
export declare function signHmacRequest(spec: HmacVerifier, body: Uint8Array, secret: string, nowMs: number, id: string, idTemplate: string | undefined, receiverUrl?: string): Promise<WebhookRequest>;
export {};
