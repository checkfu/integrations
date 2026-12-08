import { webhook_setup as webhookSetup } from "./generated/webhook-setup.js";
import { configuredManualWebhookSetup } from "./webhook-setup-plan.js";
/** Manual setup for an authenticated event and ID. Pass the same receiver policy to delivery verification. */
export function manualWebhookSetup(source, { timestampToleranceSeconds } = {}) {
    let setup;
    try {
        setup =
            typeof source === "string"
                ? Object.hasOwn(webhookSetup, source)
                    ? webhookSetup[source]
                    : null
                : configuredManualWebhookSetup(source.id, source);
    }
    catch {
        return null;
    }
    if (setup?.requiresTimestampTolerance &&
        (timestampToleranceSeconds === undefined ||
            !Number.isSafeInteger(timestampToleranceSeconds) ||
            timestampToleranceSeconds < 0))
        return null;
    return setup;
}
