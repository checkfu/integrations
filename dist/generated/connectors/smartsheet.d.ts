declare const _default: {
    readonly name: "Smartsheet";
    readonly mcp: {
        readonly url: "https://mcp.smartsheet.com";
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
            readonly label: "Smartsheet API access token";
            readonly permissions: "Act as the Smartsheet user who owns the token, with everything that user can do. Sent as a bearer token to the Smartsheet API and to its MCP server.";
            readonly fields: readonly [{
                readonly id: "token";
                readonly label: "API access token";
                readonly secret: true;
                readonly help: "Generate it in Smartsheet as described at https://help.smartsheet.com/articles/2482389-generate-API-key";
            }];
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "Smartsheet";
    readonly mcp: {
        readonly url: "https://mcp.smartsheet.com";
        readonly auth: readonly ["bearer"];
    };
};
