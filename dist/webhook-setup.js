import { webhook_setup as webhookSetup } from "./generated/webhook-setup.js";
import { configuredManualWebhookSetup } from "./webhook-setup-plan.js";
/** Setup for an imported signing secret and a route with an authenticated event and delivery ID. */
export function manualWebhookSetup(source) {
    if (typeof source === "string") {
        return Object.hasOwn(webhookSetup, source) ? webhookSetup[source] : null;
    }
    try {
        return configuredManualWebhookSetup(source.id, source);
    }
    catch {
        return null;
    }
}
