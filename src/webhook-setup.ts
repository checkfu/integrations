import type { ServiceDefinition } from "./definition.js"
import type { SignedWebhookOptions } from "./webhooks.js"
import { webhook_setup as webhookSetup } from "./generated/webhook-setup.js"
import { configuredManualWebhookSetup } from "./webhook-setup-plan.js"
import type { ManualWebhookSetup } from "./webhook-setup-plan.js"

export type { ManualWebhookSetup } from "./webhook-setup-plan.js"

/** Manual setup for an authenticated event and ID. Pass the same receiver policy to delivery verification. */
export function manualWebhookSetup(
  source: string | ServiceDefinition,
  { timestampToleranceSeconds }: Pick<SignedWebhookOptions, "timestampToleranceSeconds"> = {},
): ManualWebhookSetup | null {
  let setup: ManualWebhookSetup | null
  try {
    setup =
      typeof source === "string"
        ? Object.hasOwn(webhookSetup, source)
          ? webhookSetup[source as keyof typeof webhookSetup]
          : null
        : configuredManualWebhookSetup(source.id, source)
  } catch {
    return null
  }
  if (
    setup?.requiresTimestampTolerance &&
    (timestampToleranceSeconds === undefined ||
      !Number.isSafeInteger(timestampToleranceSeconds) ||
      timestampToleranceSeconds < 0)
  )
    return null
  return setup
}
