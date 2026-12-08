import type { NativeWebhookId, WebhookRequest } from "./webhooks.js";
/** Build a signed test delivery using the scheme of a supported webhook source. */
export declare function signedRequest(source: NativeWebhookId | "webhook", payload: string | Uint8Array, secret: string, { nowMs, id, receiverUrl, }?: {
    readonly nowMs?: number;
    readonly id?: string;
    readonly receiverUrl?: string;
}): Promise<WebhookRequest>;
