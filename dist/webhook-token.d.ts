import type { SignatureResult } from "./webhook-hmac.js";
export interface SharedToken {
    readonly header?: string;
    readonly bodyField?: string;
    readonly maxLength: number;
}
export declare function verifyToken(token: unknown, secret: string, maxLength: number): Promise<SignatureResult>;
export declare function verifySharedToken(proof: SharedToken, headers: Headers, payload: Readonly<Record<string, unknown>>, secret: string): Promise<SignatureResult>;
