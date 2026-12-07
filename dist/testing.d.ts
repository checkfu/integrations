import type { NativeWebhookId, WebhookRequest } from "./webhooks.js";
/** Build a signed test delivery using the protocol of a supported webhook source. */
export declare function signedRequest(source: NativeWebhookId | "webhook", payload: string | Uint8Array, secret: string, { nowMs, id }?: {
    readonly nowMs?: number;
    readonly id?: string;
}): Promise<WebhookRequest>;
