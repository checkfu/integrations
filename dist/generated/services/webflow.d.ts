declare const _default: {
    readonly format: 1;
    readonly id: "webflow";
    readonly name: "Webflow";
    readonly surfaces: {
        readonly webhook: {
            readonly setup: "import";
        };
    };
    readonly reference: {
        readonly domain: "webflow.com";
        readonly categories: readonly ["website-builder"];
        readonly surfaces: {
            readonly mcp: {
                readonly url: "https://mcp.webflow.com/mcp";
                readonly registration: "dynamic";
                readonly accepts: readonly [{
                    readonly credential: "app";
                }];
            };
            readonly api: {
                readonly type: "openapi";
                readonly description: "https://raw.githubusercontent.com/webflow/openapi-spec/main/openapi/v2.yml";
                readonly document_operations: readonly ["list_sites"];
                readonly base_url: "https://api.webflow.com";
                readonly accepts: readonly [{
                    readonly credential: "token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }, {
                    readonly credential: "app";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /v2/sites";
                };
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "webhook_secret";
                }];
                readonly requires: "An app token allowed to write sites, to create the webhook.";
                readonly subscribe: {
                    readonly credential: "app";
                    readonly request: "POST /v2/sites/{site_id}/webhooks";
                    readonly types_as: "single";
                    readonly require_events: true;
                    readonly event_types: readonly ["form_submission"];
                    readonly account_input: "site_id";
                    readonly response_account: "siteId";
                    readonly inputs: readonly [{
                        readonly id: "site_id";
                        readonly label: "Site ID";
                        readonly pattern: "^[0-9a-fA-F]{24}$";
                        readonly help: "The ID of the Webflow site the webhooks are made for.";
                    }];
                    readonly body: {
                        readonly triggerType: "{types}";
                        readonly url: "{events_url}";
                    };
                    readonly id: "{id}";
                    readonly response_callback_url: "url";
                    readonly response_events: "triggerType";
                    readonly response_events_format: "single";
                    readonly secret: {
                        readonly held: true;
                    };
                    readonly unsubscribe: "DELETE /v2/webhooks/{subscription_id}";
                    readonly response_example: {
                        readonly source: "https://developers.webflow.com/data/reference/webhooks/create";
                        readonly request_url: "https://example.com/webhooks";
                        readonly request_events: readonly ["form_submission"];
                        readonly request: {
                            readonly method: "POST";
                            readonly url: "https://api.webflow.com/v2/sites/580e63e98c9a982ac9b8b741/webhooks";
                            readonly inputs: {
                                readonly site_id: "580e63e98c9a982ac9b8b741";
                            };
                            readonly body: {
                                readonly triggerType: "form_submission";
                                readonly url: "https://example.com/webhooks";
                            };
                        };
                        readonly body: {
                            readonly id: "582266e0cd48de0f0e3c6d8b";
                            readonly siteId: "580e63e98c9a982ac9b8b741";
                            readonly triggerType: "form_submission";
                            readonly url: "https://example.com/webhooks";
                        };
                        readonly cleanup_request: {
                            readonly method: "DELETE";
                            readonly url: "https://api.webflow.com/v2/webhooks/582266e0cd48de0f0e3c6d8b";
                        };
                        readonly cleanup_response: {
                            readonly source: "https://developers.webflow.com/data/reference/webhooks/delete";
                            readonly status: 204;
                        };
                    };
                };
                readonly setup: readonly ["Create the webhook with POST https://api.webflow.com/v2/sites/SITE_ID/webhooks, with a body holding triggerType and url.", "url: {events_url}", "Do not create it in the Webflow dashboard; those webhooks do not carry the signature headers.", "Enter the signing secret that applies (the app's client secret, or the webhook's own secret) and save."];
                readonly verify: {
                    readonly type: "hmac_sha256";
                    readonly encoding: "hex";
                    readonly header: "x-webflow-signature";
                    readonly header_format: "{signature}";
                    readonly signed_content: "{timestamp}:{body}";
                    readonly timestamp: {
                        readonly value: "{header.x-webflow-timestamp}";
                        readonly unit: "ms";
                        readonly tolerance_seconds: 300;
                    };
                };
                readonly event_type: "{body.triggerType}";
                readonly event_account: "{body.payload.siteId}";
                readonly event_id: "{body.payload.id}";
                readonly delivery_types: readonly ["form_submission"];
                readonly examples: readonly [{
                    readonly name: "API form submission with the documented millisecond signature";
                    readonly source: "https://developers.webflow.com/data/docs/working-with-webhooks";
                    readonly at: "2026-12-08T03:00:00Z";
                    readonly secret: "fixture-webflow-signing-secret";
                    readonly headers: {
                        readonly "x-webflow-timestamp": "1796698800000";
                        readonly "x-webflow-signature": "4581b90a1baaffe6899c91ac16879d74ca11bc1084f93cd03122abfd241f57e7";
                    };
                    readonly body: "{\"triggerType\":\"form_submission\",\"payload\":{\"name\":\"Support Form\",\"siteId\":\"fixture-site\",\"data\":{\"Contact\":\"example@example.com\"},\"submittedAt\":\"2026-12-08T03:00:00Z\",\"id\":\"fixture-submission\",\"formId\":\"fixture-form\"}}";
                    readonly expected: {
                        readonly proof: "signature";
                        readonly event: "form_submission";
                        readonly id: "fixture-submission";
                        readonly account: "fixture-site";
                    };
                }];
                readonly types: readonly [{
                    readonly type: "form_submission";
                    readonly summary: "Details about a form submission.";
                }, {
                    readonly type: "site_publish";
                    readonly summary: "Details about a site publish event. Information about a site that was published.";
                }, {
                    readonly type: "page_created";
                    readonly summary: "Details about a new page event.";
                }, {
                    readonly type: "page_metadata_updated";
                    readonly summary: "Metadata of page is updated and published.";
                }, {
                    readonly type: "page_deleted";
                    readonly summary: "The information about a deleted page.";
                }, {
                    readonly type: "ecomm_new_order";
                    readonly summary: "The information about the new order.";
                }, {
                    readonly type: "ecomm_order_changed";
                    readonly summary: "The information about the order that changed.";
                }, {
                    readonly type: "ecomm_inventory_changed";
                    readonly summary: "The information about the inventory item that changed.";
                }, {
                    readonly type: "collection_item_created";
                    readonly summary: "The information about the collection item that was created.";
                }, {
                    readonly type: "collection_item_changed";
                    readonly summary: "The information about the collection item that was changed.";
                }, {
                    readonly type: "collection_item_deleted";
                    readonly summary: "The results from deleting the collection item.";
                }, {
                    readonly type: "collection_item_published";
                    readonly summary: "Allowed trigger type with its own documentation page; the event overview gives no description.";
                }, {
                    readonly type: "collection_item_unpublished";
                    readonly summary: "The results from unpublishing the collection item.";
                }, {
                    readonly type: "comment_created";
                    readonly summary: "Details about a new comment or a reply to an existing thread.";
                }, {
                    readonly type: "branch_created";
                    readonly summary: "Allowed trigger type in the create webhook reference; Webflow's pages give no description.";
                }, {
                    readonly type: "branch_merged";
                    readonly summary: "Allowed trigger type in the create webhook reference; Webflow's pages give no description.";
                }, {
                    readonly type: "branch_deleted";
                    readonly summary: "Allowed trigger type in the create webhook reference; Webflow's pages give no description.";
                }];
            };
        };
        readonly credentials: {
            readonly token: {
                readonly type: "secret";
                readonly label: "Site token or workspace token";
                readonly permissions: "Chosen when the token is generated: each token carries only the scopes picked for it, such as reading or writing sites, pages and CMS content. A site token reaches one site.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API token";
                    readonly secret: true;
                    readonly help: "Generate a site token in the site's settings, under Apps and integrations, or a workspace token.";
                }];
            };
            readonly app: {
                readonly type: "oauth";
                readonly label: "Sign in with your Webflow app";
                readonly permissions: "Limited to the scopes the app is configured with and the person signing in grants, on the sites or workspaces they authorize.";
                readonly authorization_url: "https://webflow.com/oauth/authorize";
                readonly token_url: "https://api.webflow.com/oauth/access_token";
                readonly scopes: readonly ["sites:read"];
                readonly client: {
                    readonly setup: readonly ["Register a Data Client App in your Webflow workspace.", "Set its redirect URI to: {redirect_url}", "Choose the scopes the agent should have.", "Copy the client ID and client secret into the boxes below."];
                };
            };
            readonly webhook_secret: {
                readonly type: "secret";
                readonly label: "Webhook signing secret";
                readonly permissions: "Verifies deliveries. A per-webhook signing key grants no API access. An OAuth client secret also authenticates the app in its OAuth flow.";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "Signing secret";
                    readonly secret: true;
                    readonly help: "For a webhook created through an OAuth app, the app's client secret. For one created with a site token after April 14, 2025, the secret that webhook was given.";
                }];
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://webflow.com/", "https://developers.webflow.com/", "https://webflow.com/legal/trademark-usage-policy", "https://status.webflow.com/", "https://webflow.com/pricing"];
            };
            readonly mcp: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developers.webflow.com/mcp/installing/claude-code.md", "https://developers.webflow.com/mcp/reference/overview.md"];
            };
            readonly api: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://raw.githubusercontent.com/webflow/openapi-spec/main/openapi/v2.yml", "https://developers.webflow.com/data/v2.0.0/reference/authentication/site-token.md", "https://developers.webflow.com/data/v2.0.0/reference/sites/list.md"];
            };
            readonly app: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developers.webflow.com/data/v2.0.0/reference/oauth-app.md"];
            };
            readonly events: {
                readonly read: "2026-12-08";
                readonly quote: "timestamp + \":\" + JSON.stringify(request_body)";
                readonly from: readonly ["https://developers.webflow.com/data/docs/working-with-webhooks", "https://developers.webflow.com/data/v2.0.0/reference/webhooks/create.md", "https://developers.webflow.com/data/v2.0.0/reference/webhooks/delete.md", "https://developers.webflow.com/data/reference/all-events", "https://developers.webflow.com/data/reference/webhooks/events/form-submission"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "events";
            readonly needs: "events.webflow_scoped_delivery";
            readonly detail: "Verify live site-token and OAuth app registration, including retry timestamps and the sender's JSON byte formatting. The documented fixture covers compact JSON. Form submissions have documented site and submission IDs. Other event types still need a verified per-delivery identity before they are offered for setup.";
        }];
    };
};
export default _default;
