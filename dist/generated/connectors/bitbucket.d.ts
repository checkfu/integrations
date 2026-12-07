declare const _default: {
    readonly name: "Bitbucket Cloud";
    readonly mcp: {
        readonly url: "https://mcp.atlassian.com/v2/mcp";
        readonly registration: "client_id_document";
        readonly accepts: readonly [{
            readonly credential: "api_token";
            readonly send: {
                readonly basic: {
                    readonly username: "{email}";
                    readonly password: "{token}";
                };
            };
        }];
    };
    readonly credentials: {
        readonly api_token: {
            readonly type: "secret";
            readonly label: "Atlassian API token";
            readonly permissions: "Set when the token is created: Bitbucket API tokens must have scopes. It acts as the Atlassian account that created it.";
            readonly fields: readonly [{
                readonly id: "email";
                readonly label: "Atlassian account email";
                readonly placeholder: "you@example.com";
                readonly help: "The email address of the Atlassian account that owns the token.";
            }, {
                readonly id: "token";
                readonly label: "API token";
                readonly secret: true;
                readonly help: "Create an API token with the scopes the agent needs, including the webhook scopes to create webhooks.";
            }];
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "Bitbucket Cloud";
    readonly mcp: {
        readonly url: "https://mcp.atlassian.com/v2/mcp";
        readonly auth: readonly [];
    };
};
