import type { EventsSurface, EventVerifier, ServiceDefinition } from "./definition.js";
import { webhooks } from "./generated/webhooks.js";
import type { Ed25519Verifier } from "./webhook-ed25519.js";
import type { HmacVerifier } from "./webhook-hmac.js";
import type { SharedToken } from "./webhook-token.js";
import type { JwtVerifier, WebhookJwtOptions } from "./webhook-jwt.js";
export type { WebhookJwtOptions, WebhookPublicKey } from "./webhook-jwt.js";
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
export type WebhookFieldFormat = "uuid" | "opaque_id" | "positive_integer" | "positive_int64" | "positive_int64_or_string";
type WebhookFields = Readonly<Partial<Record<"event" | "eventFallback" | "id" | "account" | "claimedEvent" | "claimedEventFallback" | "claimedId", string>>>;
type HandshakeResponse = {
    readonly status: number;
    readonly headers: Readonly<Record<string, string>>;
};
type HandshakePlan = {
    readonly kind: "head";
} | {
    readonly kind: "capture";
    readonly field: string;
} | {
    readonly kind: "response";
    readonly field?: string;
    readonly values: Readonly<Record<string, string>>;
    readonly response: HandshakeResponse;
} | {
    readonly kind: "query";
    readonly field: string;
    readonly token: string;
    readonly values: Readonly<Record<string, string>>;
    readonly response: HandshakeResponse;
};
export interface WebhookDefinition extends WebhookAdapter {
    readonly name: string;
    readonly verify: readonly (HmacVerifier | Ed25519Verifier | (EventVerifier & {
        readonly type: "standard_webhooks";
    }))[];
    readonly fields: WebhookFields;
    readonly idBodyTimestamp?: string;
    readonly idFromSignature?: true;
    readonly eventShapes?: EventsSurface["event_shapes"];
    readonly notificationPoll?: {
        readonly event: string;
        readonly poll: string;
    } & ({
        readonly registrationToken: true;
        readonly catchUpSeconds?: number;
        readonly inputs: readonly {
            readonly input: string;
            readonly pattern?: string;
        }[];
    } | {
        readonly registrationToken?: never;
        readonly inputs: readonly {
            readonly input: string;
            readonly field: string;
            readonly fromReceipt?: true;
            readonly pattern?: string;
        }[];
    });
    readonly batch?: {
        readonly outer: string;
        readonly inner?: string;
    };
    readonly equalFields?: readonly (readonly [string, string])[];
    readonly bodyFormats?: readonly ("json" | "form")[];
    readonly fieldFormats?: Readonly<Partial<Record<"account" | "id", WebhookFieldFormat>>>;
    readonly handshake?: HandshakePlan;
    readonly instructions?: readonly string[];
    readonly sharedToken?: SharedToken;
    readonly jwt?: JwtVerifier;
    readonly claimedEventKeys?: readonly string[];
    readonly signedEventKeys?: readonly string[];
}
type AuthFailure = "secret" | "signature" | "timestamp";
export interface VerifiedWebhookEvent {
    readonly event: string | null;
    readonly id: string | null;
    readonly account: string | null;
    readonly payload: Readonly<Record<string, unknown>>;
}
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
    /** Present for a signed batch, including an empty delivery. */
    readonly events?: readonly VerifiedWebhookEvent[];
};
export type SharedTokenWebhook = Omit<VerifiedWebhook, "proof" | "event" | "id" | "account" | "events"> & {
    readonly proof: "shared_token";
    readonly event: null;
    readonly id: null;
    readonly account: null;
};
export type JwtWebhook = Omit<SharedTokenWebhook, "proof"> & {
    readonly proof: "jwt";
};
export type WebhookVerification = VerifiedWebhook | SharedTokenWebhook | JwtWebhook | {
    readonly ok: false;
    readonly reason: "unknown_source" | "malformed" | "keys" | "claims" | AuthFailure;
};
export interface SignedWebhookOptions {
    readonly nowMs?: number;
    /** The host's exact registered HTTPS address for a scheme that signs it. */
    readonly receiverUrl?: string;
    /** The receiver's freshness limit when the definition delegates this decision. */
    readonly timestampToleranceSeconds?: number;
}
export interface WebhookHandshakeOptions extends SignedWebhookOptions {
    /** The host-held challenge token, separate from the delivery signing secret. */
    readonly challengeToken?: string;
}
type WebhookVerificationOptions = SignedWebhookOptions & {
    readonly jwt?: WebhookJwtOptions;
};
export interface WebhookPollBinding {
    readonly id: string;
    readonly inputs: Readonly<Record<string, string>>;
}
export interface WebhookPoll {
    readonly poll: string;
    readonly inputs: Readonly<Record<string, string>>;
}
/** Resolve the poll from an existing managed registration, using only saved registration values. */
export declare function webhookPoll(source: WebhookSource, binding: WebhookPollBinding): WebhookPoll | null;
/** The event name exposed to authors for this managed notification's payload stream. */
export declare function webhookPollEvent(source: WebhookSource): string | null;
/** The maximum time to keep checking an idle feed after an authenticated wake. */
export declare function webhookPollCatchUpSeconds(source: WebhookSource): number | null;
/** Authenticate a wake for the saved registration. Only the poll supplies delivery data. */
export declare function verifyWebhookPoll(source: WebhookSource, request: WebhookRequest, secrets: WebhookSecrets, binding: WebhookPollBinding, options?: SignedWebhookOptions): Promise<WebhookPoll | null>;
export declare function webhookHeaders(source: WebhookSource): readonly string[];
/** Describe where the host can fetch the verifier's signing keys and how long to keep them. */
export declare function webhookKeysUrl(source: WebhookSource): {
    readonly url: string;
    readonly maxAgeSeconds: number;
} | null;
export declare const allWebhookHeaders: readonly string[];
export declare function setupSteps(source: WebhookSource, { url }: {
    readonly url: string;
}): readonly string[];
export declare function webhookHandshake(source: WebhookSource, request: WebhookRequest & {
    readonly method: string;
    readonly query?: URLSearchParams;
}, secrets?: WebhookSecrets, options?: WebhookHandshakeOptions): Promise<{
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
/** Verify a delivery proof. Only fields covered by the proof are returned as trusted metadata. */
export declare function verifyWebhook(source: WebhookSource, request: WebhookRequest, secrets: WebhookSecrets, { nowMs, jwt, ...timing }?: WebhookVerificationOptions): Promise<WebhookVerification>;
type WebhookScheme = WebhookDefinition["verify"][number]["type"] | "shared_token" | "jwt";
export type WebhookExplanationStep = {
    readonly kind: "scheme";
    readonly schemes: readonly WebhookScheme[];
} | {
    readonly kind: "inputs";
    readonly bodyBytes: number;
    readonly headers: readonly {
        readonly name: string;
        readonly present: boolean;
    }[];
} | {
    readonly kind: "result";
    readonly ok: true;
    readonly proof: Extract<WebhookVerification, {
        ok: true;
    }>["proof"];
} | {
    readonly kind: "result";
    readonly ok: false;
    readonly reason: Extract<WebhookVerification, {
        ok: false;
    }>["reason"];
};
/** Describe what verification considers without returning the contents of any request field. */
export declare function explain(source: WebhookSource, request: WebhookRequest, secrets: WebhookSecrets, options?: WebhookVerificationOptions): Promise<readonly WebhookExplanationStep[]>;
