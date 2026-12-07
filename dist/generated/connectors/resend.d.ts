declare const _default: {
    readonly name: "Resend";
    readonly mcp: {
        readonly url: "https://mcp.resend.com/mcp";
        readonly registration: "client_id_document";
        readonly accepts: readonly [{
            readonly credential: "sign_in";
        }, {
            readonly credential: "api_key";
            readonly send: {
                readonly header: "Authorization";
                readonly value: "Bearer {key}";
            };
        }];
    };
    readonly credentials: {
        readonly sign_in: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in with Resend";
            readonly permissions: "Whatever the Resend account you sign in to allows through the hosted MCP server. This sign-in works on the MCP server only, not on the API.";
            readonly discover: "https://mcp.resend.com/mcp";
        };
        readonly api_key: {
            readonly type: "secret";
            readonly label: "Resend API key";
            readonly permissions: "A key with full access can manage everything on the account (emails, domains, contacts, webhooks and more); a key limited to sending can only send email. Resend's MCP page says the hosted server also accepts a key as a bearer token.";
            readonly fields: readonly [{
                readonly id: "key";
                readonly label: "API key";
                readonly secret: true;
                readonly placeholder: "re_...";
                readonly help: "Create a key under API Keys in the Resend dashboard. Listing domains, which the connection check does, needs a key that is not limited to sending.";
            }];
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "Resend";
    readonly mcp: {
        readonly url: "https://mcp.resend.com/mcp";
        readonly auth: readonly ["oauth"];
    };
};
