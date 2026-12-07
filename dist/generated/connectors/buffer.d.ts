declare const _default: {
    readonly name: "Buffer";
    readonly mcp: {
        readonly url: "https://mcp.buffer.com/mcp";
        readonly registration: "dynamic";
        readonly accepts: readonly [{
            readonly credential: "mcp_sign_in";
        }, {
            readonly credential: "api_key";
            readonly send: {
                readonly header: "Authorization";
                readonly value: "Bearer {token}";
            };
        }];
    };
    readonly credentials: {
        readonly mcp_sign_in: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in with Buffer";
            readonly permissions: "Uses the scopes approved by the Buffer user for the MCP server. The server advertises permissions that can allow creating or changing content.";
            readonly discover: "https://mcp.buffer.com/mcp";
            readonly registration: "dynamic";
        };
        readonly api_key: {
            readonly type: "secret";
            readonly label: "Buffer personal API key";
            readonly permissions: "Acts as the Buffer account across the organizations and channels that account can access. The key's selected API permissions limit operations.";
            readonly fields: readonly [{
                readonly id: "token";
                readonly label: "Buffer API key";
                readonly secret: true;
                readonly help: "In a Buffer organization you own, use a verified account and create a personal key under Settings, then API. Select accountRead and postsRead for the documented read queries.";
            }];
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "Buffer";
    readonly mcp: {
        readonly url: "https://mcp.buffer.com/mcp";
        readonly auth: readonly ["bearer", "oauth"];
    };
};
