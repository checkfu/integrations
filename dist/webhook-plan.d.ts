import type { ServiceDefinition } from "./definition.js";
import type { WebhookDefinition } from "./webhooks.js";
export declare function webhookPlan(id: string, { name, reference, surfaces }: Omit<ServiceDefinition, "format" | "id">): WebhookDefinition | null;
