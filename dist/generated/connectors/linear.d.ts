declare const _default: {
    readonly name: "Linear";
    readonly mcp: {
        readonly url: "https://mcp.linear.app/mcp";
        readonly registration: "client_id_document";
        readonly accepts: readonly [{
            readonly credential: "sign_in";
        }, {
            readonly credential: "api_key";
            readonly send: {
                readonly header: "Authorization";
                readonly value: "Bearer {token}";
            };
        }];
    };
    readonly credentials: {
        readonly sign_in: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in with Linear";
            readonly permissions: "What the signed-in person can see and do in Linear. This sign-in works on the MCP server only, not on the API.";
            readonly discover: "https://mcp.linear.app/mcp";
        };
        readonly api_key: {
            readonly type: "secret";
            readonly label: "Personal API key";
            readonly permissions: "Everything the key's owner can do in Linear, unless the key was created with narrower access.";
            readonly fields: readonly [{
                readonly id: "token";
                readonly label: "Personal API key";
                readonly secret: true;
                readonly placeholder: "lin_api_...";
                readonly help: "Create one in Linear's settings.";
            }];
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "Linear";
    readonly mcp: {
        readonly url: "https://mcp.linear.app/mcp";
        readonly auth: readonly ["bearer", "oauth"];
    };
};
