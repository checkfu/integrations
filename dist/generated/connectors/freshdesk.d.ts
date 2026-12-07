declare const _default: {
    readonly name: "Freshdesk";
    readonly mcp: {
        readonly url: "https://{subdomain}.freshdesk.com/mcp";
        readonly accepts: readonly [{
            readonly credential: "api_key";
            readonly send: {
                readonly header: "Authorization";
                readonly value: "{token}";
            };
        }];
    };
    readonly credentials: {
        readonly api_key: {
            readonly type: "secret";
            readonly label: "Freshdesk API key";
            readonly permissions: "Everything the key's owner can do in Freshdesk through the MCP server: Freshdesk says actions performed through MCP inherit the permissions of the API key, that the server has no authorization layer of its own, and that only users with the administrator or agent role can use it. A key belonging to a limited role restricts the tools accordingly.";
            readonly fields: readonly [{
                readonly id: "token";
                readonly label: "API key";
                readonly secret: true;
                readonly help: "Your personal API key, shown below the change-password section of your profile settings in the Freshdesk support portal.";
            }];
        };
    };
    readonly settings: readonly [{
        readonly id: "subdomain";
        readonly label: "Freshdesk subdomain";
        readonly placeholder: "acme";
        readonly help: "The first part of your Freshdesk address. If the address is https://acme.freshdesk.com, enter acme. Freshdesk says custom domains are not supported for the MCP endpoint, so use the freshdesk.com address.";
        readonly pattern: "^[A-Za-z0-9-]+$";
    }];
};
export default _default;
export declare const preset: {
    readonly name: "Freshdesk";
    readonly mcp: {
        readonly url: "https://{subdomain}.freshdesk.com/mcp";
        readonly auth: readonly [];
    };
};
