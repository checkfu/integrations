export declare const connectors: {
    readonly github: {
        readonly name: "GitHub";
        readonly mcp: {
            readonly url: "https://api.githubcopilot.com/mcp/";
            readonly transport: "streamable-http";
            readonly auth: readonly ["bearer"];
        };
    };
    readonly linear: {
        readonly name: "Linear";
        readonly mcp: {
            readonly url: "https://mcp.linear.app/mcp";
            readonly transport: "streamable-http";
            readonly auth: readonly ["oauth", "bearer"];
            readonly oauthDefaultScopes: readonly ["read"];
        };
    };
    readonly notion: {
        readonly name: "Notion";
        readonly mcp: {
            readonly url: "https://mcp.notion.com/mcp";
            readonly transport: "streamable-http";
            readonly auth: readonly ["oauth"];
        };
    };
};
