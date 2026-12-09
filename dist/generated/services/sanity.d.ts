declare const _default: {
    readonly format: 1;
    readonly id: "sanity";
    readonly name: "Sanity";
    readonly reference: {
        readonly domain: "sanity.io";
        readonly categories: readonly ["cms"];
        readonly surfaces: {
            readonly mcp: {
                readonly url: "https://mcp.sanity.io";
                readonly registration: "dynamic";
                readonly accepts: readonly [{
                    readonly credential: "sign_in";
                }, {
                    readonly credential: "token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
            };
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://{settings.project_id}.api.sanity.io";
                readonly accepts: readonly [{
                    readonly credential: "token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /v2025-02-19/hooks/projects/{project_id}";
                };
                readonly actions: readonly [{
                    readonly name: "list_webhooks";
                    readonly request: "GET /v2025-02-19/hooks/projects/{project_id}";
                    readonly summary: "List all webhooks of the project.";
                }, {
                    readonly name: "create_webhook";
                    readonly request: "POST /v2025-02-19/hooks/projects/{project_id}";
                    readonly summary: "Create a webhook. A document webhook takes type, name, url, dataset, apiVersion, rule.on (create, update, delete), and optionally description, rule.filter, rule.projection, httpMethod, includeDrafts, includeAllVersions, headers, secret.";
                    readonly input: {
                        readonly type: {
                            readonly type: "string";
                            readonly description: "Must be 'document' for a document webhook; for a transaction webhook set it to 'transaction' or omit it.";
                        };
                        readonly name: {
                            readonly type: "string";
                            readonly required: true;
                            readonly description: "Name of the webhook.";
                        };
                        readonly url: {
                            readonly type: "string";
                            readonly required: true;
                            readonly description: "The endpoint that receives the request. It must start with http:// or https:// and must not resolve to a private address.";
                        };
                        readonly dataset: {
                            readonly type: "string";
                            readonly required: true;
                            readonly description: "A dataset name, or * for all datasets in the project.";
                        };
                        readonly description: {
                            readonly type: "string";
                            readonly description: "Helpful context for the webhook.";
                        };
                        readonly rule: {
                            readonly type: "object";
                            readonly description: "When the webhook fires: on (required array of create, update, delete), filter (a GROQ filter that determines which document changes trigger it), projection (a GROQ projection that defines the request payload; if empty, the whole changed document is sent).";
                        };
                        readonly apiVersion: {
                            readonly type: "string";
                            readonly description: "The API version for the GROQ filter and projection, in vYYYY-MM-DD or vX format; required for a document webhook.";
                        };
                        readonly httpMethod: {
                            readonly type: "string";
                            readonly description: "The HTTP method of the delivery; defaults to POST.";
                        };
                        readonly includeDrafts: {
                            readonly type: "boolean";
                            readonly description: "Triggers on draft document changes; defaults to false.";
                        };
                        readonly includeAllVersions: {
                            readonly type: "boolean";
                            readonly description: "Triggers on version document changes; defaults to false.";
                        };
                        readonly headers: {
                            readonly type: "object";
                            readonly description: "Extra HTTP headers to send, with a 2 kB total limit.";
                        };
                        readonly secret: {
                            readonly type: "string";
                            readonly description: "Hashed and included in request headers so receivers can verify the origin.";
                        };
                        readonly isDisabledByUser: {
                            readonly type: "boolean";
                            readonly description: "Disables the webhook so it won't trigger.";
                        };
                    };
                }, {
                    readonly name: "get_webhook";
                    readonly request: "GET /v2025-02-19/hooks/projects/{project_id}/{id}";
                    readonly summary: "Get one webhook by its ID.";
                }, {
                    readonly name: "update_webhook";
                    readonly request: "PATCH /v2025-02-19/hooks/projects/{project_id}/{id}";
                    readonly summary: "Update a webhook.";
                    readonly input: {
                        readonly name: {
                            readonly type: "string";
                            readonly description: "Name of the webhook.";
                        };
                        readonly url: {
                            readonly type: "string";
                            readonly description: "The endpoint that receives the request.";
                        };
                        readonly dataset: {
                            readonly type: "string";
                            readonly description: "A dataset name, or * for all datasets in the project.";
                        };
                        readonly description: {
                            readonly type: "string";
                            readonly description: "Helpful context for the webhook.";
                        };
                        readonly rule: {
                            readonly type: "object";
                            readonly description: "When the webhook fires: on (required within rule; array of create, update, delete), filter (a GROQ filter), projection (a GROQ projection).";
                        };
                        readonly apiVersion: {
                            readonly type: "string";
                            readonly description: "The API version for the GROQ filter and projection.";
                        };
                        readonly httpMethod: {
                            readonly type: "string";
                            readonly description: "The HTTP method of the delivery.";
                        };
                        readonly includeDrafts: {
                            readonly type: "boolean";
                            readonly description: "Triggers on draft document changes.";
                        };
                        readonly includeAllVersions: {
                            readonly type: "boolean";
                            readonly description: "Triggers on version document changes.";
                        };
                        readonly isDisabledByUser: {
                            readonly type: "boolean";
                            readonly description: "Disables the webhook so it won't trigger.";
                        };
                        readonly headers: {
                            readonly type: "object";
                            readonly description: "Extra HTTP headers to send.";
                        };
                        readonly secret: {
                            readonly type: "string";
                            readonly description: "The secret used to sign outgoing requests.";
                        };
                    };
                }, {
                    readonly name: "delete_webhook";
                    readonly request: "DELETE /v2025-02-19/hooks/projects/{project_id}/{id}";
                    readonly summary: "Delete a webhook by its ID.";
                    readonly input: {};
                }, {
                    readonly name: "list_webhook_attempts";
                    readonly request: "GET /v2025-02-19/hooks/projects/{project_id}/{id}/attempts";
                    readonly summary: "List the delivery attempts of a webhook.";
                }, {
                    readonly name: "list_webhook_messages";
                    readonly request: "GET /v2025-02-19/hooks/projects/{project_id}/{id}/messages";
                    readonly summary: "List the messages queued or delivered by a webhook.";
                }];
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "webhook_secret";
                }];
                readonly setup: readonly ["In sanity.io/manage, open the project's settings, API, Webhooks, and create a webhook.", "Enter this as the URL: {events_url}, and choose the dataset and the triggers (create, update, delete).", "Set a secret on the webhook, and enter the same secret in the box below."];
                readonly subscribe: {
                    readonly credential: "token";
                    readonly request: "POST /v2025-02-19/hooks/projects/{settings.project_id}";
                    readonly require_events: true;
                    readonly inputs: readonly [{
                        readonly id: "name";
                        readonly label: "Webhook name";
                        readonly help: "The name the webhook is shown under in the project. Names are unique in a project.";
                    }, {
                        readonly id: "dataset";
                        readonly label: "Dataset";
                        readonly help: "A dataset name, or * for all datasets in the project.";
                    }];
                    readonly body: {
                        readonly type: "document";
                        readonly name: "{name}";
                        readonly url: "{events_url}";
                        readonly dataset: "{dataset}";
                        readonly apiVersion: "v2025-02-19";
                        readonly rule: {
                            readonly on: "{types}";
                        };
                        readonly secret: "{secret}";
                    };
                    readonly secret: {
                        readonly generate: true;
                    };
                    readonly id: "{id}";
                    readonly unsubscribe: "DELETE /v2025-02-19/hooks/projects/{settings.project_id}/{subscription_id}";
                    readonly expect: {
                        readonly type: "document";
                    };
                    readonly response_callback_url: "url";
                    readonly response_events: "rule.on";
                    readonly response_example: {
                        readonly source: "https://www.sanity.io/docs/http-reference/webhooks#create-a-webhook";
                        readonly request_url: "https://example.com/webhooks";
                        readonly request_events: readonly ["update"];
                        readonly request: {
                            readonly method: "POST";
                            readonly url: "https://abc123xy.api.sanity.io/v2025-02-19/hooks/projects/abc123xy";
                            readonly settings: {
                                readonly project_id: "abc123xy";
                            };
                            readonly inputs: {
                                readonly name: "Publication update";
                                readonly dataset: "production";
                            };
                            readonly secret: "fixture-signing-secret";
                            readonly body: {
                                readonly type: "document";
                                readonly name: "Publication update";
                                readonly url: "https://example.com/webhooks";
                                readonly dataset: "production";
                                readonly apiVersion: "v2025-02-19";
                                readonly rule: {
                                    readonly on: readonly ["update"];
                                };
                                readonly secret: "fixture-signing-secret";
                            };
                        };
                        readonly cleanup_request: {
                            readonly method: "DELETE";
                            readonly url: "https://abc123xy.api.sanity.io/v2025-02-19/hooks/projects/abc123xy/hook-example-123";
                        };
                        readonly body: {
                            readonly id: "hook-example-123";
                            readonly type: "document";
                            readonly name: "Publication update";
                            readonly url: "https://example.com/webhooks";
                            readonly dataset: "production";
                            readonly rule: {
                                readonly on: readonly ["update"];
                            };
                            readonly apiVersion: "v2025-02-19";
                        };
                    };
                };
                readonly verify: {
                    readonly type: "hmac_sha256";
                    readonly encoding: "base64url";
                    readonly header: "sanity-webhook-signature";
                    readonly header_format: "t={timestamp},v1={signature}";
                    readonly signed_content: "{timestamp}.{body}";
                    readonly timestamp: {
                        readonly unit: "ms";
                        readonly tolerance_seconds: "host";
                    };
                };
                readonly event_type: "{header.sanity-operation}";
                readonly event_id: "{header.idempotency-key}";
                readonly types: readonly [{
                    readonly type: "create";
                    readonly summary: "A document matching the webhook's filter was created.";
                }, {
                    readonly type: "update";
                    readonly summary: "A document matching the webhook's filter was updated.";
                }, {
                    readonly type: "delete";
                    readonly summary: "A document matching the webhook's filter was deleted; unpublishing a document also fires it.";
                }];
            };
        };
        readonly settings: readonly [{
            readonly id: "project_id";
            readonly label: "Sanity project ID";
            readonly placeholder: "abc123xy";
            readonly help: "The ID of the Sanity project, shown in the project's settings at sanity.io/manage. Webhooks are created per project, at an address that starts with this ID.";
            readonly pattern: "^[A-Za-z0-9-]+$";
        }];
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with Sanity";
                readonly permissions: "What the signed-in person can already do in Sanity. This sign-in works on the MCP server only.";
                readonly discover: "https://mcp.sanity.io";
            };
            readonly token: {
                readonly type: "secret";
                readonly label: "Sanity API token";
                readonly permissions: "What the roles given to the token allow. A robot token acts for one project or, if organization-wide, for several; a personal token has the full access of the person who made it. On the MCP server, tool calls are limited to the token's role and permissions. Creating a webhook needs the token's webhooks create permission, and deleting one the delete permission.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API token";
                    readonly secret: true;
                    readonly help: "Create a robot token in the project's API settings at sanity.io/manage, with a role that can manage webhooks if you want triggers set up for you.";
                }];
            };
            readonly webhook_secret: {
                readonly type: "secret";
                readonly label: "Webhook secret";
                readonly permissions: "Proves a webhook request came from Sanity. Grants no access to the project.";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "Secret";
                    readonly secret: true;
                    readonly help: "The secret you set on the webhook in the project's API settings at sanity.io/manage.";
                }];
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://www.sanity.io", "https://www.sanity.io/docs", "https://www.sanity.io/legal/tos"];
            };
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://www.sanity.io/docs/content-lake/http-auth", "https://www.sanity.io/docs/ai/mcp-server"];
            };
            readonly settings: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://www.sanity.io/docs/http-reference/webhooks"];
            };
            readonly mcp: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://www.sanity.io/docs/ai/mcp-server"];
            };
            readonly api: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://www.sanity.io/docs/http-reference/webhooks"];
            };
            readonly events: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://www.sanity.io/docs/content-lake/webhooks", "https://raw.githubusercontent.com/sanity-io/webhook-toolkit/main/src/signature.ts", "https://raw.githubusercontent.com/sanity-io/webhook-toolkit/main/test/signature.test.ts", "https://www.sanity.io/docs/http-reference/webhooks"];
            };
        };
    };
};
export default _default;
