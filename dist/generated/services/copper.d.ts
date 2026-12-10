declare const _default: {
    readonly format: 1;
    readonly id: "copper";
    readonly name: "Copper";
    readonly reference: {
        readonly domain: "copper.com";
        readonly categories: readonly ["crm"];
        readonly settings: readonly [{
            readonly id: "user_email";
            readonly label: "Copper API key owner's email";
            readonly placeholder: "owner@example.com";
            readonly pattern: "^[^@\\s]+@[^@\\s]+$";
            readonly help: "Use the email address of the Copper administrator who generated the API key.";
        }];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Copper Developer API key";
                readonly permissions: "Copper administrators generate API keys. These keys can read and change Copper data. The check reads the associated account and the named action reads the key owner's user record.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "In Copper, open Settings > Integrations > API Keys and select Generate API Key. Use the email of the administrator who owns that key.";
                }];
            };
            readonly webhook_token: {
                readonly type: "secret";
                readonly label: "Copper webhook receiver token";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Receiver token";
                    readonly secret: true;
                    readonly help: "Set a dedicated random value for the top-level secret field in Copper webhook notifications.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://api.copper.com/developer_api/v1";
                readonly headers: {
                    readonly "Content-Type": "application/json";
                    readonly "X-PW-Application": "developer_api";
                    readonly "X-PW-UserEmail": "{user_email}";
                };
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "X-PW-AccessToken";
                        readonly value: "{token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /account";
                    readonly account: "{id}";
                    readonly response_fields: readonly ["name", "primary_timezone"];
                };
                readonly actions: readonly [{
                    readonly name: "get_current_api_user";
                    readonly request: "GET /users/me";
                    readonly summary: "Read the Copper user who owns the selected API key.";
                }];
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "webhook_token";
                }];
                readonly requires: "A Copper Developer API credential and an HTTPS receiver URL.";
                readonly setup: readonly ["Create a webhook subscription in Copper's Developer API with one entity type and one event.", "Set target to the HTTPS receiver URL and put the dedicated receiver token in secret.secret as the only entry in the secret object."];
                readonly verify: {
                    readonly type: "token";
                    readonly body_field: "secret";
                };
                readonly event_type: "{body.type}.{body.event}";
                readonly types: readonly [{
                    readonly type: "lead.update";
                    readonly summary: "A lead was updated.";
                }];
                readonly subscribe: {
                    readonly credential: "api_key";
                    readonly api_headers: readonly ["Content-Type", "X-PW-Application", "X-PW-UserEmail"];
                    readonly request: "POST /webhooks";
                    readonly body: {
                        readonly target: "{events_url}";
                        readonly type: "lead";
                        readonly event: "update";
                        readonly secret: {
                            readonly secret: "{secret}";
                        };
                        readonly custom_field_computed_values: false;
                    };
                    readonly secret: {
                        readonly generate: true;
                    };
                    readonly expect: {
                        readonly type: "lead";
                        readonly event: "update";
                    };
                    readonly id: "{id}";
                    readonly unsubscribe: "DELETE /webhooks/{subscription_id}";
                    readonly response_callback_url: "target";
                    readonly response_example: {
                        readonly source: "https://developer.copper.com/webhooks/create-new-subscription.html";
                        readonly request_url: "https://checks.example.com/received";
                        readonly request_events: readonly ["lead.update"];
                        readonly request: {
                            readonly method: "POST";
                            readonly url: "https://api.copper.com/developer_api/v1/webhooks";
                            readonly settings: {
                                readonly user_email: "owner@example.com";
                            };
                            readonly secret: "receiver-fixture-token";
                            readonly headers: {
                                readonly "Content-Type": "application/json";
                                readonly "X-PW-Application": "developer_api";
                                readonly "X-PW-UserEmail": "owner@example.com";
                            };
                            readonly body: {
                                readonly target: "https://checks.example.com/received";
                                readonly type: "lead";
                                readonly event: "update";
                                readonly secret: {
                                    readonly secret: "receiver-fixture-token";
                                };
                                readonly custom_field_computed_values: false;
                            };
                        };
                        readonly cleanup_request: {
                            readonly method: "DELETE";
                            readonly url: "https://api.copper.com/developer_api/v1/webhooks/17065";
                            readonly headers: {
                                readonly "Content-Type": "application/json";
                                readonly "X-PW-Application": "developer_api";
                                readonly "X-PW-UserEmail": "owner@example.com";
                            };
                        };
                        readonly body: {
                            readonly id: 17065;
                            readonly target: "https://checks.example.com/received";
                            readonly type: "lead";
                            readonly event: "update";
                            readonly secret: {
                                readonly secret: "hook_source";
                                readonly key: "copper_notifications";
                            };
                            readonly headers: {
                                readonly Authentication: "Bearer token";
                            };
                            readonly custom_field_computed_values: false;
                            readonly created_at: 1489173015;
                        };
                    };
                };
            };
        };
        readonly sources: {
            readonly api_auth: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developer.copper.com/introduction/authentication.html", "https://developer.copper.com/introduction/requests.html"];
                readonly quote: "You have to include the token in the header of every request, along with the email address of the user who generated the token.";
            };
            readonly key_setup: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://support.copper.com/en/articles/8823347-generating-an-api-key"];
                readonly quote: "Only Admin users are able to generate API Keys.";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developer.copper.com/account-and-users/fetch-account-details.html", "https://developer.copper.com/account-and-users/fetch-api-user.html", "https://developer.copper.com/account-and-users/fetch-user-by-id.html"];
            };
            readonly oauth: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developer.copper.com/introduction/oauth/index.html", "https://developer.copper.com/introduction/oauth/quickstart.html"];
            };
            readonly openapi: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developer.copper.com/v1/openapi.json", "https://support.copper.com/en/articles/13004601-how-to-create-a-custom-copper-gpt"];
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://www.copper.com/mcp", "https://support.copper.com/en/articles/18549126-copper-mcp-use-cases-and-faqs"];
                readonly quote: "Copper MCP is in private beta. You must be invited to be able to access it.";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developer.copper.com/webhooks/overview.html", "https://developer.copper.com/webhooks/create-new-subscription.html", "https://developer.copper.com/webhooks/update-a-subscription.html", "https://developer.copper.com/webhooks/delete-subscription-unsubscribe.html", "https://developer.copper.com/webhooks/notification-example.html"];
                readonly quote: "Custom key/value pairs that are sent with every notification.";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.copper_partner_oauth";
            readonly detail: "Copper documents a separately registered partner client, an authorization code sent to a POST callback, and the developer/v1/all scope. This scope allows modifying account data. Partner registration and the OAuth exchange remain unverified.";
        }, {
            readonly surface: "api";
            readonly needs: "api.copper_bounded_spec_projection";
            readonly detail: "Copper's OpenAPI file for GPT Actions imports write operations and uses a variable user ID path. The named read fixes the route to /users/me and the request headers to the configured key owner.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.copper_beta_access";
            readonly detail: "Copper documents a read-only Claude connector in an invite-only beta. The connection guide requires authentication and the public documentation gives no general client endpoint or OAuth discovery metadata.";
        }, {
            readonly surface: "events";
            readonly needs: "events.copper_shared_token_fixture";
            readonly detail: "Copper's delivery example carries a configured shared token as a top-level JSON field. This can authenticate the sender while leaving event metadata as claims. Native catalog evidence currently requires a delivery signature and cannot record this shared-token fixture.";
        }, {
            readonly surface: "events";
            readonly needs: "events.copper_subscription_pairs";
            readonly detail: "The catalog prepares creation and removal for the documented lead.update subscription. Copper accepts one entity and one event per subscription. Other pairs and updates remain outside the catalog setup.";
        }];
    };
};
export default _default;
