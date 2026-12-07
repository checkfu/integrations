declare const _default: {
    readonly name: "Freshservice";
    readonly mcp: {
        readonly url: "https://{subdomain}.freshservice.com/mcp";
        readonly registration: "dynamic";
        readonly accepts: readonly [{
            readonly credential: "mcp_sign_in";
        }, {
            readonly credential: "mcp_agent_key";
            readonly send: {
                readonly header: "Authorization";
                readonly value: "{key}";
            };
        }];
    };
    readonly credentials: {
        readonly mcp_sign_in: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in to Freshservice";
            readonly discover: "https://{subdomain}.freshservice.com/mcp";
            readonly registration: "dynamic";
            readonly permissions: "Available on Growth, Pro, and Enterprise. MCP tools use the signed-in role and the server configuration selected by an administrator. Enabled tools can read or write the account.";
            readonly client: {
                readonly setup: readonly ["Use a Freshworks Developer account. Ask your organization administrator to provision one if needed.", "In Freshservice, open Admin Settings, MCP, MCP Details and confirm the server URL and enabled tools."];
            };
        };
        readonly mcp_agent_key: {
            readonly type: "secret";
            readonly label: "Freshservice individual agent API key";
            readonly permissions: "For agents using clients without OAuth. Requesters use OAuth.";
            readonly fields: readonly [{
                readonly id: "key";
                readonly label: "Individual API key";
                readonly secret: true;
                readonly help: "Copy your own Freshservice agent API key from Profile Settings.";
            }];
        };
    };
    readonly settings: readonly [{
        readonly id: "subdomain";
        readonly label: "Freshservice subdomain";
        readonly placeholder: "acme";
        readonly pattern: "^[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?$";
        readonly help: "Enter the first label of your original Freshservice hostname. For acme.freshservice.com, enter acme.";
    }];
};
export default _default;
export declare const preset: {
    readonly name: "Freshservice";
    readonly mcp: {
        readonly url: "https://{subdomain}.freshservice.com/mcp";
        readonly auth: readonly ["oauth"];
    };
};
