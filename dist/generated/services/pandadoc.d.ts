declare const _default: {
    readonly format: 1;
    readonly id: "pandadoc";
    readonly name: "PandaDoc";
    readonly reference: {
        readonly domain: "pandadoc.com";
        readonly categories: readonly ["documents", "e-signature"];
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
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "PandaDoc API key";
                readonly permissions: "Use an authorized key for the legacy API key flow. Keys inherit the issuing user's role and license and are deactivated if the user is removed from the workspace. The current-member read returns that user's profile. PandaDoc recommends REST OAuth for new integrations.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "The account owner or an admin can enable the Dev Center in Settings under API and Integrations. Manage Sandbox and Production keys under Dev Center Configuration.";
                }];
            };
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
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://{region.api}/public/v1";
                readonly url: "https://developers.pandadoc.com/reference/details-current-member";
                readonly headers: {
                    readonly Accept: "application/json";
                };
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "API-Key {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /members/current";
                    readonly account: "{user_id}";
                    readonly response_fields: readonly ["user_id", "membership_id"];
                };
                readonly actions: readonly [{
                    readonly name: "get_current_member";
                    readonly request: "GET /members/current";
                    readonly response_media_type: "application/json";
                    readonly summary: "Read one profile for the API key owner, including member and user IDs, name, email, active workspace, role, license, account status, email verification, and timestamps.";
                }];
            };
            readonly mcp: {
                readonly url: "https://{region.mcp}/v1/mcp";
                readonly registration: "dynamic";
                readonly accepts: readonly [{
                    readonly credential: "mcp_oauth";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developers.pandadoc.com/reference/api-key-authentication-process", "https://developers.pandadoc.com/reference/production-api-key", "https://support.pandadoc.com/en/articles/9714958-pandadoc-api"];
                readonly quote: "Authorization: API-Key {{api_key}}";
            };
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developers.pandadoc.com/reference/details-current-member", "https://developers.pandadoc.com/reference/version", "https://developers.pandadoc.com/reference/list-members", "https://raw.githubusercontent.com/PandaDoc/pandadoc-openapi-specification/main/openapi.json"];
                readonly quote: "Returns the member details of the current user (the owner of the API key).";
            };
            readonly rest_oauth: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developers.pandadoc.com/reference/auth-overview", "https://developers.pandadoc.com/reference/authentication-process", "https://support.pandadoc.com/en/articles/17236207-compare-api-feature-access-by-plan"];
                readonly quote: "OAuth 2.0 is the recommended authentication method for all new integrations";
            };
            readonly events: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developers.pandadoc.com/docs/webhook-verification", "https://developers.pandadoc.com/docs/webhook-events", "https://developers.pandadoc.com/reference/create-webhook-subscription", "https://developers.pandadoc.com/reference/delete-webhook-subscription"];
                readonly quote: "Signature sent as URL query parameter";
            };
            readonly mcp: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developers.pandadoc.com/docs/getting-started-with-mcp", "https://developers.pandadoc.com/docs/how-to-use-the-pandadoc-mcp-server", "https://mcp.pandadoc.com/.well-known/oauth-protected-resource/v1/mcp", "https://mcp.pandadoc.eu/.well-known/oauth-protected-resource/v1/mcp", "https://mcp.pandadoc.com/.well-known/oauth-authorization-server", "https://mcp.pandadoc.eu/.well-known/oauth-authorization-server"];
                readonly quote: "Compatible clients register themselves with the server automatically when you connect.";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.pandadoc_owner_key";
            readonly detail: "Anonymous requests to both regions returned HTTP 401 with type authentication_error and detail Authentication credentials were not provided. The documented 200 sample includes user_id and membership_id. The check reports the user ID. The returned workspace is the user's active workspace and is not evidence of the credential's workspace. An authorized receipt remains pending. The full vendor OpenAPI includes document reads and mutations. This definition projects only the fixed current-member read.";
        }, {
            readonly surface: "sign-in";
            readonly needs: "signin.pandadoc_rest_eligibility";
            readonly detail: "Developer documentation lists Sandbox and Production keys on all plans. The Help Center's same API article lists Free, Starter, Business, and Enterprise availability and describes Sandbox keys for Business and Enterprise. Confirm entitlement in Dev Center for the intended account. PandaDoc describes the key flow as legacy and recommends OAuth for new integrations. REST OAuth application availability varies by plan and registration and consent remain unverified.";
        }, {
            readonly surface: "events";
            readonly needs: "events.pandadoc_query_signature";
            readonly detail: "PandaDoc sends a hex HMAC-SHA256 of the raw UTF-8 request body in the signature query parameter. The payload is an array of events and verification uses the subscription shared key. The current HMAC verifier reads signatures from headers. Workspace-scoped create and delete operations are documented. A query-signature verifier and authorized registration and delivery are pending.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.pandadoc_owner_consent";
            readonly detail: "Anonymous initialization returned HTTP 401 in each region. Matching public resource and issuer metadata advertised dynamic registration, S256 and token endpoint authentication method none. Registration, real workspace consent, and access with a read-only grant remain unverified. The separate documentation MCP searches public API documentation.";
        }];
    };
};
export default _default;
