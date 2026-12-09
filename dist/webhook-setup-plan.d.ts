import type { ServiceDefinition } from "./definition.js";
export interface ManualWebhookSetup {
    readonly name: string;
    readonly requiresAccount: boolean;
    readonly requiresTimestampTolerance?: true;
    readonly events: readonly string[];
    readonly requires?: string;
}
export interface WebhookSetup extends ManualWebhookSetup {
    readonly managedOnly?: true;
    readonly requiresProvisioningAcknowledgement?: true;
}
export declare function configuredWebhookSetup(id: string, service: Omit<ServiceDefinition, "format" | "id">): WebhookSetup | null;
