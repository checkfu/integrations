declare const _default: {
    readonly name: "Notion";
    readonly mcp: {
        readonly url: "https://mcp.notion.com/mcp";
        readonly registration: "client_id_document";
        readonly accepts: readonly [{
            readonly credential: "sign_in";
        }];
    };
    readonly credentials: {
        readonly sign_in: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in with Notion";
            readonly permissions: "The pages and databases the signed-in person chooses to share. This sign-in works on the MCP server only, not on the API.";
            readonly discover: "https://mcp.notion.com/mcp";
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "Notion";
    readonly mcp: {
        readonly url: "https://mcp.notion.com/mcp";
        readonly auth: readonly ["oauth"];
    };
};
