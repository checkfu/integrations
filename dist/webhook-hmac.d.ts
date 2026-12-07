import type { EventVerifier } from "./definition.js";
import type { WebhookRequest } from "./webhooks.js";
export type HmacVerifier = EventVerifier & {
    readonly type: "hmac_sha256" | "hmac_sha1";
    readonly encoding: "hex" | "base64";
    readonly header: string;
    readonly header_format: string;
    readonly signed_content: string;
};
export type SignatureResult = {
    readonly signature: string | null;
} | "secret" | "signature" | "timestamp";
export declare function verifyHmac(spec: HmacVerifier, request: WebhookRequest, secret: string, nowMs: number, receiverUrl?: string): Promise<SignatureResult>;
export declare function signHmacRequest(spec: HmacVerifier, body: Uint8Array, secret: string, timestampSeconds: number, id: string, idTemplate: string | undefined, receiverUrl?: string): Promise<WebhookRequest>;
