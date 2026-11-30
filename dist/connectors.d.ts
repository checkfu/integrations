import { connectors } from "./generated/connectors.js";
export { connectors };
export type ConnectorAuth = "oauth" | "bearer";
export interface ConnectorDefinition {
    readonly name: string;
    readonly mcp: {
        readonly url: string;
        readonly transport: "streamable-http";
        readonly auth: ReadonlyArray<ConnectorAuth>;
        readonly oauthDefaultScopes?: ReadonlyArray<string>;
    };
}
export type ConnectorId = keyof typeof connectors;
