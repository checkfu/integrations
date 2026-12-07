import type { EventVerifier, ServiceDefinition } from "./definition.js";
import { webhooks } from "./generated/webhooks.js";
import type { HmacVerifier } from "./webhook-hmac.js";
import type { SharedToken } from "./webhook-token.js";
export { webhookExceptions } from "./webhook-exceptions.js";
export { webhooks };
export type NativeWebhookId = keyof typeof webhooks;
export type WebhookSource = string | ServiceDefinition;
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
type HandshakeResponse = {
    readonly status: number;
    readonly headers: Readonly<Record<string, string>>;
};
type HandshakePlan = {
    readonly kind: "capture";
    readonly field: string;
} | {
    readonly kind: "response";
    readonly field: string;
    readonly values: Readonly<Record<string, string>>;
    readonly response: HandshakeResponse;
};
export interface WebhookDefinition extends WebhookAdapter {
    readonly name: string;
    readonly verify: readonly (HmacVerifier | (EventVerifier & {
        readonly type: "standard_webhooks";
    }))[];
    readonly fields: WebhookFields;
    readonly bodyFormats?: readonly ("json" | "form")[];
    readonly fieldFormats?: Readonly<Partial<Record<"account" | "id", WebhookFieldFormat>>>;
    readonly handshake?: HandshakePlan;
    readonly instructions?: readonly string[];
    readonly sharedToken?: SharedToken;
    readonly claimedEventKeys?: readonly string[];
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
export type SharedTokenWebhook = Omit<VerifiedWebhook, "proof" | "event" | "id" | "account"> & {
    readonly proof: "shared_token";
    readonly event: null;
    readonly id: null;
    readonly account: null;
};
export type WebhookVerification = VerifiedWebhook | SharedTokenWebhook | {
    readonly ok: false;
    readonly reason: "unknown_source" | "malformed" | AuthFailure;
};
export declare function webhookHeaders(source: WebhookSource): readonly string[];
export declare const allWebhookHeaders: readonly string[];
export declare function setupSteps(source: WebhookSource, { url }: {
    readonly url: string;
}): readonly string[];
export declare function webhookHandshake(source: WebhookSource, request: WebhookRequest & {
    readonly method: string;
}, secrets?: WebhookSecrets, { nowMs }?: {
    readonly nowMs?: number;
}): Promise<{
    readonly secret: string;
} | {
    readonly respond: HandshakeResponse & {
        readonly body: string;
    };
} | null>;
export declare function isWebhookEndpointSecret(source: WebhookSource, secret: string): boolean;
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
export declare function verifyWebhook(source: WebhookSource, request: WebhookRequest, secrets: WebhookSecrets, { nowMs }?: {
    readonly nowMs?: number;
}): Promise<WebhookVerification>;
