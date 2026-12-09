import type { ServiceDefinition } from "./definition.js";
import type { SignedWebhookOptions } from "./webhooks.js";
import type { ManualWebhookSetup, WebhookSetup } from "./webhook-setup-plan.js";
export type { ManualWebhookSetup, WebhookSetup } from "./webhook-setup-plan.js";
/** Setup for direct deliveries and managed change notifications. */
export declare function webhookSetup(source: string | ServiceDefinition, { timestampToleranceSeconds }?: Pick<SignedWebhookOptions, "timestampToleranceSeconds">): WebhookSetup | null;
/** Manual setup for an authenticated event and ID. Pass the same receiver policy to delivery verification. */
export declare function manualWebhookSetup(source: string | ServiceDefinition, options?: Pick<SignedWebhookOptions, "timestampToleranceSeconds">): ManualWebhookSetup | null;
