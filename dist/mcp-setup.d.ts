import type { ServiceDefinition, SettingField } from "./definition.js";
import type { Values } from "./templates.js";
export interface McpSetup {
    readonly name: string;
    readonly url: string;
    readonly settings: readonly SettingField[];
}
export declare function mcpSetup(source: string | ServiceDefinition): McpSetup | undefined;
export declare function mcpSetupUrl(source: string | ServiceDefinition, settings?: Values): string;
