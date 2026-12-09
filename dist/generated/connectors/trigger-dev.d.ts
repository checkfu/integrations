declare const _default: {
    readonly name: "Trigger.dev";
    readonly mcp: {
        readonly url: "https://mcp.trigger.dev/mcp";
        readonly registration: "dynamic";
        readonly accepts: readonly [{
            readonly credential: "sign_in";
        }, {
            readonly credential: "personal_token";
            readonly send: {
                readonly header: "Authorization";
                readonly value: "Bearer {token}";
            };
        }];
    };
    readonly credentials: {
        readonly sign_in: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in to Trigger.dev";
            readonly permissions: "Reads or manages project resources with the signed-in user's access and organization policy.";
            readonly discover: "https://mcp.trigger.dev/mcp";
            readonly registration: "dynamic";
        };
        readonly personal_token: {
            readonly type: "secret";
            readonly label: "Trigger.dev personal access token";
            readonly permissions: "The hosted MCP server uses the account's organization and project grants. Review tool permissions before connecting.";
            readonly fields: readonly [{
                readonly id: "token";
                readonly label: "Personal access token";
                readonly secret: true;
            }];
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "Trigger.dev";
    readonly mcp: {
        readonly url: "https://mcp.trigger.dev/mcp";
        readonly auth: readonly ["bearer", "oauth"];
    };
};
