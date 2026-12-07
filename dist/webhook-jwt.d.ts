import type { EventVerifier } from "./definition.js";
export interface WebhookPublicKey extends JsonWebKey {
    readonly kid?: string;
    readonly endorsements?: readonly string[];
}
export interface WebhookJwtOptions {
    readonly audience: string;
    readonly keySet: {
        readonly url: string;
        readonly fetchedAtMs: number;
        readonly keys: readonly WebhookPublicKey[];
    };
    readonly credentials?: Readonly<Record<string, string>>;
}
type Claim = string | number | boolean;
export interface JwtVerifier {
    readonly header: string;
    readonly url: string;
    readonly issuers: readonly string[];
    readonly maxAgeSeconds: number;
    readonly skewSeconds: number;
    readonly claims: Readonly<Record<string, Claim>>;
    readonly endorsement?: string;
}
export declare function jwtPlan(spec: EventVerifier): JwtVerifier;
export declare function verifyJwt(spec: JwtVerifier, headers: Headers, body: Readonly<Record<string, unknown>>, auth: WebhookJwtOptions | undefined, nowMs: number): Promise<"signature" | "timestamp" | "keys" | "claims" | null>;
export {};
