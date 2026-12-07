declare const _default: {
    readonly format: 1;
    readonly id: "buffer";
    readonly name: "Buffer";
    readonly reference: {
        readonly domain: "buffer.com";
        readonly categories: readonly ["marketing", "social"];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Buffer personal API key";
                readonly permissions: "Acts as the Buffer account across the organizations and channels that account can access. The key's selected API permissions limit operations.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Buffer API key";
                    readonly secret: true;
                    readonly help: "In a Buffer organization you own, use a verified account and create a personal key under Settings, then API. Select accountRead and postsRead for the documented read queries.";
                }];
            };
            readonly api_app: {
                readonly type: "oauth";
                readonly label: "Buffer API app sign-in";
                readonly permissions: "Requests account and post read scopes for the Buffer user who authorizes the registered confidential client.";
                readonly authorization_url: "https://auth.buffer.com/auth";
                readonly token_url: "https://auth.buffer.com/token";
                readonly client_auth: "client_secret_post";
                readonly scopes: readonly ["account:read", "posts:read"];
                readonly client: {
                    readonly setup: readonly ["As an organization owner, register a confidential app under Buffer Settings, then API.", "Register this callback URL: {redirect_url}", "Enter the issued client ID and client secret. Buffer requires PKCE with S256 for the authorization code flow."];
                };
            };
            readonly mcp_sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with Buffer";
                readonly permissions: "Uses the scopes approved by the Buffer user for the MCP server. The server advertises permissions that can allow creating or changing content.";
                readonly discover: "https://mcp.buffer.com/mcp";
                readonly registration: "dynamic";
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "graphql";
                readonly url: "https://api.buffer.com";
                readonly headers: {
                    readonly "Content-Type": "application/json";
                };
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }, {
                    readonly credential: "api_app";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
            };
            readonly mcp: {
                readonly url: "https://mcp.buffer.com/mcp";
                readonly registration: "dynamic";
                readonly accepts: readonly [{
                    readonly credential: "mcp_sign_in";
                }, {
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.buffer.com/guides/authentication.html", "https://buffer.com/api"];
                readonly quote: "It can access all organizations and channels in your account";
            };
            readonly oauth: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.buffer.com/guides/authentication.html#oauth", "https://auth.buffer.com/.well-known/openid-configuration"];
                readonly quote: "which is required for all Buffer OAuth clients";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.buffer.com/guides/getting-started.html", "https://developers.buffer.com/guides/data-model.html", "https://developers.buffer.com/guides/error-handling.html", "https://developers.buffer.com/examples/get-paginated-posts.html"];
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.buffer.com/guides/integrations/mcp.html", "https://developers.buffer.com/guides/integrations/other-ai-tools.html"];
                readonly quote: "Most AI tools connect to Buffer over OAuth, with no API key.";
            };
            readonly mcp_oauth: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://mcp.buffer.com/.well-known/oauth-protected-resource/mcp", "https://auth.buffer.com/.well-known/oauth-authorization-server"];
                readonly quote: "https://auth.buffer.com/reg";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.buffer.com/guides/efficient-api-usage.html"];
                readonly quote: "There are no webhooks, so keeping data in sync means polling.";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "settings";
            readonly needs: "settings.buffer_help_center_source_check";
            readonly detail: "The Buffer Help Center documents email verification and the accountRead and postsRead key permissions at https://support.buffer.com/en-us/articles/how-to-create-your-buffer-api-key-ShIgYVwM6j. The source checker received HTTP 429, so this page was reviewed through the public web index.";
        }, {
            readonly surface: "api";
            readonly needs: "api.buffer_graphql_posts";
            readonly detail: "Buffer reads use JSON GraphQL documents sent by POST. For a credential check, select account.id and require data.account.id without GraphQL errors. For a bounded read, select post IDs with first set to 5 and an explicit organization ID, channel ID, and sent status. The request interpreter needs fixed GraphQL documents and validated variables before it can offer these as a check or action.";
        }, {
            readonly surface: "api";
            readonly needs: "api.buffer_graphql_import";
            readonly detail: "The documented Buffer interface is GraphQL. An importable read-only operation set for this catalog remains unqualified.";
        }, {
            readonly surface: "sign-in";
            readonly needs: "oauth.buffer_registered_app_round_trip";
            readonly detail: "The Buffer API OAuth flow requires a registered app, S256 PKCE, and account consent. A registered-client exchange and credential check remain unverified.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.buffer_oauth_round_trip";
            readonly detail: "The public challenge names protected-resource metadata for /mcp, which points to the Buffer issuer and advertises dynamic registration with S256. The vendor documents get_account and get_channel with one channelId. A registered client, consent, and authenticated tool calls remain unverified.";
        }, {
            readonly surface: "events";
            readonly needs: "events.buffer_vendor_webhooks";
            readonly detail: "Buffer's current API guide directs integrators to poll for synchronization because the API has no webhooks.";
        }];
    };
};
export default _default;
