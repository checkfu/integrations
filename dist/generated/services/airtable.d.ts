declare const _default: {
    readonly format: 1;
    readonly id: "airtable";
    readonly name: "Airtable";
    readonly surfaces: {
        readonly webhook: {
            readonly setup: "import";
        };
    };
    readonly reference: {
        readonly domain: "airtable.com";
        readonly categories: readonly ["databases"];
        readonly surfaces: {
            readonly mcp: {
                readonly url: "https://mcp.airtable.com/mcp";
                readonly registration: "client_id_document";
                readonly accepts: readonly [{
                    readonly credential: "sign_in";
                }];
            };
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://api.airtable.com";
                readonly accepts: readonly [{
                    readonly credential: "token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }, {
                    readonly credential: "app";
                }];
                readonly check: {
                    readonly request: "GET /v0/meta/whoami";
                    readonly account: "{id}";
                };
                readonly actions: readonly [{
                    readonly name: "get_user_info";
                    readonly request: "GET /v0/meta/whoami";
                    readonly summary: "Get the id of the token's owner, and its scopes when signed in with OAuth.";
                }, {
                    readonly name: "list_bases";
                    readonly request: "GET /v0/meta/bases";
                    readonly summary: "List the bases the token can reach, with their names and permission levels.";
                }, {
                    readonly name: "list_webhook_payloads";
                    readonly request: "GET /v0/bases/{baseId}/webhooks/{webhookId}/payloads";
                    readonly summary: "List the changes recorded by a webhook, from a cursor. Also extends the webhook by 7 days.";
                }];
            };
            readonly poll: readonly [{
                readonly id: "webhook_payloads";
                readonly summary: "Read the ordered payloads for an existing Airtable webhook. Reading extends an active webhook.";
                readonly credential: "token";
                readonly request: "GET /v0/bases/{baseId}/webhooks/{webhookId}/payloads";
                readonly inputs: readonly [{
                    readonly id: "baseId";
                    readonly label: "Base ID";
                    readonly pattern: "^app[A-Za-z0-9]{14}$";
                }, {
                    readonly id: "webhookId";
                    readonly label: "Webhook ID";
                    readonly pattern: "^ach[A-Za-z0-9]{14}$";
                }];
                readonly query: {
                    readonly limit: 10;
                };
                readonly page_size_parameter: "limit";
                readonly items: "payloads";
                readonly item_id: "baseTransactionNumber";
                readonly occurred_at: {
                    readonly unit: "iso";
                    readonly value: "timestamp";
                };
                readonly cursor: {
                    readonly kind: "sequence";
                    readonly parameter: "cursor";
                    readonly initial: 1;
                    readonly next_field: "cursor";
                    readonly more_field: "mightHaveMore";
                };
                readonly examples: readonly [{
                    readonly source: "https://airtable.com/developers/web/api/list-webhook-payloads";
                    readonly host: "api.airtable.com";
                    readonly request: {
                        readonly url: "https://api.airtable.com/v0/bases/app00000000000000/webhooks/ach00000000000000/payloads?limit=10&cursor=1";
                    };
                    readonly start: "2022-02-02T00:00:00Z";
                    readonly inputs: {
                        readonly baseId: "app00000000000000";
                        readonly webhookId: "ach00000000000000";
                    };
                    readonly body: {
                        readonly cursor: 5;
                        readonly mightHaveMore: false;
                        readonly payloads: readonly [{
                            readonly actionMetadata: {
                                readonly source: "client";
                                readonly sourceMetadata: {
                                    readonly user: {
                                        readonly email: "foo@bar.com";
                                        readonly id: "usr00000000000000";
                                        readonly permissionLevel: "create";
                                    };
                                };
                            };
                            readonly baseTransactionNumber: 4;
                            readonly payloadFormat: "v0";
                            readonly timestamp: "2022-02-01T21:25:05.663Z";
                        }];
                    };
                }];
            }];
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "webhook_mac";
                }];
                readonly requires: "Creator level permissions on the base. Webhooks made with a personal access token or OAuth token expire after 7 days unless refreshed, and a base holds 10 webhooks at most (2 per OAuth integration).";
                readonly setup: readonly ["Create a webhook with the Create a webhook request for your base, and send this address as its notificationUrl.", "Notification address: {events_url}", "Copy the macSecretBase64 from the answer into the box below, because it cannot be retrieved later.", "Airtable sends only a ping, so fetch the changes with List webhook payloads and keep the webhook alive by calling it or Refresh webhook within 7 days."];
                readonly verify: {
                    readonly type: "hmac_sha256";
                    readonly encoding: "hex";
                    readonly header: "X-Airtable-Content-MAC";
                    readonly header_format: "hmac-sha256={signature}";
                    readonly signed_content: "{body}";
                    readonly secret: {
                        readonly decode: "base64";
                    };
                };
                readonly notification_poll: {
                    readonly poll: "webhook_payloads";
                    readonly subscription_input: "webhookId";
                    readonly subscription_field: "webhook.id";
                    readonly input_fields: {
                        readonly baseId: "base.id";
                    };
                };
                readonly types: readonly [{
                    readonly type: "changes";
                    readonly summary: "Read changes from the registered webhook's ordered payloads.";
                }];
                readonly examples: readonly [{
                    readonly name: "Airtable documented notification signed with a fixture MAC secret";
                    readonly source: "https://airtable.com/developers/web/api/webhooks-overview#webhook-notification-delivery";
                    readonly at: "2022-02-01T21:25:05.663Z";
                    readonly secret: "Zml4dHVyZS13ZWJob29rLXNpZ25pbmcta2V5";
                    readonly headers: {
                        readonly "X-Airtable-Content-MAC": "hmac-sha256=939d52501d9cb4ad1c5cc0616b7237b1e501b4c93be5513a3a5df5c46f4afc69";
                    };
                    readonly body: "{\"base\":{\"id\":\"app00000000000000\"},\"webhook\":{\"id\":\"ach00000000000000\"},\"timestamp\":\"2022-02-01T21:25:05.663Z\"}";
                    readonly expected: {
                        readonly proof: "signature";
                        readonly event: null;
                        readonly id: null;
                        readonly account: null;
                    };
                }];
                readonly subscribe: {
                    readonly credential: "token";
                    readonly request: "POST /v0/bases/{baseId}/webhooks";
                    readonly inputs: readonly [{
                        readonly id: "baseId";
                        readonly label: "Base ID";
                    }];
                    readonly body: {
                        readonly notificationUrl: "{events_url}";
                        readonly specification: {
                            readonly options: {
                                readonly filters: {
                                    readonly dataTypes: readonly ["tableData"];
                                };
                            };
                        };
                    };
                    readonly secret: {
                        readonly from_response: "{macSecretBase64}";
                    };
                    readonly id: "{id}";
                    readonly unsubscribe: "DELETE /v0/bases/{baseId}/webhooks/{subscription_id}";
                    readonly response_example: {
                        readonly source: "https://airtable.com/developers/web/api/create-a-webhook";
                        readonly request_url: "https://example.com/webhooks";
                        readonly request_events: readonly ["changes"];
                        readonly cleanup_request: {
                            readonly method: "DELETE";
                            readonly url: "https://api.airtable.com/v0/bases/app00000000000000/webhooks/ach00000000000000";
                        };
                        readonly request: {
                            readonly method: "POST";
                            readonly url: "https://api.airtable.com/v0/bases/app00000000000000/webhooks";
                            readonly at: "2023-01-15T00:00:00.000Z";
                            readonly inputs: {
                                readonly baseId: "app00000000000000";
                            };
                            readonly body: {
                                readonly notificationUrl: "https://example.com/webhooks";
                                readonly specification: {
                                    readonly options: {
                                        readonly filters: {
                                            readonly dataTypes: readonly ["tableData"];
                                        };
                                    };
                                };
                            };
                        };
                        readonly renewal: {
                            readonly source: "https://airtable.com/developers/web/api/refresh-a-webhook";
                            readonly at: "2023-01-19T00:00:00.000Z";
                            readonly request: {
                                readonly method: "POST";
                                readonly url: "https://api.airtable.com/v0/bases/app00000000000000/webhooks/ach00000000000000/refresh";
                            };
                            readonly body: {
                                readonly expirationTime: "2023-01-26T00:00:00.000Z";
                            };
                            readonly expires_at: "2023-01-26T00:00:00.000Z";
                        };
                        readonly body: {
                            readonly id: "ach00000000000000";
                            readonly macSecretBase64: "someBase64MacSecret";
                            readonly expirationTime: "2023-01-20T00:00:00.000Z";
                        };
                    };
                    readonly lasts_seconds: 604800;
                    readonly expires_at: "{expirationTime}";
                    readonly renew: {
                        readonly request: "POST /v0/bases/{baseId}/webhooks/{subscription_id}/refresh";
                    };
                };
            };
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with Airtable";
                readonly permissions: "What the signed-in person can already do in Airtable, narrowed to the scopes they approve. Owners, Creators and Editors can read and update records; Commenters and read-only users can only read. This sign-in works on the MCP server only.";
                readonly discover: "https://mcp.airtable.com/mcp";
                readonly registration: "dynamic";
            };
            readonly token: {
                readonly type: "secret";
                readonly label: "Personal access token";
                readonly permissions: "Only the scopes chosen when the token was created, on the bases and workspaces added to it. A personal access token works on the API.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Personal access token";
                    readonly secret: true;
                    readonly help: "Create one at airtable.com/create/tokens, choose its scopes and the bases it can reach, and copy it straight away, because Airtable shows it only once. To create webhooks through the API the token needs the webhook:manage scope, plus data.records:read for tableData or schema.bases:read for tableFields and tableMetadata.";
                }];
            };
            readonly app: {
                readonly type: "oauth";
                readonly label: "Sign in with your Airtable OAuth integration";
                readonly permissions: "The scopes the owner's integration asks for, approved by the person signing in. Access lasts 60 minutes and is renewed with a refresh token that stays valid for 60 days of non-use. This sign-in works on the API only.";
                readonly authorization_url: "https://airtable.com/oauth2/v1/authorize";
                readonly token_url: "https://airtable.com/oauth2/v1/token";
                readonly scopes: readonly ["data.records:read", "data.records:write", "data.recordComments:read", "data.recordComments:write", "schema.bases:read", "schema.bases:write", "webhook:manage"];
                readonly client_auth: "client_secret_basic";
                readonly refresh: {
                    readonly rotates: true;
                    readonly default_lifetime_seconds: 3600;
                };
                readonly client: {
                    readonly setup: readonly ["Register an OAuth integration at airtable.com/create/oauth.", "Add this redirect URL: {redirect_url}", "Enable every scope this entry asks for, and create a client secret.", "Copy the client ID and secret. To use the integration outside development, Airtable also requires a Terms of Service URL, a support email and a Privacy Policy URL."];
                };
            };
            readonly webhook_mac: {
                readonly type: "secret";
                readonly label: "Webhook MAC secret";
                readonly permissions: "Proves a notification came from Airtable. Grants no access to Airtable.";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "MAC secret (base64)";
                    readonly secret: true;
                    readonly help: "Airtable returns it once, as macSecretBase64, when the webhook is created, and cannot return it again.";
                }];
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://www.airtable.com", "https://airtable.com/developers/web/api/introduction.md", "https://airtable.com/pricing", "https://support.airtable.com", "https://status.airtable.com"];
            };
            readonly mcp: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://support.airtable.com/articles/9897799762-using-the-airtable-mcp-server", "https://airtable.com/developers/agents/mcp/tools.md", "https://airtable.com/developers/agents/mcp/getting-started"];
            };
            readonly api: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://airtable.com/developers/web/api/introduction.md", "https://airtable.com/developers/web/api/get-user-id-scopes", "https://airtable.com/developers/web/api/list-bases", "https://airtable.com/developers/web/api/list-webhook-payloads", "https://airtable.com/developers/web/guides/personal-access-tokens"];
            };
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://airtable.com/developers/web/guides/personal-access-tokens", "https://airtable.com/developers/web/api/oauth-reference", "https://airtable.com/developers/web/api/scopes"];
            };
            readonly poll: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://airtable.com/developers/web/api/list-webhook-payloads", "https://airtable.com/developers/web/api/model/webhooks-payload"];
            };
            readonly events: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://airtable.com/developers/web/api/webhooks-overview.md", "https://airtable.com/developers/web/api/create-a-webhook.md", "https://airtable.com/developers/web/api/delete-a-webhook.md", "https://airtable.com/developers/web/api/refresh-a-webhook.md"];
            };
        };
    };
};
export default _default;
