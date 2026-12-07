declare const _default: {
    readonly name: "Tally";
    readonly mcp: {
        readonly url: "https://api.tally.so/mcp";
        readonly registration: "dynamic";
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
            readonly label: "Sign in with Tally";
            readonly permissions: "What the signed-in person can see and do in Tally through the MCP server. This sign-in works on the MCP server only, not on the API.";
            readonly discover: "https://api.tally.so/mcp";
        };
        readonly api_key: {
            readonly type: "secret";
            readonly label: "API key";
            readonly permissions: "Everything the key's owner can do in Tally. A key is created in the context of the owner's own user.";
            readonly fields: readonly [{
                readonly id: "token";
                readonly label: "API key";
                readonly secret: true;
                readonly placeholder: "tly-...";
                readonly help: "Create one in Tally under Settings, then API keys (tally.so/settings/api-keys). It is shown once.";
            }];
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "Tally";
    readonly mcp: {
        readonly url: "https://api.tally.so/mcp";
        readonly auth: readonly ["bearer", "oauth"];
    };
};
