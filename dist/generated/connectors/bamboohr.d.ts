declare const _default: {
    readonly name: "BambooHR";
    readonly mcp: {
        readonly url: "https://{subdomain}.bamboohr.com/api/mcp";
        readonly accepts: readonly [{
            readonly credential: "mcp_token";
            readonly send: {
                readonly header: "Authorization";
                readonly value: "Bearer {token}";
            };
        }];
    };
    readonly credentials: {
        readonly mcp_token: {
            readonly type: "secret";
            readonly label: "BambooHR access token for the MCP server";
            readonly permissions: "What the token's scopes and its user's own permissions allow on the MCP server. BambooHR says the server cannot grant access a user does not already have.";
            readonly fields: readonly [{
                readonly id: "token";
                readonly label: "Access token";
                readonly secret: true;
                readonly help: "A token sent as a bearer token. BambooHR says such a token expires after an hour, so paste a fresh one when it stops working.";
            }];
        };
    };
    readonly settings: readonly [{
        readonly id: "subdomain";
        readonly label: "BambooHR company domain";
        readonly placeholder: "mycompany";
        readonly help: "The text before .bamboohr.com in your company's BambooHR address. If the address is https://mycompany.bamboohr.com, enter mycompany.";
        readonly pattern: "^[A-Za-z0-9-]+$";
    }];
};
export default _default;
export declare const preset: {
    readonly name: "BambooHR";
    readonly mcp: {
        readonly url: "https://{subdomain}.bamboohr.com/api/mcp";
        readonly auth: readonly ["bearer"];
    };
};
