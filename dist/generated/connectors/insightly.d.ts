declare const _default: {
    readonly name: "Insightly CRM";
    readonly mcp: {
        readonly url: "https://mcp.insightly.com/mcp";
        readonly registration: "dynamic";
        readonly accepts: readonly [{
            readonly credential: "mcp_login";
        }];
    };
    readonly credentials: {
        readonly mcp_login: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in to Insightly CRM MCP";
            readonly discover: "https://mcp.insightly.com/mcp";
            readonly registration: "dynamic";
            readonly permissions: "Access follows the signed-in user's permissions in the selected CRM instance. The server can read, create, and update records within those permissions.";
        };
    };
    readonly settings: readonly [{
        readonly id: "pod";
        readonly label: "Insightly API pod";
        readonly placeholder: "na1";
        readonly pattern: "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$";
        readonly help: "Open User Settings and find the API URL beneath the API key. For api.na1.insightly.com, enter na1.";
    }];
};
export default _default;
export declare const preset: {
    readonly name: "Insightly CRM";
    readonly mcp: {
        readonly url: "https://mcp.insightly.com/mcp";
        readonly auth: readonly ["oauth"];
    };
};
