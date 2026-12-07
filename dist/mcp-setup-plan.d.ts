import type { ServiceDefinition, SettingField } from "./definition.js";
interface McpSetupAuthenticationDescription {
    readonly label: string;
    readonly permissions?: string;
}
export type McpSetupAuthentication = McpSetupAuthenticationDescription & ({
    readonly kind: "oauth";
    readonly clientSetup?: readonly string[];
} | {
    readonly kind: "basic" | "manual";
} | {
    readonly kind: "header";
    readonly header: string;
    readonly format: "raw" | "bearer";
});
export interface McpSetup {
    readonly name: string;
    readonly url: string;
    readonly settings: readonly SettingField[];
    readonly authentication: readonly McpSetupAuthentication[];
}
export declare function configuredMcpSetup({ name, reference }: ServiceDefinition): McpSetup | undefined;
export {};
