import { webhooks } from "./generated/webhooks.js";
import { digestWebhookBody, nonempty, readValue, renderValue } from "./webhook-values.js";
export const webhookExceptions = {
    github(result, payload, signature, headers) {
        const { claimedEvent, claimedEventFallback } = webhooks.github.fields;
        const read = (input) => nonempty(readValue(input, headers, payload));
        const event = renderValue(claimedEvent, read) ?? renderValue(claimedEventFallback, read);
        return { ...result, id: signature, claimed: { ...result.claimed, event } };
    },
    async linear(result, payload, _signature, _headers) {
        // Preserve the exported callback for callers using the older interface.
        return { ...result, id: await digestWebhookBody(payload, webhooks.linear.idBodyTimestamp) };
    },
};
