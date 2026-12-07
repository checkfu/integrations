declare const _default: {
    readonly name: "Stripe";
    readonly mcp: {
        readonly url: "https://mcp.stripe.com";
        readonly registration: "dynamic";
        readonly accepts: readonly [{
            readonly credential: "sign_in";
        }, {
            readonly credential: "agent_key";
            readonly send: {
                readonly header: "Authorization";
                readonly value: "Bearer {key}";
            };
        }];
    };
    readonly credentials: {
        readonly sign_in: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in with Stripe";
            readonly permissions: "What you grant on Stripe's consent page: one or more live mode accounts or sandboxes, with permissions set for each. This sign-in works on the MCP server only, not on the API. Stripe ends the session 14 days after you sign in; after that you sign in again.";
            readonly discover: "https://mcp.stripe.com";
        };
        readonly agent_key: {
            readonly type: "secret";
            readonly label: "Agent API key";
            readonly permissions: "Only what was chosen for the key when it was created: no access, read or write for each kind of data. Because the key is tagged as an agent's, Stripe also applies the account's approval rules, which hold sensitive actions such as payouts and refunds for a reviewer.";
            readonly fields: readonly [{
                readonly id: "key";
                readonly label: "Agent API key";
                readonly secret: true;
                readonly placeholder: "rk_live_...";
                readonly help: "Create a restricted key at dashboard.stripe.com/apikeys and, when Stripe asks what the key is for, choose \"Authorizing agent access to your account\". A key made in a sandbox reaches test data only.";
            }];
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "Stripe";
    readonly mcp: {
        readonly url: "https://mcp.stripe.com";
        readonly auth: readonly ["oauth"];
    };
};
