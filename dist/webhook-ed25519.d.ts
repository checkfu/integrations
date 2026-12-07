import type { EventVerifier } from "./definition.js";
import type { SignatureResult } from "./webhook-hmac.js";
export type Ed25519Verifier = EventVerifier & {
    readonly type: "ed25519";
    readonly header: string;
    readonly signed_content: string;
    readonly timestampHeader: string;
    readonly toleranceSeconds: number;
};
export declare function ed25519Plan(spec: EventVerifier): Ed25519Verifier;
export declare function verifyEd25519(body: Uint8Array, timestamp: string | null, signatureHeader: string | null, publicKey: string, toleranceSeconds: number, nowMs: number): Promise<SignatureResult>;
