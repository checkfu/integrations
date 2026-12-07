declare const _default: {
    readonly format: 1;
    readonly id: "gong";
    readonly name: "Gong";
    readonly reference: {
        readonly domain: "gong.io";
        readonly categories: readonly ["sales"];
        readonly surfaces: {
            readonly mcp: {
                readonly url: "https://mcp.gong.io/mcp";
                readonly registration: "dynamic";
                readonly accepts: readonly [{
                    readonly credential: "sign_in";
                }];
            };
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://{host}";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly basic: {
                            readonly username: "{access_key}";
                            readonly password: "{access_key_secret}";
                        };
                    };
                }];
                readonly check: {
                    readonly request: "GET /v2/users";
                };
                readonly actions: readonly [{
                    readonly name: "list_users";
                    readonly request: "GET /v2/users";
                    readonly summary: "List the company's Gong users, including inactive users, up to 100 per response.";
                    readonly input: {
                        readonly cursor: {
                            readonly type: "string";
                            readonly description: "The `records.cursor` value from the previous response. Provide it to get the next page of results.";
                        };
                        readonly includeAvatars: {
                            readonly type: "boolean";
                            readonly description: "Set to true to return avatars.";
                        };
                    };
                }];
            };
        };
        readonly settings: readonly [{
            readonly id: "host";
            readonly label: "Gong API host";
            readonly placeholder: "company-17.api.gong.io";
            readonly help: "The host of your company's API base address, shown in Gong at https://app.gong.io/company/api-authentication?currentTab=MY_API_TAB (a technical administrator can open it). If the base URL is https://company-17.api.gong.io, enter company-17.api.gong.io.";
            readonly host: {
                readonly suffixes: readonly ["api.gong.io"];
            };
        }];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Gong API access key";
                readonly permissions: "Full use of the Gong API for the company that issued the key, as the key's creator granted it; Gong says API keys are not limited by scope. Used for the API only, not the MCP server.";
                readonly two_secrets: {
                    readonly fields: readonly ["access_key", "access_key_secret"];
                    readonly reason: "Gong sends the Access Key and the Access Key Secret, joined by a colon and Base64-encoded, in an HTTP Basic Authorization header.";
                    readonly join: "basic_pair";
                };
                readonly fields: readonly [{
                    readonly id: "access_key";
                    readonly label: "Access Key";
                    readonly secret: true;
                    readonly help: "Created by a technical administrator at https://app.gong.io/company/api with \"Create\".";
                }, {
                    readonly id: "access_key_secret";
                    readonly label: "Access Key Secret";
                    readonly secret: true;
                    readonly help: "Shown with the Access Key when it is created; copy both then.";
                }];
            };
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with Gong";
                readonly permissions: "Lets the agent use the Gong MCP server as the person who signs in: find calls, read call transcripts and get AI-generated insights about accounts, deals and contacts. Gong says the server is read-only. With personal access it sees only what that person may view in Gong; with shared access it sees all the company's Gong data, through fewer tools.";
                readonly discover: "https://mcp.gong.io/mcp";
            };
        };
        readonly sources: {
            readonly mcp: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://help.gong.io/docs/create-an-integration-to-connect-to-the-mcp-server", "https://help.gong.io/docs/about-gong-mcp-server", "https://mcp.gong.io/.well-known/oauth-protected-resource/mcp"];
            };
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://help.gong.io/docs/about-gong-mcp-server"];
            };
            readonly api: {
                readonly read: "2026-11-30";
                readonly from: readonly ["https://help.gong.io/apidocs/introduction", "https://help.gong.io/apidocs/list-all-users", "https://help.gong.io/docs/receive-access-to-the-api", "https://help.gong.io/docs/create-an-app-for-gong"];
            };
            readonly events: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://help.gong.io/docs/introduction-to-automation-rules", "https://help.gong.io/docs/create-a-webhook-rule", "https://help.gong.io/docs/prepare-your-receiving-application-to-receive-a-webhook-jwt-header", "https://help.gong.io/docs/payload-sent-to-webhooks"];
            };
        };
    };
};
export default _default;
