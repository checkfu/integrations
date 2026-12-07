import type { ServiceDefinition } from "./definition.js";
import type { ManualWebhookSetup } from "./webhook-setup-plan.js";
export type { ManualWebhookSetup } from "./webhook-setup-plan.js";
/** Setup for an imported signing secret and a route with an authenticated event and delivery ID. */
export declare function manualWebhookSetup(source: string | ServiceDefinition): ManualWebhookSetup | null;
