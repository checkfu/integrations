const utf8 = new TextEncoder();
export function decodeHex(value, byteLength) {
    if (value.length !== byteLength * 2 || !/^[\da-f]+$/iu.test(value))
        return null;
    const bytes = new Uint8Array(byteLength);
    for (let i = 0; i < byteLength; i++)
        bytes[i] = Number.parseInt(value.slice(i * 2, i * 2 + 2), 16);
    return bytes;
}
export function encodeHex(bytes) {
    return Array.from(bytes, byte => byte.toString(16).padStart(2, "0")).join("");
}
export function signedBytes(prefix, body) {
    const header = utf8.encode(prefix);
    const bytes = new Uint8Array(header.length + body.length);
    bytes.set(header);
    bytes.set(body, header.length);
    return bytes;
}
export function isFreshTimestamp(value, toleranceSeconds, nowMs) {
    if (!/^\d{1,16}$/u.test(value))
        return false;
    const seconds = Number(value);
    return Number.isSafeInteger(seconds) &&
        Math.abs(Math.floor(nowMs / 1000) - seconds) <= toleranceSeconds;
}
export function decodeBase64(value) {
    try {
        return Uint8Array.from(atob(value), character => character.charCodeAt(0));
    }
    catch {
        return null;
    }
}
