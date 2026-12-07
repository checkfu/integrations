declare const _default: {
    readonly name: "Lemlist";
    readonly mcp: {
        readonly url: "https://app.lemlist.com/mcp";
        readonly registration: "dynamic";
        readonly accepts: readonly [{
            readonly credential: "mcp_sign_in";
        }, {
            readonly credential: "api_key";
            readonly send: {
                readonly header: "X-API-Key";
                readonly value: "{api_key}";
            };
        }];
    };
    readonly credentials: {
        readonly mcp_sign_in: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in to Lemlist MCP";
            readonly discover: "https://app.lemlist.com/mcp";
            readonly registration: "dynamic";
            readonly client: {
                readonly setup: readonly ["Use a client name other than the reserved Lemlist name."];
            };
        };
        readonly api_key: {
            readonly type: "secret";
            readonly label: "Lemlist API key";
            readonly fields: readonly [{
                readonly id: "api_key";
                readonly label: "API key";
                readonly secret: true;
            }];
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "Lemlist";
    readonly mcp: {
        readonly url: "https://app.lemlist.com/mcp";
        readonly auth: readonly ["oauth"];
    };
};
