import type { ServiceDefinition } from "./definition.js";
export interface ManualWebhookSetup {
    readonly name: string;
    readonly requiresAccount: boolean;
    readonly requiresTimestampTolerance?: true;
    readonly events: readonly string[];
    readonly requires?: string;
}
export declare function configuredManualWebhookSetup(id: string, service: Omit<ServiceDefinition, "format" | "id">): ManualWebhookSetup | null;
