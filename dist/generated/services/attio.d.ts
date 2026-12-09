declare const _default: {
    readonly format: 1;
    readonly id: "attio";
    readonly name: "Attio";
    readonly reference: {
        readonly domain: "attio.com";
        readonly categories: readonly ["crm"];
        readonly surfaces: {
            readonly mcp: {
                readonly url: "https://mcp.attio.com/mcp";
                readonly registration: "dynamic";
                readonly accepts: readonly [{
                    readonly credential: "sign_in";
                }];
            };
            readonly api: {
                readonly type: "openapi";
                readonly description: "https://api.attio.com/openapi/api";
                readonly document_operations: readonly ["get_v2_self"];
                readonly base_url: "https://api.attio.com";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }, {
                    readonly credential: "app";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {access_token}";
                    };
                }];
                readonly refused: readonly [{
                    readonly status: 200;
                    readonly where: {
                        readonly active: false;
                    };
                }];
                readonly check: {
                    readonly request: "GET /v2/self";
                    readonly expect: {
                        readonly active: true;
                    };
                    readonly account: "{workspace_name}";
                };
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "signing_secret";
                }];
                readonly subscribe: {
                    readonly credential: "api_key";
                    readonly request: "POST /v2/webhooks";
                    readonly require_events: true;
                    readonly types_as: {
                        readonly item_field: "event_type";
                    };
                    readonly body: {
                        readonly data: {
                            readonly target_url: "{events_url}";
                            readonly subscriptions: "{types}";
                        };
                    };
                    readonly secret: {
                        readonly from_response: "{data.secret}";
                    };
                    readonly id: "{data.id.webhook_id}";
                    readonly unsubscribe: "DELETE /v2/webhooks/{subscription_id}";
                    readonly expect: {
                        readonly "data.status": "active";
                    };
                    readonly response_callback_url: "data.target_url";
                    readonly response_events: "data.subscriptions";
                    readonly response_events_format: {
                        readonly item_field: "event_type";
                    };
                    readonly response_example: {
                        readonly source: "https://docs.attio.com/rest-api/endpoint-reference/webhooks/create-a-webhook";
                        readonly request_url: "https://example.com/webhooks";
                        readonly request_events: readonly ["note.created"];
                        readonly request: {
                            readonly method: "POST";
                            readonly url: "https://api.attio.com/v2/webhooks";
                            readonly body: {
                                readonly data: {
                                    readonly target_url: "https://example.com/webhooks";
                                    readonly subscriptions: readonly [{
                                        readonly event_type: "note.created";
                                    }];
                                };
                            };
                        };
                        readonly cleanup_request: {
                            readonly method: "DELETE";
                            readonly url: "https://api.attio.com/v2/webhooks/23e42eaf-323a-41da-b5bb-fd67eebda553";
                        };
                        readonly body: {
                            readonly data: {
                                readonly id: {
                                    readonly workspace_id: "14beef7a-99f7-4534-a87e-70b564330a4c";
                                    readonly webhook_id: "23e42eaf-323a-41da-b5bb-fd67eebda553";
                                };
                                readonly target_url: "https://example.com/webhooks";
                                readonly subscriptions: readonly [{
                                    readonly event_type: "note.created";
                                    readonly filter: null;
                                }];
                                readonly status: "active";
                                readonly secret: "fixture-webhook-signing-secret";
                            };
                        };
                    };
                };
                readonly setup: readonly ["In the developer settings page of your Attio workspace, open an integration and create a webhook.", "Target URL: {events_url}", "Choose the event types to send.", "Copy the webhook's secret into the box below. Attio shows it in the developer settings page and in the response when the webhook is created."];
                readonly verify: {
                    readonly type: "hmac_sha256";
                    readonly encoding: "hex";
                    readonly header: "Attio-Signature";
                    readonly header_format: "{signature}";
                    readonly signed_content: "{body}";
                };
                readonly batch: "body.events";
                readonly event_type: "{event.event_type}";
                readonly event_id: "{header.Idempotency-Key}";
                readonly types: readonly [{
                    readonly type: "activity.created";
                    readonly summary: "This event is fired whenever an activity is created.";
                }, {
                    readonly type: "activity.updated";
                    readonly summary: "This event is fired whenever an activity is updated (e.g. when it is renamed).";
                }, {
                    readonly type: "activity.deleted";
                    readonly summary: "This event is fired whenever an activity is deleted.";
                }, {
                    readonly type: "activity-attribute.created";
                    readonly summary: "This event is fired whenever an activity attribute is created.";
                }, {
                    readonly type: "activity-attribute.updated";
                    readonly summary: "This event is fired whenever an activity attribute is updated.";
                }, {
                    readonly type: "activity-record.created";
                    readonly summary: "This event is fired whenever an activity record is created.";
                }, {
                    readonly type: "activity-record.deleted";
                    readonly summary: "This event is fired whenever an activity record is deleted.";
                }, {
                    readonly type: "call-recording.created";
                    readonly summary: "This event fires once a call recording has finished processing.";
                }, {
                    readonly type: "comment.created";
                    readonly summary: "This event is fired whenever a comment is created.";
                }, {
                    readonly type: "comment.resolved";
                    readonly summary: "This event is fired whenever a comment is resolved.";
                }, {
                    readonly type: "comment.unresolved";
                    readonly summary: "This event is fired whenever a comment is un-resolved.";
                }, {
                    readonly type: "comment.deleted";
                    readonly summary: "This event is fired whenever a comment is deleted.";
                }, {
                    readonly type: "list.created";
                    readonly summary: "This event is fired whenever a list is created.";
                }, {
                    readonly type: "list.updated";
                    readonly summary: "This event is fired whenever a list is updated (e.g. when changing the name or icon of the list).";
                }, {
                    readonly type: "list.deleted";
                    readonly summary: "This event is fired whenever a list is deleted.";
                }, {
                    readonly type: "list-attribute.created";
                    readonly summary: "This event is fired whenever a list attribute is created.";
                }, {
                    readonly type: "list-attribute.updated";
                    readonly summary: "This event is fired whenever a list attribute is updated.";
                }, {
                    readonly type: "list-entry.created";
                    readonly summary: "This event is fired whenever a list entry is created (i.e. when a record is added to a list).";
                }, {
                    readonly type: "list-entry.updated";
                    readonly summary: "This event is fired whenever an existing list entry is updated.";
                }, {
                    readonly type: "list-entry.deleted";
                    readonly summary: "This event is fired whenever a list entry is deleted (i.e. when a record is removed from a list).";
                }, {
                    readonly type: "object-attribute.created";
                    readonly summary: "This event is fired whenever an object attribute is created.";
                }, {
                    readonly type: "object-attribute.updated";
                    readonly summary: "This event is fired whenever an object attribute is updated.";
                }, {
                    readonly type: "note.created";
                    readonly summary: "This event is fired whenever a note is created.";
                }, {
                    readonly type: "note.updated";
                    readonly summary: "This event is fired whenever the title of a note is modified. Body updates do not trigger it.";
                }, {
                    readonly type: "note.deleted";
                    readonly summary: "This event is fired whenever a note is deleted.";
                }, {
                    readonly type: "note-content.updated";
                    readonly summary: "This event is fired whenever the content (body) of a note is updated.";
                }, {
                    readonly type: "record.created";
                    readonly summary: "This event is fired whenever a record is created.";
                }, {
                    readonly type: "record.merged";
                    readonly summary: "This event is fired whenever two records are merged together.";
                }, {
                    readonly type: "record.updated";
                    readonly summary: "This event is fired whenever an attribute on a record is updated.";
                }, {
                    readonly type: "record.deleted";
                    readonly summary: "This event is fired whenever a record is deleted.";
                }, {
                    readonly type: "task.created";
                    readonly summary: "This event is fired whenever a task is created.";
                }, {
                    readonly type: "task.updated";
                    readonly summary: "This event is fired whenever a task is updated (e.g. the assignees or deadline are changed).";
                }, {
                    readonly type: "task.deleted";
                    readonly summary: "This event is fired whenever a task is deleted.";
                }, {
                    readonly type: "workspace-member.created";
                    readonly summary: "This event is fired whenever a workspace member is added to the workspace.";
                }];
            };
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with Attio";
                readonly permissions: "What the signed-in person can see and do in Attio, as their own Attio permissions allow. This sign-in works on the MCP server only.";
                readonly discover: "https://mcp.attio.com/mcp";
            };
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Attio API key";
                readonly permissions: "Whatever the scopes chosen when the key was created allow, in the one Attio workspace the key belongs to. This key works on the API only.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "Generate one in the developer settings of your Attio workspace and give it the scopes the agent needs, including webhook read-write if webhooks are to be created through the API.";
                }];
            };
            readonly app: {
                readonly type: "oauth";
                readonly label: "Sign in with your Attio app";
                readonly permissions: "What the scopes chosen for your app allow, in the workspace that approves it. This sign-in works on the API only.";
                readonly authorization_url: "https://app.attio.com/authorize";
                readonly token_url: "https://app.attio.com/oauth/token";
                readonly scopes: readonly ["user_management:read", "record_permission:read-write", "object_configuration:read", "list_entry:read-write", "list_configuration:read", "comment:read-write", "task:read-write", "note:read-write", "webhook:read-write"];
                readonly client: {
                    readonly setup: readonly ["Open the developer console at https://build.attio.com and choose New app in the sidebar.", "Enter a name and a slug for the app, then create it.", "On the OAuth tab, turn on OAuth 2.0.", "Add this address as a redirect URI on the OAuth tab: {redirect_url}", "On the Scopes tab, choose the scopes listed for this sign-in.", "Copy the client ID and client secret from the OAuth tab into the boxes below."];
                };
            };
            readonly signing_secret: {
                readonly type: "secret";
                readonly label: "Webhook signing secret";
                readonly permissions: "Proves an event came from Attio. Grants no access to Attio.";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "Webhook secret";
                    readonly secret: true;
                    readonly help: "Shown in the developer settings page and in the response when the webhook is created.";
                }];
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://attio.com/llms.txt", "https://attio.com/brand", "https://attio.com/pricing.md", "https://status.attio.com/", "https://docs.attio.com/docs/overview.md"];
            };
            readonly mcp: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://docs.attio.com/mcp/overview.md"];
            };
            readonly api: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://docs.attio.com/rest-api/endpoint-reference/openapi.md", "https://api.attio.com/openapi/api", "https://docs.attio.com/rest-api/endpoint-reference/meta/identify.md", "https://docs.attio.com/rest-api/guides/authentication.md"];
            };
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://docs.attio.com/rest-api/tutorials/connect-an-app-through-oauth.md", "https://docs.attio.com/rest-api/guides/authentication.md", "https://api.attio.com/openapi/api"];
            };
            readonly events: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://docs.attio.com/rest-api/guides/webhooks.md", "https://docs.attio.com/rest-api/endpoint-reference/webhooks/create-a-webhook.md", "https://api.attio.com/openapi/webhooks", "https://docs.attio.com/rest-api/endpoint-reference/webhooks/delete-a-webhook.md"];
            };
        };
    };
};
export default _default;
