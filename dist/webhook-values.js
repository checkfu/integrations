import { encodeHex } from "./signatures.js";
const encoder = new TextEncoder();
const decoder = new TextDecoder("utf-8", { fatal: true });
export function isRecord(value) {
    return value !== null && typeof value === "object" && !Array.isArray(value);
}
export async function digestWebhookBody(payload, timestamp) {
    const { [timestamp]: _, ...event } = payload;
    const digest = await crypto.subtle.digest("SHA-256", encoder.encode(JSON.stringify(event)));
    return encodeHex(new Uint8Array(digest));
}
export function isPositiveInt64(value) {
    return /^[1-9][0-9]{0,18}$/u.test(value) && (value.length < 19 || value <= "9223372036854775807");
}
export function parsePayload(body, allowForm = false, integers) {
    try {
        const text = decoder.decode(body);
        if (!allowForm || /^\s*[{[]/u.test(text)) {
            return JSON.parse(text, integers === undefined ? undefined : function (key, value, context) {
                const raw = context?.source;
                if (typeof value === "number" && raw !== undefined && isPositiveInt64(raw)) {
                    const fields = integers.get(this) ?? new Map();
                    fields.set(key, raw);
                    integers.set(this, fields);
                }
                return value;
            });
        }
        if (!/^[a-zA-Z0-9_.-]+=/u.test(text))
            return null;
        const fields = new URLSearchParams(text);
        const payload = Object.fromEntries(fields);
        return Object.keys(payload).length === fields.size ? payload : null;
    }
    catch {
        return null;
    }
}
export function nonempty(value) {
    return typeof value === "string" && value !== "" ? value : null;
}
export function bodyValue(payload, path) {
    let value = payload;
    for (const field of path.split(".")) {
        if (!isRecord(value) || !Object.hasOwn(value, field))
            return undefined;
        value = value[field];
    }
    return value;
}
export function positiveInt64Value(integers, payload, path) {
    const separator = path.lastIndexOf(".");
    const owner = separator === -1 ? payload : bodyValue(payload, path.slice(0, separator));
    return isRecord(owner) ? integers.get(owner)?.get(path.slice(separator + 1)) ?? null : null;
}
export function readValue(input, headers, payload) {
    if (input.startsWith("header."))
        return headers.get(input.slice("header.".length));
    if (input.startsWith("body."))
        return bodyValue(payload, input.slice("body.".length));
    return undefined;
}
export function renderValue(template, value) {
    let complete = true;
    const output = template.replace(/\{([^{}]+)\}/gu, (_, name) => {
        const part = value(name);
        if (part !== null)
            return part;
        complete = false;
        return "";
    });
    return complete ? output : null;
}
export function eventName(type, action) {
    return type === null || action === null ? type : `${type}.${action}`;
}
export function normalizedUuid(value) {
    const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/iu;
    return typeof value === "string" && uuid.test(value) ? value.toLowerCase() : null;
}
export function isOpaqueId(value) {
    return /^[a-z\d_-]{1,256}$/iu.test(value);
}
