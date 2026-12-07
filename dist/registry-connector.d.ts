import type { ConnectorDefinition } from "./connectors.js";
export type RegistryTransport = "streamable-http" | "sse";
export type RegistryAuth = "key" | "unknown";
export interface RegistryConnector extends ConnectorDefinition {
    readonly id: string;
    readonly tier: "indexed";
    readonly domain: string;
    readonly mcp: {
        readonly url: string;
        readonly transport: RegistryTransport;
        readonly auth: RegistryAuth;
    };
}
/** Convert a public remote from the MCP Registry JSON format. The host supplies any credentials. */
export declare function fromRegistryEntry(input: unknown): RegistryConnector | null;
