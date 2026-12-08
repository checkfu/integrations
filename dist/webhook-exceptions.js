import { encodeHex } from "./signatures.js";
import { eventName, nonempty } from "./webhook-values.js";
const encoder = new TextEncoder();
export const webhookExceptions = {
    github(result, payload, signature, headers) {
        const action = nonempty(payload.action);
        return {
            ...result,
            id: signature,
            claimed: { ...result.claimed, event: eventName(headers.get("x-github-event"), action) },
        };
    },
    async linear(result, payload, _signature, _headers) {
        // The transport's delivery ID is outside the MAC. Use the signed event excluding its send time.
        const { webhookTimestamp: _, ...event } = payload;
        const digest = await crypto.subtle.digest("SHA-256", encoder.encode(JSON.stringify(event)));
        return { ...result, id: encodeHex(new Uint8Array(digest)) };
    },
};
