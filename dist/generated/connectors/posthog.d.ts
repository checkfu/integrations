declare const _default: {
    readonly name: "PostHog";
    readonly mcp: {
        readonly url: "https://mcp.posthog.com/mcp";
        readonly registration: "client_id_document";
        readonly accepts: readonly [{
            readonly credential: "api_key";
            readonly send: {
                readonly header: "Authorization";
                readonly value: "Bearer {token}";
            };
        }];
    };
    readonly credentials: {
        readonly api_key: {
            readonly type: "secret";
            readonly label: "Personal API key";
            readonly permissions: "Whatever the scopes chosen when the key was created allow, for its owner's account (the MCP Server preset limits it to the tools of the MCP server and one project).";
            readonly fields: readonly [{
                readonly id: "token";
                readonly label: "Personal API key";
                readonly secret: true;
                readonly help: "Create one under Personal API keys in your PostHog account settings, choosing only the scopes you need (the MCP Server preset for the MCP server). The value is shown once. Needs the user:read scope for the connection check.";
            }];
        };
    };
    readonly settings: readonly [{
        readonly id: "region";
        readonly label: "PostHog Cloud region";
        readonly placeholder: "us";
        readonly help: "Enter us for US Cloud (us.posthog.com) or eu for EU Cloud (eu.posthog.com). Self-hosted installations are not covered.";
        readonly pattern: "^(us|eu)$";
    }];
};
export default _default;
export declare const preset: {
    readonly name: "PostHog";
    readonly mcp: {
        readonly url: "https://mcp.posthog.com/mcp";
        readonly auth: readonly ["bearer"];
    };
};
