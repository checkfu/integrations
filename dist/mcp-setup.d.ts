import type { ServiceDefinition } from "./definition.js";
import type { McpSetup } from "./mcp-setup-plan.js";
import type { Values } from "./templates.js";
export type { McpSetup, McpSetupAuthentication } from "./mcp-setup-plan.js";
export declare function mcpSetup(source: string | ServiceDefinition): McpSetup | undefined;
export declare function mcpSetupUrl(source: string | ServiceDefinition, settings?: Values): string;
