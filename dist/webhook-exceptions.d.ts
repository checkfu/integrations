import type { VerifiedWebhook } from "./webhooks.js";
export declare const webhookExceptions: {
    github(result: VerifiedWebhook, payload: Readonly<Record<string, unknown>>, signature: string | null, headers: Headers): {
        id: string | null;
        claimed: {
            event: string | null;
            id: string | null;
        };
        ok: true;
        proof: "signature";
        event: string | null;
        account: string | null;
        payload: unknown;
        events?: readonly import("./webhooks.js").VerifiedWebhookEvent[];
    };
    linear(result: VerifiedWebhook, payload: Readonly<Record<string, unknown>>, _signature: string | null, _headers: Headers): Promise<{
        id: string;
        ok: true;
        proof: "signature";
        event: string | null;
        account: string | null;
        claimed: {
            readonly event: string | null;
            readonly id: string | null;
        };
        payload: unknown;
        events?: readonly import("./webhooks.js").VerifiedWebhookEvent[];
    }>;
};
