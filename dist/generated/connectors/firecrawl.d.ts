declare const _default: {
    readonly name: "Firecrawl";
    readonly mcp: {
        readonly url: "https://mcp.firecrawl.dev/v2/mcp-oauth";
        readonly registration: "client_id_document";
        readonly accepts: readonly [{
            readonly credential: "mcp_sign_in";
        }];
    };
    readonly credentials: {
        readonly mcp_sign_in: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in with Firecrawl";
            readonly permissions: "The user signs in and approves a Firecrawl team. Each MCP connection gets its own team key, which the client does not see. Available tools and credit usage follow the selected team's plan.";
            readonly discover: "https://mcp.firecrawl.dev/v2/mcp-oauth";
            readonly registration: "client_id_document";
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "Firecrawl";
    readonly mcp: {
        readonly url: "https://mcp.firecrawl.dev/v2/mcp-oauth";
        readonly auth: readonly ["oauth"];
    };
};
