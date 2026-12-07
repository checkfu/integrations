declare const _default: {
    readonly format: 1;
    readonly id: "apify";
    readonly name: "Apify";
    readonly reference: {
        readonly domain: "apify.com";
        readonly categories: readonly ["infrastructure"];
        readonly credentials: {
            readonly api_token: {
                readonly type: "secret";
                readonly label: "Apify personal API token";
                readonly permissions: "Use a scoped token for the account and Actors you need. The API check and action read the token's account and owned Actor metadata without starting a run.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API token";
                    readonly secret: true;
                    readonly help: "In Apify Console, open Settings > API & Integrations. Under Personal API tokens, create a token with the permissions you intend to grant and copy its value.";
                }];
            };
            readonly mcp_login: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to Apify MCP";
                readonly discover: "https://mcp.apify.com";
                readonly registration: "client_id_document";
                readonly permissions: "Sign in with an Apify account and approve access in the browser. The advertised OAuth scopes include full_api_access. Hosted tools can run Actors, and runs can incur platform usage or Actor charges depending on the Actor's pricing. Each Actor declares its own required permissions.";
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://api.apify.com/v2";
                readonly accepts: readonly [{
                    readonly credential: "api_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /users/me";
                    readonly account: "{data.id}";
                    readonly response_fields: readonly ["data.username"];
                };
                readonly actions: readonly [{
                    readonly name: "list_one_owned_actor";
                    readonly request: "GET /actors?my=1&limit=1";
                    readonly summary: "Read metadata for at most one Actor owned by the token's account.";
                }];
            };
            readonly mcp: {
                readonly url: "https://mcp.apify.com";
                readonly registration: "client_id_document";
                readonly accepts: readonly [{
                    readonly credential: "mcp_login";
                }, {
                    readonly credential: "api_token";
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
                readonly from: readonly ["https://docs.apify.com/api/v2", "https://docs.apify.com/integrations/api"];
                readonly quote: "Authorization: Bearer your_token";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.apify.com/api/v2/users-me-get", "https://docs.apify.com/api/v2/actors-get", "https://docs.apify.com/api/openapi.json"];
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.apify.com/mcp", "https://docs.apify.com/agents/resources", "https://mcp.apify.com/.well-known/oauth-protected-resource", "https://console-backend.apify.com/.well-known/oauth-authorization-server"];
                readonly quote: "This flow authorizes the server without putting your API token in the client configuration.";
            };
            readonly actor_costs: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.apify.com/actors/store", "https://docs.apify.com/actors/running/permissions"];
                readonly quote: "Always check the pricing before you run the Actor.";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.apify.com/integrations/webhooks/actions", "https://docs.apify.com/api/v2/webhooks-post", "https://docs.apify.com/api/v2/webhook-put", "https://docs.apify.com/api/v2/webhook-delete"];
                readonly quote: "For security reasons, include a secret token in the webhook URL";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.apify_bounded_spec_projection";
            readonly detail: "The full vendor OpenAPI includes writes and exceeds the host compiled tool limit. The selected list operation leaves ownership and pagination as user inputs. The named read fixes both filters.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.apify_authentication_and_actor_grants";
            readonly detail: "The root challenge does not name the resource metadata URL. The standard well-known path returns metadata for this resource, and the authorization server supports client ID metadata documents. The issuer also advertises dynamic registration. Browser consent, API token use, and an authenticated tool call are pending account verification.";
        }, {
            readonly surface: "events";
            readonly needs: "events.apify_callback_proof";
            readonly detail: "The Developer API documents POST /webhooks and PUT or DELETE /webhooks/{webhookId}. Apify recommends a secret token in the callback URL and permits a custom Authorization header template. The documentation supplies no authenticated delivery fixture or body signature. X-Apify-Webhook-Dispatch-Id identifies a dispatch but carries no delivery proof.";
        }];
    };
};
export default _default;
