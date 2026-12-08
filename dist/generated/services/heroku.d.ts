declare const _default: {
    readonly format: 1;
    readonly id: "heroku";
    readonly name: "Heroku";
    readonly surfaces: {
        readonly webhook: {
            readonly setup: "import";
        };
    };
    readonly reference: {
        readonly domain: "heroku.com";
        readonly categories: readonly ["hosting", "infrastructure"];
        readonly credentials: {
            readonly api_token: {
                readonly type: "secret";
                readonly label: "Heroku API bearer token";
                readonly permissions: "Heroku's read-only OAuth identity scope is sufficient for the signed-in account read. Heroku recommends OAuth for third-party applications.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API bearer token";
                    readonly secret: true;
                }];
            };
            readonly signing_secret: {
                readonly type: "secret";
                readonly label: "Heroku app webhook signing secret";
                readonly permissions: "Used only to verify notifications from this webhook subscription.";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "Webhook signing secret";
                    readonly secret: true;
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://devcenter.heroku.com/articles/platform-api-reference#account-info";
                readonly base_url: "https://api.heroku.com";
                readonly headers: {
                    readonly Accept: "application/vnd.heroku+json; version=3";
                };
                readonly accepts: readonly [{
                    readonly credential: "api_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /account";
                    readonly account: "{id}";
                };
                readonly actions: readonly [{
                    readonly name: "get_account";
                    readonly request: "GET /account";
                    readonly summary: "Read the authenticated account's profile, including contact details and account settings.";
                }];
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "signing_secret";
                }];
                readonly requires: "Permission to manage the intended app's webhook subscriptions.";
                readonly setup: readonly ["Subscribe the app to the api:app entity using this HTTPS callback URL: {events_url}", "Set or save the signing secret when creating the subscription.", "Select app.update on the receiver. The api:app subscription also sends other app actions.", "Use the sync notification level if Heroku should retry failed deliveries."];
                readonly verify: {
                    readonly type: "hmac_sha256";
                    readonly encoding: "base64";
                    readonly header: "Heroku-Webhook-Hmac-SHA256";
                    readonly header_format: "{signature}";
                    readonly signed_content: "{body}";
                };
                readonly event_type: "{body.resource}.{body.action}";
                readonly event_id: "{body.id}";
                readonly occurred_at: {
                    readonly value: "{body.created_at}";
                    readonly unit: "iso";
                };
                readonly field_formats: {
                    readonly id: "uuid";
                };
                readonly types: readonly [{
                    readonly type: "app.update";
                    readonly summary: "An app's metadata was updated.";
                }];
                readonly examples: readonly [{
                    readonly name: "Synthetic app update signed with Heroku's published Ruby verification formula";
                    readonly source: "https://devcenter.heroku.com/articles/app-webhooks#securing-webhook-requests";
                    readonly secret: "test-heroku-webhook-secret";
                    readonly at: "2026-12-07T00:00:00Z";
                    readonly headers: {
                        readonly "Heroku-Webhook-Hmac-SHA256": "e3nlvxrPCGrzWobgkB9PjR2frVt3t0SQjfFKNIqeEI0=";
                    };
                    readonly body: "{\"action\":\"update\",\"resource\":\"app\",\"id\":\"d472a8bb-1a3c-4f78-aad1-995e6d0022ec\",\"created_at\":\"2026-12-07T00:00:00Z\",\"data\":{\"id\":\"096370c8-f3ad-4e20-a309-fb4f06ec0a89\"},\"webhook_metadata\":{\"event\":{\"id\":\"d472a8bb-1a3c-4f78-aad1-995e6d0022ec\",\"include\":\"api:app\"}}}";
                    readonly expected: {
                        readonly proof: "signature";
                        readonly event: "app.update";
                        readonly id: "d472a8bb-1a3c-4f78-aad1-995e6d0022ec";
                        readonly account: null;
                    };
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://devcenter.heroku.com/articles/platform-api-reference#account-info", "https://devcenter.heroku.com/articles/oauth"];
                readonly quote: "Accept: application/vnd.heroku+json; version=3";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://devcenter.heroku.com/articles/app-webhooks", "https://devcenter.heroku.com/articles/app-webhooks-schema"];
                readonly quote: "Heroku-Webhook-Hmac-SHA256";
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://devcenter.heroku.com/articles/heroku-remote-mcp-server", "https://mcp.heroku.com/.well-known/oauth-protected-resource", "https://mcp.heroku.com/.well-known/oauth-authorization-server"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.heroku_owner_read";
            readonly detail: "Confirm the account profile read with a test user's token.";
        }, {
            readonly surface: "events";
            readonly needs: "events.heroku_live_subscription";
            readonly detail: "Verify a genuine app update and managed creation and removal. The app webhook reference uses a distinct versioned Accept header.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.heroku_client_registration";
            readonly detail: "Public metadata advertises dynamic client registration. Confirm registration and consent through a general MCP client before enabling the catalog connection.";
        }];
    };
};
export default _default;
