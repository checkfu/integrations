import { triggers } from "./generated/triggers.js";
export { triggers };
export interface TriggerDefinition {
    readonly name: string;
    readonly protocol: "standard-webhooks";
    readonly toleranceSeconds: number;
}
/** Returns the authenticated delivery ID. Use it with the binding ID as an idempotency key. */
export declare function verifyWebhookDelivery(body: Uint8Array, headers: Headers, secret: string, nowMs?: number): Promise<string | null>;
