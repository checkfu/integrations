declare const _default: {
    readonly name: "Vercel";
    readonly mcp: {
        readonly url: "https://mcp.vercel.com";
        readonly registration: "client_id_document";
        readonly accepts: readonly [{
            readonly credential: "sign_in";
        }];
    };
    readonly credentials: {
        readonly sign_in: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in with Vercel";
            readonly permissions: "Vercel says a connection to its MCP server has the same access as your Vercel user account, in the teams you grant it during sign-in. Your existing Vercel permissions still apply. This sign-in works on the MCP server only, not on the API.";
            readonly discover: "https://mcp.vercel.com";
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "Vercel";
    readonly mcp: {
        readonly url: "https://mcp.vercel.com";
        readonly auth: readonly ["oauth"];
    };
};
