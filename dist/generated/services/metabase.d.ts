declare const _default: {
    readonly format: 1;
    readonly id: "metabase";
    readonly name: "Metabase";
    readonly reference: {
        readonly domain: "metabase.com";
        readonly categories: readonly ["analytics"];
        readonly settings: readonly [{
            readonly id: "host";
            readonly label: "Metabase hostname";
            readonly placeholder: "company.metabaseapp.com";
            readonly help: "Enter the hostname from your Metabase Site URL, without the scheme, port, or path. Use your Metabase Cloud hostname, custom domain, or reachable self-hosted HTTPS hostname.";
            readonly host: {
                readonly owner_named: true;
            };
        }];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Metabase API key";
                readonly permissions: "Use a dedicated key in a group with View access to the saved card's collection. Metabase also assigns the key principal to All Users. Collection access can expose the saved query definition, including SQL.";
                readonly fields: readonly [{
                    readonly id: "key";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "In your Metabase instance, open Admin, Settings, Authentication, and manage API Keys. Create a key, assign its group, and copy the generated value.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://www.metabase.com/docs/latest/api";
                readonly base_url: "https://{host}/api";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "X-API-Key";
                        readonly value: "{key}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /user/current";
                    readonly account: "{id}";
                };
                readonly actions: readonly [{
                    readonly name: "get_saved_card";
                    readonly request: "GET /card/{card_id}";
                    readonly summary: "Read the definition and metadata of one saved question, model, or metric without running its query.";
                    readonly input: {
                        readonly card_id: {
                            readonly type: "integer";
                            readonly required: true;
                            readonly description: "Numeric ID of the saved question, model, or metric.";
                        };
                    };
                }];
            };
        };
        readonly sources: {
            readonly settings: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://www.metabase.com/docs/latest/cloud/custom-domain", "https://www.metabase.com/docs/latest/configuring-metabase/settings"];
            };
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://www.metabase.com/docs/latest/people-and-groups/api-keys"];
                readonly quote: "X-API-Key: YOUR_API_KEY";
            };
            readonly permissions: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://www.metabase.com/docs/latest/people-and-groups/api-keys", "https://www.metabase.com/docs/latest/permissions/collections", "https://raw.githubusercontent.com/metabase/metabase/master/src/metabase/api_keys/models/api_key.clj"];
                readonly quote: "The key will have the same permissions granted to that group.";
            };
            readonly session: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://www.metabase.com/articles/set-up-metabase-from-code-with-the-api"];
                readonly quote: "that you send in the X-Metabase-Session header";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://www.metabase.com/docs/latest/api", "https://raw.githubusercontent.com/metabase/metabase/master/test/metabase/api_keys/api_test.clj", "https://www.metabase.com/docs/latest/developers-guide/api-changelog", "https://raw.githubusercontent.com/metabase/metabase/master/src/metabase/queries_rest/api/card.clj", "https://github.com/metabase/metabase-cli"];
            };
            readonly openapi: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://www.metabase.com/docs/latest/api.json"];
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://www.metabase.com/docs/latest/ai/mcp"];
                readonly quote: "MCP clients authenticate with Metabase using OAuth 2.0.";
            };
            readonly mcp_registration: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://www.metabase.com/docs/latest/ai/mcp"];
                readonly quote: "Metabase supports dynamic client registration";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://www.metabase.com/docs/latest/configuring-metabase/webhooks", "https://www.metabase.com/docs/latest/questions/alerts", "https://raw.githubusercontent.com/metabase/metabase/master/test/metabase/channel/impl/http_test.clj"];
                readonly quote: "Bearer: Include a secret token.";
            };
            readonly event_registration: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://www.metabase.com/docs/latest/configuring-metabase/webhooks", "https://raw.githubusercontent.com/metabase/metabase/master/src/metabase/channel/rest/api/channel.clj"];
                readonly quote: "Only admins and people with settings access can set up webhooks and send alerts to them.";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.metabase_deployment_credential_check";
            readonly detail: "The check returns the instance-local API key principal ID. Acceptance on the owner deployment remains pending. Browser login uses a separate session returned by POST /api/session and sent in X-Metabase-Session.";
        }, {
            readonly surface: "api";
            readonly needs: "api.metabase_full_openapi_import";
            readonly detail: "The public OpenAPI 3.1 document defaults to localhost. The importer accepts the two selected read operations get_api_user_current and get_api_card_id with an explicit HTTPS instance base. An unfiltered import exceeds the per-operation schema limit.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.metabase_instance_discovery";
            readonly detail: "The first-party server is at /api/metabase-mcp on the owner's enabled deployment. Its embedded OAuth server uses dynamic client registration and the connecting user's scopes and permissions. Public discovery and consent on the configured deployment remain unverified.";
        }, {
            readonly surface: "events";
            readonly needs: "events.metabase_authenticated_alert_fixture";
            readonly detail: "An admin or a user with settings access can create an HTTP channel through POST /api/channel and select it on a saved question alert. Delivery supports a static bearer token, Basic authentication, or an API key in a header or query parameter. A complete authenticated alert delivery fixture and body signature remain unverified.";
        }];
    };
};
export default _default;
