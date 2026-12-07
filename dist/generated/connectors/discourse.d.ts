declare const _default: {
    readonly name: "Discourse";
    readonly mcp: {
        readonly url: "https://{host}/mcp";
        readonly registration: "client_id_document";
        readonly accepts: readonly [{
            readonly credential: "mcp_sign_in";
        }];
    };
    readonly credentials: {
        readonly mcp_sign_in: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in to Discourse MCP";
            readonly permissions: "MCP tools operate with the signed-in Discourse user's forum permissions and the forum's enabled MCP policies.";
            readonly discover: "https://{host}/mcp";
            readonly registration: "client_id_document";
            readonly client: {
                readonly setup: readonly ["Ask your forum administrator to enable MCP and allow your OAuth client before signing in."];
            };
        };
    };
    readonly settings: readonly [{
        readonly id: "host";
        readonly label: "Discourse forum hostname";
        readonly placeholder: "forum.example.com";
        readonly help: "Enter the hostname of your forum. Your administrator can enable MCP and control which OAuth clients may connect to that forum.";
        readonly host: {
            readonly owner_named: true;
        };
    }];
};
export default _default;
export declare const preset: {
    readonly name: "Discourse";
    readonly mcp: {
        readonly url: "https://{host}/mcp";
        readonly auth: readonly ["oauth"];
    };
};
