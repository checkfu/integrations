import type { ServiceDefinition } from "./definition.js"
import { webhook_setup as webhookSetup } from "./generated/webhook-setup.js"
import { configuredManualWebhookSetup } from "./webhook-setup-plan.js"
import type { ManualWebhookSetup } from "./webhook-setup-plan.js"

export type { ManualWebhookSetup } from "./webhook-setup-plan.js"

/** Setup for an imported signing secret and a route with an authenticated event and delivery ID. */
export function manualWebhookSetup(source: string | ServiceDefinition): ManualWebhookSetup | null {
  if (typeof source === "string") {
    return Object.hasOwn(webhookSetup, source) ? webhookSetup[source as keyof typeof webhookSetup] : null
  }
  try {
    return configuredManualWebhookSetup(source.id, source)
  } catch {
    return null
  }
}
