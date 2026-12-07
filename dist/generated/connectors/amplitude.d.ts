declare const _default: {
    readonly name: "Amplitude";
    readonly mcp: {
        readonly url: "https://{region.mcp}/mcp";
        readonly registration: "client_id_document";
        readonly accepts: readonly [{
            readonly credential: "mcp_login";
        }];
    };
    readonly credentials: {
        readonly mcp_login: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in to Amplitude MCP";
            readonly discover: "https://{region.mcp}/mcp";
            readonly registration: "client_id_document";
            readonly permissions: "An active Amplitude account and permission for the selected projects are required. Discovery advertises all:read and all:write. Available tools can read behavioral analytics, and write features depend on Amplitude roles and settings.";
        };
    };
    readonly settings: readonly [{
        readonly id: "region";
        readonly label: "Amplitude data region";
        readonly help: "Select the data residency of the organization that granted access.";
        readonly default: "us";
        readonly choices: readonly [{
            readonly value: "us";
            readonly label: "US";
            readonly hosts: {
                readonly api: "developer-api.amplitude.com";
                readonly mcp: "mcp.amplitude.com";
            };
            readonly surfaces: readonly ["api", "mcp"];
        }, {
            readonly value: "eu";
            readonly label: "EU";
            readonly hosts: {
                readonly api: "developer-api.eu.amplitude.com";
                readonly mcp: "mcp.eu.amplitude.com";
            };
            readonly surfaces: readonly ["api", "mcp"];
        }];
    }];
};
export default _default;
export declare const preset: {
    readonly name: "Amplitude";
    readonly mcp: {
        readonly url: "https://{region.mcp}/mcp";
        readonly auth: readonly ["oauth"];
    };
};
