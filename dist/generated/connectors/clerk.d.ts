declare const _default: {
    readonly name: "Clerk";
    readonly mcp: {
        readonly url: "https://mcp.clerk.com/mcp";
        readonly registration: "client_id_document";
        readonly accepts: readonly [{
            readonly credential: "sign_in";
        }];
    };
    readonly credentials: {
        readonly sign_in: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in with Clerk";
            readonly permissions: "You sign in with the Clerk account you use for the Dashboard and choose the workspace the agent can reach. The server acts as you, so it can do only what your role in that workspace allows, including reading and managing applications, users, Organizations and domains. This sign-in works on the MCP server only, not on the API.";
            readonly discover: "https://mcp.clerk.com/mcp";
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "Clerk";
    readonly mcp: {
        readonly url: "https://mcp.clerk.com/mcp";
        readonly auth: readonly ["oauth"];
    };
};
