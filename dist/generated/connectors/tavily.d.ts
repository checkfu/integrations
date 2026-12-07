declare const _default: {
    readonly name: "Tavily";
    readonly mcp: {
        readonly url: "https://mcp.tavily.com/mcp";
        readonly registration: "client_id_document";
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
            readonly label: "Sign in with Tavily";
            readonly permissions: "Calls Tavily tools using the selected personal or organization account's mcp_auth_default key. Members can use the organization key outside its workspace and under restrictive key visibility policies. Tavily can create it in the Default workspace when needed. Organizations can disable the personal account option.";
            readonly discover: "https://mcp.tavily.com/mcp";
            readonly registration: "client_id_document";
        };
        readonly api_key: {
            readonly type: "secret";
            readonly label: "Tavily API key";
            readonly permissions: "Uses the account and workspace assigned to the key, under its credit limits. The usage endpoint returns both key counters and account plan and pay-as-you-go counters.";
            readonly fields: readonly [{
                readonly id: "token";
                readonly label: "Tavily API key";
                readonly secret: true;
                readonly help: "Create a key in the intended workspace in the Tavily dashboard. Key management and visibility depend on your workspace role and the organization's key policies.";
            }];
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "Tavily";
    readonly mcp: {
        readonly url: "https://mcp.tavily.com/mcp";
        readonly auth: readonly ["bearer", "oauth"];
    };
};
