declare const _default: {
    readonly format: 1;
    readonly id: "klaviyo";
    readonly name: "Klaviyo";
    readonly reference: {
        readonly domain: "klaviyo.com";
        readonly categories: readonly ["marketing"];
        readonly surfaces: {
            readonly mcp: {
                readonly url: "https://mcp.klaviyo.com/mcp";
                readonly registration: "client_id_document";
                readonly accepts: readonly [{
                    readonly credential: "sign_in";
                }];
            };
            readonly api: {
                readonly type: "openapi";
                readonly description: "https://raw.githubusercontent.com/klaviyo/openapi/main/openapi/stable.json";
                readonly document_operations: readonly ["get_tags"];
                readonly base_url: "https://a.klaviyo.com";
                readonly headers: {
                    readonly revision: "2026-10-15";
                    readonly Accept: "application/vnd.api+json";
                };
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Klaviyo-API-Key {token}";
                    };
                }, {
                    readonly credential: "app";
                }];
                readonly check: {
                    readonly request: "GET /api/accounts";
                    readonly account: "{data.0.attributes.contact_information.organization_name}";
                    readonly examples: readonly [{
                        readonly credential: "api_key";
                        readonly credential_values: {
                            readonly token: "pk_fixture_key";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://a.klaviyo.com/api/accounts";
                            readonly headers: {
                                readonly accept: "application/vnd.api+json";
                                readonly revision: "2026-10-15";
                            };
                        };
                        readonly auth_headers: {
                            readonly authorization: "Klaviyo-API-Key pk_fixture_key";
                        };
                        readonly response: {
                            readonly body: {
                                readonly data: readonly [{
                                    readonly type: "account";
                                    readonly id: "example";
                                    readonly attributes: {
                                        readonly contact_information: {
                                            readonly organization_name: "Klaviyo Demo";
                                        };
                                    };
                                }];
                            };
                            readonly account: "Klaviyo Demo";
                        };
                        readonly refused_responses: readonly [{
                            readonly data: readonly [];
                        }];
                    }];
                };
            };
            readonly poll: readonly [{
                readonly id: "new_event_metadata";
                readonly summary: "Read new Klaviyo event identifiers and timestamps across the key's account. The request omits event properties and expanded profiles.";
                readonly credential: "api_key";
                readonly request: "GET /api/events";
                readonly query: {
                    readonly sort: "datetime";
                    readonly "fields[event]": "datetime";
                    readonly "page[size]": 25;
                };
                readonly page_size_parameter: "page[size]";
                readonly items: "data";
                readonly item_id: "id";
                readonly occurred_at: {
                    readonly unit: "iso";
                    readonly value: "attributes.datetime";
                };
                readonly cursor: {
                    readonly kind: "watermark";
                    readonly parameter: "filter";
                    readonly value_template: "greater-or-equal(datetime,{watermark})";
                    readonly page_parameter: "page[cursor]";
                    readonly precision_ms: 1;
                    readonly next: {
                        readonly link_field: "links.next";
                    };
                };
                readonly examples: readonly [{
                    readonly source: "https://developers.klaviyo.com/en/reference/get_events";
                    readonly inputs: {};
                    readonly host: "a.klaviyo.com";
                    readonly request: {
                        readonly url: "https://a.klaviyo.com/api/events?sort=datetime&fields%5Bevent%5D=datetime&page%5Bsize%5D=25&filter=greater-or-equal%28datetime%2C2022-11-08T01%3A23%3A45.999Z%29";
                        readonly headers: {
                            readonly accept: "application/vnd.api+json";
                            readonly revision: "2026-10-15";
                        };
                    };
                    readonly start: "2022-11-08T01:23:46Z";
                    readonly body: {
                        readonly data: readonly [{
                            readonly type: "event";
                            readonly id: "string";
                            readonly attributes: {
                                readonly datetime: "2022-11-08T01:23:45+00:00";
                            };
                        }];
                        readonly links: {
                            readonly next: null;
                        };
                    };
                }];
            }];
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "signing_secret";
                }];
                readonly requires: "A private API key or OAuth app with the webhooks:write scope to create the webhook through the API.";
                readonly setup: readonly ["In Klaviyo, create a webhook (in the Webhooks section of your account, or with the Create Webhook API).", "Endpoint URL: {events_url}", "Choose the topics to send and enter a secret key.", "Enter the same secret key in the box below."];
                readonly verify: {
                    readonly type: "hmac_sha256";
                    readonly encoding: "hex";
                    readonly header: "Klaviyo-Signature";
                    readonly header_format: "{signature}";
                    readonly signed_content: "{body}{header.Klaviyo-Timestamp}";
                };
                readonly batch: "body.data";
                readonly event_type: "{event.topic}";
                readonly event_id: "{event.external_id}";
            };
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with Klaviyo";
                readonly permissions: "What the signed-in person can see and do in Klaviyo. This sign-in works on the MCP server only, not on the API.";
                readonly discover: "https://mcp.klaviyo.com/mcp";
                readonly registration: "dynamic";
            };
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Private API key";
                readonly permissions: "Whatever scopes were given to the private key when it was created in Klaviyo (for example read or write on profiles, lists or campaigns). The catalog poll requires events:read.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Private API key";
                    readonly secret: true;
                    readonly placeholder: "pk_...";
                    readonly help: "Create a private API key in your Klaviyo account settings and give it the scopes the agent needs, including accounts:read for the credential check and events:read for polling.";
                }];
            };
            readonly app: {
                readonly type: "oauth";
                readonly label: "Sign in with your Klaviyo app";
                readonly permissions: "The scopes the app asks for, as approved by the person signing in. Only an owner, admin or manager can create the app.";
                readonly authorization_url: "https://www.klaviyo.com/oauth/authorize";
                readonly token_url: "https://a.klaviyo.com/oauth/token";
                readonly scopes: readonly ["accounts:read", "webhooks:write", "events:read"];
                readonly client_auth: "client_secret_basic";
                readonly client: {
                    readonly setup: readonly ["In Klaviyo, create a public OAuth app (an owner, admin or manager can do this).", "Add this redirect URL to the app's allowlist: {redirect_url}", "Add the scopes the agent needs to the app.", "Copy the app's client ID and client secret into the boxes below."];
                };
            };
            readonly signing_secret: {
                readonly type: "secret";
                readonly label: "Webhook secret key";
                readonly permissions: "Proves an event came from Klaviyo. Grants no access to Klaviyo.";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "Secret key";
                    readonly secret: true;
                    readonly help: "The secret key you enter when you create the webhook in Klaviyo.";
                }];
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://www.klaviyo.com/", "https://www.klaviyo.com/about", "https://www.klaviyo.com/newsroom", "https://www.klaviyo.com/pricing", "https://www.klaviyo.com/legal/intellectual-property-notices", "https://developers.klaviyo.com/en", "https://status.klaviyo.com/"];
            };
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developers.klaviyo.com/en/docs/set_up_oauth", "https://developers.klaviyo.com/en/docs/authenticate_"];
            };
            readonly mcp: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developers.klaviyo.com/en/docs/connect_to_the_klaviyo_mcp_server"];
            };
            readonly api: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://raw.githubusercontent.com/klaviyo/openapi/main/openapi/stable.json"];
            };
            readonly api_check: {
                readonly read: "2026-12-10";
                readonly from: readonly ["https://developers.klaviyo.com/en/reference/get_accounts", "https://raw.githubusercontent.com/klaviyo/openapi/2026-10-15/openapi/stable/apis/get_accounts.json"];
            };
            readonly events: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developers.klaviyo.com/en/docs/working_with_system_webhooks", "https://developers.klaviyo.com/en/reference/create_webhook.md"];
            };
            readonly poll: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.klaviyo.com/en/reference/get_events", "https://developers.klaviyo.com/en/reference/events", "https://developers.klaviyo.com/en/docs/guide_to_integrating_an_analytics_and_reporting_platform"];
                readonly quote: "Get all events in an account";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "poll";
            readonly needs: "poll.klaviyo_owner_event_page_receipt";
            readonly detail: "The event route returned 401 without a private key. The poll uses event time and suppresses replay from before activation. Historical events imported with timestamps before the watermark are outside the trigger. An authenticated events:read and multi-page receipt remains unverified.";
        }];
    };
};
export default _default;
