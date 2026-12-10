declare const _default: {
    readonly format: 1;
    readonly id: "chargebee";
    readonly name: "Chargebee";
    readonly reference: {
        readonly domain: "chargebee.com";
        readonly categories: readonly ["payments"];
        readonly settings: readonly [{
            readonly id: "site_host";
            readonly label: "Chargebee site hostname";
            readonly placeholder: "your-site-test.chargebee.com";
            readonly help: "Enter your Chargebee Billing site's hostname, including its test suffix if applicable. Use the API key from that same site.";
            readonly host: {
                readonly suffixes: readonly ["chargebee.com"];
            };
            readonly pattern: "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\\.chargebee\\.com$";
        }];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Chargebee Billing read-only API key";
                readonly permissions: "A Read-only All key can read the site's Chargebee Billing data. Chargebee issues keys at site scope and supplies separate keys for test and live sites.";
                readonly fields: readonly [{
                    readonly id: "key";
                    readonly label: "Chargebee API key";
                    readonly secret: true;
                    readonly help: "In the selected Chargebee site, go to Settings, Configure Chargebee, API Keys and Webhooks, then API Keys. Create a Read-only All key for the configuration check and the catalog action.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://{settings.site_host}/api/v2";
                readonly body: "form";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly basic: {
                            readonly username: "{key}";
                            readonly password: "";
                        };
                    };
                }];
                readonly check: {
                    readonly request: "GET /configurations";
                    readonly expect: {
                        readonly "configurations.0.object": "configuration";
                    };
                    readonly account: "{configurations.0.domain}";
                    readonly response_fields: readonly ["configurations.0.domain"];
                };
                readonly actions: readonly [{
                    readonly name: "list_product_catalog_items";
                    readonly request: "GET /items?limit=2";
                    readonly summary: "List up to two of the most recently created items on a Chargebee Product Catalog 2.0 site.";
                }];
            };
            readonly poll: readonly [{
                readonly id: "new_subscriptions";
                readonly summary: "Read new subscription-created events for the selected Chargebee site. Event bodies can contain customer and billing details.";
                readonly credential: "api_key";
                readonly request: "GET /events";
                readonly query: {
                    readonly "event_type[is]": "subscription_created";
                    readonly "sort_by[asc]": "occurred_at";
                    readonly limit: 10;
                };
                readonly page_size_parameter: "limit";
                readonly items: "list";
                readonly item_id: "event.id";
                readonly occurred_at: {
                    readonly unit: "s";
                    readonly value: "event.occurred_at";
                };
                readonly cursor: {
                    readonly kind: "watermark";
                    readonly parameter: "occurred_at[after]";
                    readonly page_parameter: "offset";
                    readonly precision_ms: 1000;
                    readonly unit: "s";
                    readonly settle_seconds: 300;
                    readonly next: {
                        readonly token_field: "next_offset";
                    };
                };
                readonly examples: readonly [{
                    readonly source: "https://apidocs.chargebee.com/docs/api/events/list-events.md";
                    readonly inputs: {};
                    readonly settings: {
                        readonly site_host: "sample-test.chargebee.com";
                    };
                    readonly host: "sample-test.chargebee.com";
                    readonly request: {
                        readonly url: "https://sample-test.chargebee.com/api/v2/events?event_type%5Bis%5D=subscription_created&sort_by%5Basc%5D=occurred_at&limit=10&occurred_at%5Bafter%5D=1702645901";
                    };
                    readonly start: "2023-12-15T13:11:42Z";
                    readonly body: {
                        readonly list: readonly [{
                            readonly event: {
                                readonly id: "ev_16BPgETyVrQbiGhA";
                                readonly occurred_at: 1702645601;
                                readonly event_type: "subscription_created";
                            };
                        }];
                    };
                }];
            }];
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://apidocs.chargebee.com/docs/api/getting-started.md"];
                readonly quote: "Use your API key as the username. Leave the password empty.";
            };
            readonly permissions: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://www.chargebee.com/docs/billing/2.0/site-configuration/api_keys.md"];
                readonly quote: "This type of key allows you to perform any read-only API call in Chargebee.";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://apidocs.chargebee.com/docs/api/configurations/list-site-configurations.md", "https://apidocs.chargebee.com/docs/api/configurations/configuration-object.md", "https://apidocs.chargebee.com/docs/api/items/list-items.md", "https://apidocs.chargebee.com/docs/api/v2/pcv-1/upgrade.md"];
            };
            readonly openapi: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://raw.githubusercontent.com/chargebee/openapi/main/README.md"];
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://apidocs.chargebee.com/docs/api/events.md", "https://www.chargebee.com/docs/billing/2.0/site-configuration/webhook_settings"];
                readonly quote: "The webhook call is an HTTP POST with the content type application/json";
            };
            readonly event_auth: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://www.chargebee.com/docs/billing/2.0/site-configuration/events_and_webhooks"];
                readonly quote: "HMAC (Hash-based Message Authentication Code) signing for webhook authentication is not supported at this time.";
            };
            readonly event_lifecycle: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://apidocs.chargebee.com/docs/api/webhook_endpoints/create-a-webhook-endpoint.md", "https://apidocs.chargebee.com/docs/api/webhook_endpoints/update-a-webhook-endpoint.md"];
            };
            readonly poll: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://apidocs.chargebee.com/docs/api/events/list-events.md", "https://apidocs.chargebee.com/docs/api/list-ops.md", "https://apidocs.chargebee.com/docs/api/read-consistency.md"];
                readonly quote: "set `offset` to the value of `next_offset`";
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://www.chargebee.com/docs/billing/2.0/ai-in-chargebee/chargebee-mcp.md", "https://www.chargebee.com/docs/billing/2.0/ai-in-chargebee/knowledge-base-agent.md", "https://www.chargebee.com/docs/billing/2.0/ai-in-chargebee/data-lookup-agent.md"];
                readonly quote: "Authorization: Bearer YOUR-API-KEY";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "poll";
            readonly needs: "poll.chargebee_site_receipt";
            readonly detail: "The subscription-created list is eventually consistent. The recipe holds back the latest five minutes, based on Chargebee's suggested synchronization overlap. A site-scoped key and a live multi-page receipt remain unverified. An event that becomes visible after its timestamp has been passed can be missed.";
        }, {
            readonly surface: "api";
            readonly needs: "api.product_catalog_v1_read";
            readonly detail: "The configuration response includes the product catalog version, while the check confirms the site domain. The named item read requires Product Catalog 2.0. Product Catalog 1.0 has separate plans and addons resources.";
        }, {
            readonly surface: "api";
            readonly needs: "api.scoped_openapi_import";
            readonly detail: "Chargebee publishes separate API v2 OpenAPI documents for Product Catalog 1.0 and 2.0. The Product Catalog 2.0 document uses variable server addresses and includes billing writes. A scoped host import remains unqualified.";
        }, {
            readonly surface: "events";
            readonly needs: "events.basic_auth_delivery_fixture";
            readonly detail: "Chargebee sends a JSON POST and supports receiver HTTP Basic authentication with a configured username and password. Basic authentication does not sign the body. A vendor delivery fixture with the Authorization header and a compatible verifier are needed to qualify a trigger.";
        }, {
            readonly surface: "events";
            readonly needs: "events.form_registration";
            readonly detail: "The API creates a webhook with a form POST to /api/v2/webhook_endpoints. It can disable that endpoint with a form POST to /api/v2/webhook_endpoints/{id} and disabled=true. An empty event selection enables all events. The catalog registration path needs form encoding and an explicit event selection rule before this can be enabled.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.provisioned_site_endpoint";
            readonly detail: "Chargebee gives an enabled site an MCP hostname under mcp.chargebee.com, mcp.eu.chargebee.com, or mcp.au.chargebee.com. The /knowledge_base_agent endpoint serves public information without credentials. The /data_lookup_agent endpoint uses an MCP bearer key or user OAuth, with OAuth unavailable on Multi-Business Entity sites. A provisioned endpoint is needed to test initialization and OAuth discovery.";
        }];
    };
};
export default _default;
