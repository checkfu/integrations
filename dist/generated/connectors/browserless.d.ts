declare const _default: {
    readonly name: "Browserless";
    readonly mcp: {
        readonly url: "https://mcp.browserless.io/mcp/connector";
        readonly accepts: readonly [{
            readonly credential: "api_token";
            readonly send: {
                readonly header: "Authorization";
                readonly value: "Bearer {token}";
            };
        }];
    };
    readonly credentials: {
        readonly api_token: {
            readonly type: "secret";
            readonly label: "Browserless API token";
            readonly permissions: "A Browserless API token grants access to the account's Browserless services. The read-only Connector exposes public web reads, text exports, search, site maps, and performance audits. Browser-backed calls consume account units. Free plans reject new requests after the allowance is exhausted, and paid plans can incur overage charges.";
            readonly fields: readonly [{
                readonly id: "token";
                readonly label: "API token";
                readonly secret: true;
                readonly help: "Copy your token from the Browserless account dashboard. Account owners and admins can create or revoke additional tokens under API Keys.";
            }];
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "Browserless";
    readonly mcp: {
        readonly url: "https://mcp.browserless.io/mcp/connector";
        readonly auth: readonly ["bearer"];
    };
};
