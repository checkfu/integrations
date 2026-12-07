declare const _default: {
    readonly name: "Sentry";
    readonly mcp: {
        readonly url: "https://mcp.sentry.dev/mcp";
        readonly registration: "client_id_document";
        readonly accepts: readonly [{
            readonly credential: "sign_in";
        }];
    };
    readonly credentials: {
        readonly sign_in: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in with Sentry";
            readonly permissions: "What you approve on the consent screen: your Sentry account, reached through the MCP server, limited to the skills (groups of tools: inspect, seer, triage, project-management) you choose there. This sign-in works on the MCP server only, not on the API.";
            readonly discover: "https://mcp.sentry.dev/mcp";
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "Sentry";
    readonly mcp: {
        readonly url: "https://mcp.sentry.dev/mcp";
        readonly auth: readonly ["oauth"];
    };
};
