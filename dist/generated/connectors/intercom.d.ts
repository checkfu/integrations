declare const _default: {
    readonly name: "Intercom";
    readonly mcp: {
        readonly url: "https://{region.mcp}/mcp";
        readonly accepts: readonly [{
            readonly credential: "sign_in";
        }, {
            readonly credential: "access_token";
            readonly send: {
                readonly header: "Authorization";
                readonly value: "Bearer {token}";
            };
        }];
    };
    readonly credentials: {
        readonly sign_in: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in with Intercom";
            readonly permissions: "What Intercom's consent page lists: view conversations and add internal notes to them, view contacts and companies, view, create and update articles, view Fin audiences, and use Fin Operator. You act as the teammate who signs in. This sign-in works on the MCP server only, not on the API.";
            readonly discover: "https://{region.mcp}/mcp";
        };
        readonly access_token: {
            readonly type: "secret";
            readonly label: "Access token";
            readonly permissions: "The permissions selected for the Intercom app the token belongs to, in the workspace where that app is installed. The token is issued to the teammate who installed the app or last regenerated the token, and it reaches only the conversations that teammate can access.";
            readonly fields: readonly [{
                readonly id: "token";
                readonly label: "Access token";
                readonly secret: true;
                readonly help: "In the Developer Hub (app.intercom.com/a/apps/_/developer-hub), open your app, then Configure, then Authentication, and copy the Access Token. Intercom says to treat it like a password and not to give it to a third party.";
            }];
        };
    };
    readonly settings: readonly [{
        readonly id: "region";
        readonly label: "Region";
        readonly choices: readonly [{
            readonly value: "us";
            readonly label: "US";
            readonly hosts: {
                readonly mcp: "mcp.intercom.com";
                readonly api: "api.intercom.io";
                readonly app: "app.intercom.com";
            };
        }, {
            readonly value: "eu";
            readonly label: "EU";
            readonly hosts: {
                readonly mcp: "mcp.eu.intercom.com";
                readonly api: "api.eu.intercom.io";
                readonly app: "app.eu.intercom.com";
            };
        }, {
            readonly value: "au";
            readonly label: "Australia";
            readonly surfaces: readonly ["api", "events"];
            readonly hosts: {
                readonly api: "api.au.intercom.io";
                readonly app: "app.au.intercom.com";
            };
        }];
        readonly default: "us";
    }];
};
export default _default;
export declare const preset: {
    readonly name: "Intercom";
    readonly mcp: {
        readonly url: "https://{region.mcp}/mcp";
        readonly auth: readonly ["bearer", "oauth"];
    };
};
