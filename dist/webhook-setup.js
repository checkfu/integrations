import { webhook_setup as setups } from "./generated/webhook-setup.js";
import { configuredWebhookSetup } from "./webhook-setup-plan.js";
/** Setup for direct deliveries and managed change notifications. */
export function webhookSetup(source, { timestampToleranceSeconds, acknowledgeProvisioning } = {}) {
    let setup;
    try {
        setup = typeof source === "string"
            ? (Object.hasOwn(setups, source) ? setups[source] : null)
            : configuredWebhookSetup(source.id, source);
    }
    catch {
        return null;
    }
    if (setup?.requiresProvisioningAcknowledgement && acknowledgeProvisioning !== true)
        return null;
    if (setup?.requiresTimestampTolerance && (timestampToleranceSeconds === undefined ||
        !Number.isSafeInteger(timestampToleranceSeconds) || timestampToleranceSeconds < 0))
        return null;
    return setup;
}
/** Manual setup for an authenticated event and ID. Pass the same receiver policy to delivery verification. */
export function manualWebhookSetup(source, options) {
    const setup = webhookSetup(source, options);
    return setup?.managedOnly === true ? null : setup;
}
