import type { ServiceDefinition, SettingField } from "./definition.js";
export type McpSetupAuthentication = {
    readonly kind: "oauth" | "basic" | "manual";
    readonly label: string;
} | {
    readonly kind: "header";
    readonly label: string;
    readonly header: string;
    readonly format: "raw" | "bearer";
};
export interface McpSetup {
    readonly name: string;
    readonly url: string;
    readonly settings: readonly SettingField[];
    readonly authentication: readonly McpSetupAuthentication[];
}
export declare function configuredMcpSetup({ name, reference }: ServiceDefinition): McpSetup | undefined;
