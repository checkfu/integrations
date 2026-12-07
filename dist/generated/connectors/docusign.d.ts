declare const _default: {
    readonly name: "Docusign eSignature";
    readonly mcp: {
        readonly url: "https://{environment.mcp}/mcp";
        readonly accepts: readonly [{
            readonly credential: "oauth_app";
        }];
    };
    readonly credentials: {
        readonly oauth_app: {
            readonly type: "oauth";
            readonly label: "Sign in with your own Docusign integration key";
            readonly permissions: "Access to Docusign eSignature as the person who signs in, through the MCP tools and the API, within the scopes requested. Docusign says the integration key is the client ID and the secret key proves the app. The signature scope covers eSignature.";
            readonly authorization_url: "https://{environment.account}/oauth/auth";
            readonly token_url: "https://{environment.account}/oauth/token";
            readonly scopes: readonly ["signature"];
            readonly client_auth: "client_secret_basic";
            readonly client: {
                readonly setup: readonly ["In the Docusign developer account, open Apps and Keys and add an app. Its integration key is the client ID.", "Under Authentication, add a secret key and copy it when it is shown. Docusign shows its full value only once.", "Add this as a redirect URI on the app: {redirect_url}", "Copy the integration key and the secret key into the boxes below.", "For the MCP server, Docusign says a production account must request that the integration key be allowed before it can connect."];
            };
        };
    };
    readonly settings: readonly [{
        readonly id: "environment";
        readonly label: "Environment";
        readonly choices: readonly [{
            readonly value: "production";
            readonly label: "Production";
            readonly hosts: {
                readonly account: "account.docusign.com";
                readonly mcp: "mcp.docusign.com";
                readonly api: "www.docusign.net";
            };
        }, {
            readonly value: "demo";
            readonly label: "Demo";
            readonly hosts: {
                readonly account: "account-d.docusign.com";
                readonly mcp: "mcp-d.docusign.com";
                readonly api: "demo.docusign.net";
            };
        }];
    }];
};
export default _default;
export declare const preset: {
    readonly name: "Docusign eSignature";
    readonly mcp: {
        readonly url: "https://{environment.mcp}/mcp";
        readonly auth: readonly [];
    };
};
