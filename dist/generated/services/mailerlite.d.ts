declare const _default: {
    readonly format: 1;
    readonly id: "mailerlite";
    readonly name: "MailerLite";
    readonly reference: {
        readonly domain: "mailerlite.com";
        readonly categories: readonly ["email", "marketing"];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "MailerLite API token";
                readonly permissions: "Grants API access to the MailerLite account. The key is tied to its creator and stops working when that user is removed or deleted.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API token";
                    readonly secret: true;
                    readonly help: "In the current MailerLite dashboard, open Integrations, MailerLite API, and choose Generate new token. Copy it when it is shown.";
                }];
            };
            readonly mcp_sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to MailerLite";
                readonly permissions: "Authorizes the MCP client to read and manage MailerLite account data, including subscribers, campaigns, and groups. Available operations depend on account access.";
                readonly discover: "https://mcp.mailerlite.com/mcp";
                readonly registration: "dynamic";
            };
            readonly webhook_secret: {
                readonly type: "secret";
                readonly label: "MailerLite webhook signing secret";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "Signing secret";
                    readonly secret: true;
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://connect.mailerlite.com";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly headers: {
                    readonly Accept: "application/json";
                };
                readonly check: {
                    readonly request: "GET /api/groups?limit=1&page=1";
                    readonly expect: {
                        readonly "meta.current_page": 1;
                    };
                    readonly response_fields: readonly ["data", "meta.per_page"];
                };
                readonly actions: readonly [{
                    readonly name: "list_groups";
                    readonly request: "GET /api/groups?limit=5&page=1";
                    readonly summary: "List up to five subscriber groups in the MailerLite account.";
                }];
            };
            readonly mcp: {
                readonly url: "https://mcp.mailerlite.com/mcp";
                readonly registration: "dynamic";
                readonly accepts: readonly [{
                    readonly credential: "mcp_sign_in";
                }];
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "webhook_secret";
                }];
                readonly verify: {
                    readonly type: "hmac_sha256";
                    readonly encoding: "hex";
                    readonly header: "Signature";
                    readonly header_format: "{signature}";
                    readonly signed_content: "{body}";
                };
                readonly event_type: "{body.event}";
                readonly types: readonly [{
                    readonly type: "subscriber.created";
                    readonly summary: "A subscriber was added to the account.";
                }, {
                    readonly type: "subscriber.updated";
                    readonly summary: "A subscriber's custom fields or confirmation status changed.";
                }, {
                    readonly type: "subscriber.bounced";
                    readonly summary: "A subscriber address bounced.";
                }];
                readonly subscribe: {
                    readonly credential: "api_key";
                    readonly request: "POST /api/webhooks";
                    readonly body: {
                        readonly url: "{events_url}";
                        readonly events: "{types}";
                        readonly enabled: true;
                        readonly batchable: false;
                    };
                    readonly secret: {
                        readonly from_response: "{data.secret}";
                    };
                    readonly id: "{data.id}";
                    readonly unsubscribe: "DELETE /api/webhooks/{subscription_id}";
                    readonly response_callback_url: "data.url";
                    readonly response_events: "data.events";
                    readonly expect: {
                        readonly "data.enabled": true;
                    };
                    readonly response_example: {
                        readonly source: "https://developers.mailerlite.com/api/webhooks#create-a-webhook";
                        readonly request_url: "https://example.com/webhooks";
                        readonly request_events: readonly ["subscriber.bounced"];
                        readonly request: {
                            readonly method: "POST";
                            readonly url: "https://connect.mailerlite.com/api/webhooks";
                            readonly body: {
                                readonly url: "https://example.com/webhooks";
                                readonly events: readonly ["subscriber.bounced"];
                                readonly enabled: true;
                                readonly batchable: false;
                            };
                        };
                        readonly cleanup_request: {
                            readonly method: "DELETE";
                            readonly url: "https://connect.mailerlite.com/api/webhooks/68074372004316503";
                        };
                        readonly cleanup_response: {
                            readonly source: "https://developers.mailerlite.com/api/webhooks#delete-a-webhook";
                            readonly status: 204;
                        };
                        readonly body: {
                            readonly data: {
                                readonly id: "68074372004316503";
                                readonly url: "https://example.com/webhooks";
                                readonly events: readonly ["subscriber.bounced"];
                                readonly enabled: true;
                                readonly secret: "example-webhook-signing-secret";
                            };
                        };
                    };
                };
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.mailerlite.com/getting-started#authentication", "https://www.mailerlite.com/help/where-to-find-the-mailerlite-api-key-groupid-and-documentation"];
                readonly quote: "Authorization: Bearer XXX";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.mailerlite.com/", "https://developers.mailerlite.com/api/groups#list-all-groups", "https://developers.mailerlite.com/llms.txt"];
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.mailerlite.com/mcp", "https://www.mailerlite.com/help/how-to-connect-mailerlites-mcp", "https://mcp.mailerlite.com/.well-known/oauth-protected-resource/mcp", "https://mcp.mailerlite.com/.well-known/oauth-authorization-server"];
                readonly quote: "https://mcp.mailerlite.com/token";
            };
            readonly plan: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://www.mailerlite.com/pricing"];
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.mailerlite.com/api/webhooks#security", "https://developers.mailerlite.com/api/webhooks#create-a-webhook", "https://developers.mailerlite.com/api/webhooks#delete-a-webhook", "https://developers.mailerlite.com/api/webhooks#payloads"];
                readonly quote: "Webhook requests include Signature header";
            };
            readonly webhook_signing: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.mailerlite.com/api/webhooks#security"];
                readonly quote: "return hash_hmac('sha256', $jsonPayload, $secret);";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.vendor_openapi";
            readonly detail: "A current first-party machine-readable OpenAPI document for connect.mailerlite.com remains unverified.";
        }, {
            readonly surface: "api";
            readonly needs: "api.free_plan_qualification";
            readonly detail: "MailerLite pricing lists limited API and MCP access on Free. Account-specific limits for the modeled operations remain unverified.";
        }, {
            readonly surface: "events";
            readonly needs: "events.vendor_signed_fixture";
            readonly detail: "MailerLite publishes payload examples and the signing function. Delivery verification and automatic registration await a vendor delivery with the Signature header and a known signing key.";
        }, {
            readonly surface: "events";
            readonly needs: "events.batched_payloads";
            readonly detail: "The listed events use single payloads with an event field. Batched events use an events array and different metadata fields, and the published examples do not establish a verified delivery ID.";
        }];
    };
};
export default _default;
