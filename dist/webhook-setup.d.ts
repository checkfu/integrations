import type { ServiceDefinition } from "./definition.js";
import type { SignedWebhookOptions } from "./webhooks.js";
import type { ManualWebhookSetup } from "./webhook-setup-plan.js";
export type { ManualWebhookSetup } from "./webhook-setup-plan.js";
/** Manual setup for an authenticated event and ID. Pass the same receiver policy to delivery verification. */
export declare function manualWebhookSetup(source: string | ServiceDefinition, { timestampToleranceSeconds }?: Pick<SignedWebhookOptions, "timestampToleranceSeconds">): ManualWebhookSetup | null;
