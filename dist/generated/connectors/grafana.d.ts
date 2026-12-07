declare const _default: {
    readonly name: "Grafana";
    readonly mcp: {
        readonly url: "https://mcp.grafana.com/mcp";
        readonly registration: "client_id_document";
        readonly accepts: readonly [{
            readonly credential: "cloud_mcp_sign_in";
        }];
    };
    readonly credentials: {
        readonly cloud_mcp_sign_in: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in to Grafana Cloud MCP";
            readonly permissions: "The connection acts as the Grafana Cloud user with the stack, tool areas, and access level approved during consent. Leave Read access selected and clear both Query any data source and Write access to omit raw SQL and write tools. A stack without tool-area controls grants all tool areas allowed by the selected access level.";
            readonly discover: "https://mcp.grafana.com/mcp";
            readonly registration: "client_id_document";
            readonly client: {
                readonly setup: readonly ["Enable Grafana Cloud MCP for the stack and complete the browser consent flow with a user who has the required Grafana Assistant permissions."];
            };
        };
    };
    readonly settings: readonly [{
        readonly id: "stack_host";
        readonly label: "Grafana Cloud stack hostname";
        readonly help: "Enter the hostname of the Grafana Cloud stack where the service account was created.";
        readonly placeholder: "example.grafana.net";
        readonly pattern: "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\\.grafana\\.net$";
        readonly host: {
            readonly suffixes: readonly ["grafana.net"];
        };
    }, {
        readonly id: "namespace";
        readonly label: "Grafana Cloud dashboard namespace";
        readonly help: "Enter stacks- followed by the instance ID for the stack.";
        readonly placeholder: "stacks-12345";
        readonly pattern: "^stacks-[0-9]+$";
    }];
};
export default _default;
export declare const preset: {
    readonly name: "Grafana";
    readonly mcp: {
        readonly url: "https://mcp.grafana.com/mcp";
        readonly auth: readonly ["oauth"];
    };
};
