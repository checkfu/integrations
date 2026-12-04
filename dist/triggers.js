import { triggers } from "./generated/triggers.js";
import { decodeBase64, verifyStandardDelivery } from "./signatures.js";
export { triggers };
/** Returns the authenticated delivery ID. Use it with the binding ID as an idempotency key. */
export async function verifyWebhookDelivery(body, headers, secret, nowMs = Date.now()) {
    if (!secret.startsWith("whsec_"))
        return null;
    const key = decodeBase64(secret.slice("whsec_".length));
    if (key === null || key.length < 24 || key.length > 64)
        return null;
    return verifyStandardDelivery(body, {
        id: headers.get("webhook-id"),
        timestamp: headers.get("webhook-timestamp"),
        signatures: headers.get("webhook-signature"),
    }, key, nowMs, triggers.webhook.toleranceSeconds);
}
