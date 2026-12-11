import { isOwnKey } from "./own-key.js"
import type { ServiceDefinition } from "./definition.js"
import type { SignedWebhookOptions } from "./webhooks.js"
import { webhook_setup as setups } from "./generated/webhook-setup.js"
import { configuredWebhookSetup } from "./webhook-setup-plan.js"
import type { ManualWebhookSetup, WebhookSetup } from "./webhook-setup-plan.js"

export type { ManualWebhookSetup, WebhookSetup } from "./webhook-setup-plan.js"

type SetupOptions = Pick<SignedWebhookOptions, "timestampToleranceSeconds"> & {
	readonly acknowledgeProvisioning?: true
}

/** Setup for direct deliveries and managed change notifications. */
export function webhookSetup(
	source: string | ServiceDefinition,
	{ timestampToleranceSeconds, acknowledgeProvisioning }: SetupOptions = {},
): WebhookSetup | null {
	let setup: WebhookSetup | null
	try {
		setup =
			typeof source === "string"
				? isOwnKey(setups, source)
					? setups[source]
					: null
				: configuredWebhookSetup(source.id, source)
	} catch {
		return null
	}
	if (setup?.requiresProvisioningAcknowledgement && acknowledgeProvisioning !== true) {
		return null
	}
	if (
		setup?.requiresTimestampTolerance &&
		(timestampToleranceSeconds === undefined ||
			!Number.isSafeInteger(timestampToleranceSeconds) ||
			timestampToleranceSeconds < 0)
	) {
		return null
	}
	return setup
}

/** Manual setup for an authenticated event and ID. Pass the same receiver policy to delivery verification. */
export function manualWebhookSetup(
	source: string | ServiceDefinition,
	options?: SetupOptions,
): ManualWebhookSetup | null {
	const setup = webhookSetup(source, options)
	return setup?.managedOnly === true ? null : setup
}
