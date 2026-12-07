declare const _default: {
    readonly name: "Airbyte";
    readonly mcp: {
        readonly url: "https://airbyte.mcp.kapa.ai/";
        readonly registration: "dynamic";
        readonly accepts: readonly [{
            readonly credential: "knowledge_oauth";
        }];
    };
    readonly credentials: {
        readonly knowledge_oauth: {
            readonly type: "oauth_discovered";
            readonly label: "Connect to Airbyte's documentation MCP";
            readonly discover: "https://airbyte.mcp.kapa.ai/";
            readonly registration: "dynamic";
            readonly permissions: "The Airbyte Knowledge MCP searches public Airbyte documentation, API specifications, videos, issues, and pull requests. It uses Kapa's OAuth issuer and does not access Airbyte workspace data or connector credentials.";
        };
    };
    readonly settings: readonly [{
        readonly id: "workspace_id";
        readonly label: "Airbyte Cloud workspace UUID";
        readonly placeholder: "00000000-0000-4000-8000-000000000000";
        readonly pattern: "^[0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{12}$";
        readonly help: "Use the UUID of the existing workspace you want to check.";
    }];
};
export default _default;
export declare const preset: {
    readonly name: "Airbyte";
    readonly mcp: {
        readonly url: "https://airbyte.mcp.kapa.ai/";
        readonly auth: readonly ["oauth"];
    };
};
