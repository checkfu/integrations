import { webhooks } from "./generated/webhooks.js";
export { webhooks };
export type NativeWebhookId = keyof typeof webhooks;
export interface WebhookDefinition {
    readonly name: string;
    readonly protocol: "github-hmac" | "linear-hmac" | "notion-hmac";
    readonly setup: "generate" | "import" | "challenge";
    readonly events: ReadonlyArray<string>;
}
export type WebhookReceipt = {
    readonly type: "invalid" | "ignored";
} | {
    readonly type: "event";
    readonly id: string;
    readonly account: string;
    readonly event: string;
};
export declare function readNotionChallenge(body: Uint8Array): string | null;
/** Verify exact bytes and return only the authenticated data needed to select and deduplicate a trigger. */
export declare function verifyNativeWebhook(source: NativeWebhookId, body: Uint8Array, headers: Headers, secret: string, nowMs?: number): Promise<WebhookReceipt>;
