declare const _default: {
    readonly name: "PandaDoc";
    readonly mcp: {
        readonly url: "https://{region.mcp}/v1/mcp";
        readonly registration: "dynamic";
        readonly accepts: readonly [{
            readonly credential: "mcp_oauth";
        }];
    };
    readonly credentials: {
        readonly mcp_oauth: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in to PandaDoc MCP";
            readonly discover: "https://{region.mcp}/v1/mcp";
            readonly registration: "dynamic";
            readonly permissions: "Each connection authorizes one PandaDoc workspace under the signed-in user's role. The server advertises read, write, documents:read, documents:edit, and documents:send scopes. Authorized tools can read, create, edit and send documents. Creating production documents uses usage credits.";
            readonly client: {
                readonly setup: readonly ["Choose the PandaDoc account's region and consent to the intended workspace in the browser."];
            };
        };
    };
    readonly settings: readonly [{
        readonly id: "region";
        readonly label: "PandaDoc region";
        readonly help: "Select the region where your PandaDoc account is hosted. Choose Europe if you sign in at app.pandadoc.eu.";
        readonly choices: readonly [{
            readonly value: "global";
            readonly label: "Global";
            readonly hosts: {
                readonly api: "api.pandadoc.com";
                readonly mcp: "mcp.pandadoc.com";
            };
            readonly surfaces: readonly ["api", "mcp"];
        }, {
            readonly value: "eu";
            readonly label: "Europe";
            readonly hosts: {
                readonly api: "api.pandadoc.eu";
                readonly mcp: "mcp.pandadoc.eu";
            };
            readonly surfaces: readonly ["api", "mcp"];
        }];
    }];
};
export default _default;
export declare const preset: {
    readonly name: "PandaDoc";
    readonly mcp: {
        readonly url: "https://{region.mcp}/v1/mcp";
        readonly auth: readonly ["oauth"];
    };
};
