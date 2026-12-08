const encoder = new TextEncoder();
export async function verifyToken(token, secret, maxLength) {
    const valid = (value) => typeof value === "string" && value.length > 0 && value.length <= maxLength && /^[!-~]+$/u.test(value);
    if (!valid(secret))
        return "secret";
    if (!valid(token))
        return "signature";
    // A blinded MAC lets Web Crypto compare the two values without an early-exit string comparison.
    const key = await crypto.subtle.importKey("raw", crypto.getRandomValues(new Uint8Array(32)), { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]);
    const expected = await crypto.subtle.sign("HMAC", key, encoder.encode(secret));
    return (await crypto.subtle.verify("HMAC", key, expected, encoder.encode(token))) ? { signature: null } : "signature";
}
export function verifySharedToken(proof, headers, payload, secret) {
    if (proof.header !== undefined) {
        const token = headers.get(proof.header);
        return verifyToken(token?.includes(",") ? null : token, secret, proof.maxLength);
    }
    const token = proof.bodyField === undefined || !Object.hasOwn(payload, proof.bodyField) ? null : payload[proof.bodyField];
    return verifyToken(token, secret, proof.maxLength);
}
