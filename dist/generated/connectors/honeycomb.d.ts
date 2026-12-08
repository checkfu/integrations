declare const _default: {
    readonly name: "Honeycomb";
    readonly mcp: {
        readonly url: "https://{region.mcp}/mcp";
        readonly registration: "client_id_document";
        readonly accepts: readonly [{
            readonly credential: "mcp_sign_in";
        }];
    };
    readonly credentials: {
        readonly mcp_sign_in: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in to Honeycomb MCP";
            readonly discover: "https://{region.mcp}/mcp";
            readonly registration: "client_id_document";
            readonly permissions: "OAuth advertises mcp:read and mcp:write. The approved team, scope, and plan govern which telemetry and tools the client can access.";
            readonly client: {
                readonly setup: readonly ["Choose the same region as your Honeycomb team and complete browser consent."];
            };
        };
    };
    readonly settings: readonly [{
        readonly id: "region";
        readonly label: "Honeycomb region";
        readonly default: "us";
        readonly choices: readonly [{
            readonly value: "us";
            readonly label: "United States";
            readonly hosts: {
                readonly api: "api.honeycomb.io";
                readonly mcp: "mcp.honeycomb.io";
            };
        }, {
            readonly value: "eu";
            readonly label: "European Union";
            readonly hosts: {
                readonly api: "api.eu1.honeycomb.io";
                readonly mcp: "mcp.eu1.honeycomb.io";
            };
        }];
    }];
};
export default _default;
export declare const preset: {
    readonly name: "Honeycomb";
    readonly mcp: {
        readonly url: "https://{region.mcp}/mcp";
        readonly auth: readonly ["oauth"];
    };
};
