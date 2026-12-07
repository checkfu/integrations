declare const _default: {
    readonly name: "Customer.io";
    readonly mcp: {
        readonly url: "https://{region.mcp}/mcp";
        readonly registration: "dynamic";
        readonly accepts: readonly [{
            readonly credential: "mcp_oauth";
        }];
    };
    readonly credentials: {
        readonly mcp_oauth: {
            readonly type: "oauth_discovered";
            readonly label: "Customer.io MCP sign-in";
            readonly discover: "https://{region.mcp}/mcp";
            readonly registration: "dynamic";
            readonly permissions: "Sign in to the account that has access to the intended workspace. MCP tools can use account data according to granted access and workspace AI settings.";
        };
    };
    readonly settings: readonly [{
        readonly id: "region";
        readonly label: "Customer.io data region";
        readonly default: "us";
        readonly choices: readonly [{
            readonly value: "us";
            readonly label: "United States";
            readonly hosts: {
                readonly api: "api.customer.io";
                readonly mcp: "mcp.customer.io";
            };
        }, {
            readonly value: "eu";
            readonly label: "European Union";
            readonly hosts: {
                readonly api: "api-eu.customer.io";
                readonly mcp: "mcp-eu.customer.io";
            };
        }];
    }, {
        readonly id: "campaign_id";
        readonly label: "Automation ID";
        readonly help: "Select the numeric ID of an existing automation in the connected workspace.";
        readonly placeholder: "42";
        readonly pattern: "^[1-9][0-9]{0,18}$";
    }];
};
export default _default;
export declare const preset: {
    readonly name: "Customer.io";
    readonly mcp: {
        readonly url: "https://{region.mcp}/mcp";
        readonly auth: readonly ["oauth"];
    };
};
