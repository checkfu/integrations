declare const _default: {
    readonly name: "monday.com";
    readonly mcp: {
        readonly url: "https://mcp.monday.com/mcp";
        readonly registration: "client_id_document";
        readonly accepts: readonly [{
            readonly credential: "sign_in";
        }, {
            readonly credential: "api_token";
            readonly send: {
                readonly header: "Authorization";
                readonly value: "Bearer {token}";
            };
        }];
    };
    readonly credentials: {
        readonly sign_in: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in with monday.com";
            readonly permissions: "What the signed-in person can see and do in monday.com, narrowed to the permissions they approve on the consent screen. This sign-in is documented for the MCP server only.";
            readonly discover: "https://mcp.monday.com/mcp";
        };
        readonly api_token: {
            readonly type: "secret";
            readonly label: "Personal API token";
            readonly permissions: "Everything the token's owner can do in monday.com.";
            readonly fields: readonly [{
                readonly id: "token";
                readonly label: "Personal API token";
                readonly secret: true;
                readonly help: "In monday.com, click your profile picture, choose Developers, then API token and Show. Account admins can also use Administration, Connections, Personal API token.";
            }];
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "monday.com";
    readonly mcp: {
        readonly url: "https://mcp.monday.com/mcp";
        readonly auth: readonly ["bearer", "oauth"];
    };
};
