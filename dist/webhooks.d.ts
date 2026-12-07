import type { EventVerifier } from "./definition.js";
import { webhooks } from "./generated/webhooks.js";
import type { HmacVerifier } from "./webhook-hmac.js";
export { webhookExceptions } from "./webhook-exceptions.js";
export { webhooks };
export type NativeWebhookId = keyof typeof webhooks;
export type WebhookRequest = {
    readonly headers: Headers;
    readonly body: Uint8Array;
};
export type WebhookSecrets = string | readonly string[];
type LegacyProtocol = "github-hmac" | "linear-hmac" | "notion-hmac" | "svix-hmac" | "polar-hmac" | "stripe-hmac" | "paddle-hmac";
export interface WebhookAdapter {
    readonly protocol?: LegacyProtocol;
    readonly setup: "generate" | "import" | "challenge";
    readonly secretPrefixes?: readonly string[];
}
export type WebhookFieldFormat = "uuid" | "opaque_id";
type WebhookFields = Readonly<Partial<Record<"event" | "id" | "account" | "claimedEvent" | "claimedId", string>>>;
export interface WebhookDefinition extends WebhookAdapter {
    readonly name: string;
    readonly verify: readonly (HmacVerifier | (EventVerifier & {
        readonly type: "standard_webhooks";
    }))[];
    readonly fields: WebhookFields;
    readonly bodyFormats?: readonly ("json" | "form")[];
    readonly fieldFormats?: Readonly<Partial<Record<"account" | "id", WebhookFieldFormat>>>;
}
type AuthFailure = "secret" | "signature" | "timestamp";
export type VerifiedWebhook = {
    readonly ok: true;
    readonly proof: "signature";
    readonly event: string | null;
    readonly id: string | null;
    readonly account: string | null;
    readonly claimed: {
        readonly event: string | null;
        readonly id: string | null;
    };
    readonly payload: unknown;
};
export type WebhookVerification = VerifiedWebhook | {
    readonly ok: false;
    readonly reason: "unknown_source" | "malformed" | AuthFailure;
};
export declare function readNotionChallenge(body: Uint8Array): string | null;
export declare function isWebhookEndpointSecret(source: string, secret: string): boolean;
export type SignStandardWebhookInput = {
    readonly id: string;
    readonly timestampSeconds: number;
    readonly payload: string | Uint8Array;
    readonly secrets: WebhookSecrets;
};
export declare function signStandardWebhook({ id, timestampSeconds, payload, secrets }: SignStandardWebhookInput): Promise<string>;
export declare function generateWebhookSecret(): string;
/** Verify a Standard Webhooks delivery, including its signed opaque id. */
export declare function verifyStandardWebhook(request: WebhookRequest, secrets: WebhookSecrets, { nowMs }?: {
    readonly nowMs?: number;
}): Promise<WebhookVerification>;
/** Verify exact bytes. Only fields covered by the proof are returned as trusted metadata. */
export declare function verifyWebhook(source: string, request: WebhookRequest, secrets: WebhookSecrets, { nowMs }?: {
    readonly nowMs?: number;
}): Promise<WebhookVerification>;
