declare const _default: {
    readonly name: "Contentful";
    readonly mcp: {
        readonly url: "https://mcp.contentful.com/mcp";
        readonly registration: "dynamic";
        readonly accepts: readonly [{
            readonly credential: "sign_in";
        }];
    };
    readonly credentials: {
        readonly sign_in: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in with Contentful";
            readonly permissions: "What the signed-in person can already do in Contentful. This sign-in works on the MCP server only.";
            readonly discover: "https://mcp.contentful.com/mcp";
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "Contentful";
    readonly mcp: {
        readonly url: "https://mcp.contentful.com/mcp";
        readonly auth: readonly ["oauth"];
    };
};
