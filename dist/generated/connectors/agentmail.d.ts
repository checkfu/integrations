declare const _default: {
    readonly name: "AgentMail";
    readonly mcp: {
        readonly url: "https://mcp.agentmail.to/mcp";
        readonly registration: "dynamic";
        readonly accepts: readonly [{
            readonly credential: "mcp_login";
        }, {
            readonly credential: "api_key";
            readonly send: {
                readonly header: "x-api-key";
                readonly value: "{token}";
            };
        }];
    };
    readonly credentials: {
        readonly mcp_login: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in to AgentMail";
            readonly discover: "https://mcp.agentmail.to/mcp";
            readonly registration: "dynamic";
            readonly permissions: "OAuth uses your console identity and asks you to select an organization if you belong to several. Review the selected organization and the read and write tools granted to the client.";
        };
        readonly api_key: {
            readonly type: "secret";
            readonly label: "AgentMail API key";
            readonly permissions: "Use an organization-scoped API key with permission to read organization metadata and the required inbox. The inbox action reads one inbox record.";
            readonly fields: readonly [{
                readonly id: "token";
                readonly label: "API key";
                readonly secret: true;
                readonly help: "Create an organization-scoped key from API Keys in the AgentMail Console.";
            }];
        };
    };
    readonly settings: readonly [{
        readonly id: "region";
        readonly label: "AgentMail API region";
        readonly help: "Choose the region that issued your API key. AgentMail offers the EU region on its Enterprise plan. Use https://api.agentmail.eu/v0 with an EU key.";
        readonly default: "us";
        readonly choices: readonly [{
            readonly value: "us";
            readonly label: "United States";
            readonly hosts: {
                readonly api: "api.agentmail.to";
            };
            readonly surfaces: readonly ["api"];
        }, {
            readonly value: "eu";
            readonly label: "European Union";
            readonly hosts: {
                readonly api: "api.agentmail.eu";
            };
            readonly surfaces: readonly ["api"];
        }];
    }];
};
export default _default;
export declare const preset: {
    readonly name: "AgentMail";
    readonly mcp: {
        readonly url: "https://mcp.agentmail.to/mcp";
        readonly auth: readonly ["oauth"];
    };
};
