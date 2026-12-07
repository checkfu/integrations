declare const _default: {
    readonly name: "Hunter";
    readonly mcp: {
        readonly url: "https://mcp.hunter.io/mcp";
        readonly registration: "dynamic";
        readonly accepts: readonly [{
            readonly credential: "mcp_sign_in";
        }, {
            readonly credential: "api_key";
            readonly send: {
                readonly header: "X-API-Key";
                readonly value: "{token}";
            };
        }];
    };
    readonly credentials: {
        readonly mcp_sign_in: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in to Hunter MCP";
            readonly discover: "https://mcp.hunter.io/mcp";
            readonly registration: "dynamic";
        };
        readonly api_key: {
            readonly type: "secret";
            readonly label: "Hunter personal API key";
            readonly fields: readonly [{
                readonly id: "token";
                readonly label: "API key";
                readonly secret: true;
                readonly help: "Copy the key from Account, then API.";
            }];
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "Hunter";
    readonly mcp: {
        readonly url: "https://mcp.hunter.io/mcp";
        readonly auth: readonly ["oauth"];
    };
};
