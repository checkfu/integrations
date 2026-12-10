declare const _default: {
    readonly format: 1;
    readonly id: "pagerduty";
    readonly name: "PagerDuty";
    readonly surfaces: {
        readonly webhook: {
            readonly setup: "import";
        };
    };
    readonly reference: {
        readonly domain: "pagerduty.com";
        readonly categories: readonly ["incident-management"];
        readonly surfaces: {
            readonly mcp: {
                readonly url: "https://mcp.{host}/mcp";
                readonly accepts: readonly [{
                    readonly credential: "sign_in";
                }];
            };
            readonly api: {
                readonly type: "openapi";
                readonly description: "https://raw.githubusercontent.com/PagerDuty/api-schema/main/reference/REST/openapiv3.json";
                readonly document_operations: readonly ["listTags"];
                readonly base_url: "https://api.{host}";
                readonly headers: {
                    readonly Accept: "application/vnd.pagerduty+json;version=2";
                };
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Token token={token}";
                    };
                }, {
                    readonly credential: "incident_read_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Token token={token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /abilities";
                };
            };
            readonly poll: readonly [{
                readonly id: "new_incidents";
                readonly summary: "Read newly created incidents visible to the connected PagerDuty account key.";
                readonly credential: "incident_read_key";
                readonly request: "GET /incidents";
                readonly query: {
                    readonly sort_by: "created_at:asc,incident_number:asc";
                    readonly time_zone: "UTC";
                    readonly limit: 25;
                };
                readonly page_size_parameter: "limit";
                readonly items: "incidents";
                readonly item_id: "id";
                readonly occurred_at: {
                    readonly value: "created_at";
                    readonly unit: "iso";
                };
                readonly cursor: {
                    readonly kind: "window_offset";
                    readonly parameter: "since";
                    readonly end_parameter: "until";
                    readonly page_parameter: "offset";
                    readonly precision_ms: 1000;
                    readonly max_seconds: 3600;
                    readonly max_records: 10000;
                    readonly offset_field: "offset";
                    readonly limit_field: "limit";
                    readonly more_field: "more";
                    readonly ordinal_field: "incident_number";
                };
                readonly examples: readonly [{
                    readonly source: "https://docs.pagerduty.com/developer/api/reference/rest/incidents/list-incidents";
                    readonly inputs: {};
                    readonly settings: {
                        readonly host: "pagerduty.com";
                    };
                    readonly host: "api.pagerduty.com";
                    readonly request: {
                        readonly url: "https://api.pagerduty.com/incidents?sort_by=created_at%3Aasc%2Cincident_number%3Aasc&time_zone=UTC&limit=1&since=2015-10-06T21%3A30%3A41.000Z&until=2015-10-06T21%3A30%3A42.000Z&offset=0";
                        readonly headers: {
                            readonly accept: "application/vnd.pagerduty+json;version=2";
                        };
                    };
                    readonly start: "2015-10-06T21:30:42Z";
                    readonly max_page_size: 1;
                    readonly body: {
                        readonly incidents: readonly [{
                            readonly id: "PT4KHLK";
                            readonly type: "incident";
                            readonly incident_number: 1234;
                            readonly created_at: "2015-10-06T21:30:42Z";
                        }];
                        readonly limit: 1;
                        readonly offset: 0;
                        readonly more: true;
                    };
                }];
            }];
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "webhook_secret";
                }];
                readonly requires: "An account owner or admin can configure an account-level subscription. Managers can configure subscriptions for their permitted services or teams.";
                readonly setup: readonly ["Create a webhook subscription with PagerDuty's Webhook Subscriptions API (POST /webhook_subscriptions). Give it the event types to send, a filter, and this as the destination URL: {events_url}", "Copy the unique signing secret into the box below. PagerDuty shows it in the creation response or the dashboard confirmation."];
                readonly verify: {
                    readonly type: "hmac_sha256";
                    readonly encoding: "hex";
                    readonly header: "X-PagerDuty-Signature";
                    readonly header_format: "v1={signature}";
                    readonly header_separator: ",";
                    readonly signed_content: "{body}";
                };
                readonly occurred_at: {
                    readonly value: "{body.event.occurred_at}";
                    readonly unit: "iso";
                };
                readonly event_type: "{body.event.event_type}";
                readonly event_id: "{body.event.id}";
                readonly examples: readonly [{
                    readonly name: "V3 incident update with two rotation candidates";
                    readonly source: "https://docs.pagerduty.com/developer/verifying-webhook-signatures";
                    readonly at: "2026-12-08T03:00:00Z";
                    readonly secret: "fixture-pagerduty-signing-secret";
                    readonly headers: {
                        readonly "X-PagerDuty-Signature": "v1=8ee515187e8ae34aaed32c3c363d1e9706e84d5f735d4548d92057df4e649de3,v1=534177e16e72fec3730a08457da99ab1b12c77d34fe53844cb5af6e78cb91e76";
                    };
                    readonly body: "{\"event\":{\"id\":\"fixture-pagerduty-event\",\"event_type\":\"incident.priority_updated\",\"resource_type\":\"incident\",\"occurred_at\":\"2026-12-08T03:00:00Z\",\"agent\":null,\"client\":null,\"data\":{\"id\":\"PTEST01\",\"type\":\"incident\",\"status\":\"triggered\"}}}";
                    readonly expected: {
                        readonly proof: "signature";
                        readonly event: "incident.priority_updated";
                        readonly id: "fixture-pagerduty-event";
                        readonly account: null;
                    };
                }];
                readonly subscribe: {
                    readonly credential: "api_key";
                    readonly request: "POST /webhook_subscriptions";
                    readonly api_headers: readonly ["Accept"];
                    readonly require_events: true;
                    readonly body: {
                        readonly webhook_subscription: {
                            readonly type: "webhook_subscription";
                            readonly delivery_method: {
                                readonly type: "http_delivery_method";
                                readonly url: "{events_url}";
                            };
                            readonly events: "{types}";
                            readonly filter: {
                                readonly type: "account_reference";
                            };
                        };
                    };
                    readonly secret: {
                        readonly from_response: "{webhook_subscription.delivery_method.secret}";
                    };
                    readonly id: "{webhook_subscription.id}";
                    readonly unsubscribe: "DELETE /webhook_subscriptions/{subscription_id}";
                    readonly expect: {
                        readonly "webhook_subscription.active": true;
                        readonly "webhook_subscription.delivery_method.type": "http_delivery_method";
                    };
                    readonly response_callback_url: "webhook_subscription.delivery_method.url";
                    readonly response_events: "webhook_subscription.events";
                    readonly response_example: {
                        readonly source: "https://docs.pagerduty.com/developer/api/reference/rest/webhooks/create-webhook-subscription";
                        readonly request_url: "https://example.com/webhooks";
                        readonly request_events: readonly ["incident.acknowledged"];
                        readonly request: {
                            readonly method: "POST";
                            readonly url: "https://api.pagerduty.com/webhook_subscriptions";
                            readonly settings: {
                                readonly host: "pagerduty.com";
                            };
                            readonly headers: {
                                readonly Accept: "application/vnd.pagerduty+json;version=2";
                            };
                            readonly body: {
                                readonly webhook_subscription: {
                                    readonly type: "webhook_subscription";
                                    readonly delivery_method: {
                                        readonly type: "http_delivery_method";
                                        readonly url: "https://example.com/webhooks";
                                    };
                                    readonly events: readonly ["incident.acknowledged"];
                                    readonly filter: {
                                        readonly type: "account_reference";
                                    };
                                };
                            };
                        };
                        readonly cleanup_request: {
                            readonly method: "DELETE";
                            readonly url: "https://api.pagerduty.com/webhook_subscriptions/PY1OL64";
                            readonly headers: {
                                readonly Accept: "application/vnd.pagerduty+json;version=2";
                            };
                        };
                        readonly body: {
                            readonly webhook_subscription: {
                                readonly id: "PY1OL64";
                                readonly type: "webhook_subscription";
                                readonly active: true;
                                readonly events: readonly ["incident.acknowledged"];
                                readonly delivery_method: {
                                    readonly type: "http_delivery_method";
                                    readonly url: "https://example.com/webhooks";
                                    readonly secret: "fixture-one-time-signing-secret";
                                };
                            };
                        };
                    };
                };
                readonly types: readonly [{
                    readonly type: "incident.acknowledged";
                    readonly summary: "Sent when an incident is acknowledged.";
                }, {
                    readonly type: "incident.annotated";
                    readonly summary: "Sent when a note is added to an incident.";
                }, {
                    readonly type: "incident.conference_bridge.updated";
                    readonly summary: "Sent when an incident's conference bridge number and/or conference bridge url is updated.";
                }, {
                    readonly type: "incident.custom_field_values.updated";
                    readonly summary: "Sent when an incident's custom fields values are updated.";
                }, {
                    readonly type: "incident.delegated";
                    readonly summary: "Sent when an incident has been reassigned to another escalation policy.";
                }, {
                    readonly type: "incident.escalated";
                    readonly summary: "Sent when an incident has been escalated to another user in the same escalation level.";
                }, {
                    readonly type: "incident.incident_type.changed";
                    readonly summary: "Sent when an incident has changed its incident type.";
                }, {
                    readonly type: "incident.priority_updated";
                    readonly summary: "Sent when the priority of an incident has changed.";
                }, {
                    readonly type: "incident.reassigned";
                    readonly summary: "Sent when an incident has been reassigned to another user.";
                }, {
                    readonly type: "incident.reopened";
                    readonly summary: "Sent when an incident is reopened.";
                }, {
                    readonly type: "incident.resolved";
                    readonly summary: "Sent when an incident is resolved.";
                }, {
                    readonly type: "incident.responder.added";
                    readonly summary: "Sent when a responder has been added to an incident.";
                }, {
                    readonly type: "incident.responder.replied";
                    readonly summary: "Sent when a responder replies to a request.";
                }, {
                    readonly type: "incident.role.assigned";
                    readonly summary: "Sent when an incident role is assigned or unassigned.";
                }, {
                    readonly type: "incident.service_updated";
                    readonly summary: "Sent when the service of an incident has changed.";
                }, {
                    readonly type: "incident.status_update_published";
                    readonly summary: "Sent when a status update is added to an incident.";
                }, {
                    readonly type: "incident.task.completed";
                    readonly summary: "Sent when an incident task is completed.";
                }, {
                    readonly type: "incident.task.created";
                    readonly summary: "Sent when an incident task is created.";
                }, {
                    readonly type: "incident.task.updated";
                    readonly summary: "Sent when an incident task is updated.";
                }, {
                    readonly type: "incident.triggered";
                    readonly summary: "Sent when an incident is newly created/triggered.";
                }, {
                    readonly type: "incident.unacknowledged";
                    readonly summary: "Sent when an incident is unacknowledged.";
                }, {
                    readonly type: "incident.action_invocation.created";
                    readonly summary: "Sent when an incident action invocation is created.";
                }, {
                    readonly type: "incident.action_invocation.terminated";
                    readonly summary: "Sent when an incident action invocation is terminated.";
                }, {
                    readonly type: "incident.action_invocation.updated";
                    readonly summary: "Sent when an incident action invocation is updated.";
                }, {
                    readonly type: "incident.workflow.started";
                    readonly summary: "Sent when an incident workflow starts.";
                }, {
                    readonly type: "incident.workflow.completed";
                    readonly summary: "Sent when an incident workflow completes.";
                }, {
                    readonly type: "scribe.summary.created";
                    readonly summary: "Sent when Scribe Agent generates (or fails to generate) a meeting summary. Available only for account_reference webhooks.";
                }, {
                    readonly type: "service.created";
                    readonly summary: "Sent when a service is created.";
                }, {
                    readonly type: "service.custom_field_values.updated";
                    readonly summary: "Sent when a service's custom fields values are updated.";
                }, {
                    readonly type: "service.deleted";
                    readonly summary: "Sent when a service is deleted.";
                }, {
                    readonly type: "service.updated";
                    readonly summary: "Sent when a service is updated.";
                }];
            };
        };
        readonly settings: readonly [{
            readonly id: "host";
            readonly label: "PagerDuty service region";
            readonly placeholder: "pagerduty.com";
            readonly pattern: "^(?:eu\\.)?pagerduty\\.com$";
            readonly help: "Enter pagerduty.com if your PagerDuty account is in the US service region, or eu.pagerduty.com if it is in the EU service region. EU-based accounts have eu in their web address, such as your-subdomain.eu.pagerduty.com.";
            readonly host: {
                readonly suffixes: readonly ["pagerduty.com", "eu.pagerduty.com"];
            };
        }];
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with PagerDuty";
                readonly permissions: "Whatever the PagerDuty user who signs in can do: PagerDuty says agents act with the permissions of that user. Scopes are those of the OAuth app registered in PagerDuty. This sign-in works on the MCP server only.";
                readonly discover: "https://mcp.{host}/mcp";
                readonly registration: "pre_registered";
                readonly client: {
                    readonly setup: readonly ["Register an OAuth app in PagerDuty, following PagerDuty's OAuth Functionality page.", "Add this redirect URL to the app: {redirect_url}", "Choose the scopes the agent needs. To use the ai-agents tool group, include pd_advance.write (Scoped OAuth), or enable write access (Classic User OAuth).", "Copy the app's client ID and client secret into the boxes below."];
                };
            };
            readonly api_key: {
                readonly type: "secret";
                readonly label: "REST API key";
                readonly permissions: "An account API token has access to all of the data on the account, read-only or full access as chosen when it was created; only an account administrator can create one. A user API token has access to everything its user has access to. This key works on the API only.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "REST API key";
                    readonly secret: true;
                    readonly help: "In PagerDuty, create an API key with the access the agent needs. A user-level key acts as that user; an account-level key is tied to the account and can be read-only.";
                }];
            };
            readonly incident_read_key: {
                readonly type: "secret";
                readonly label: "PagerDuty read-only account REST API key";
                readonly permissions: "An account key created with Read-only API Key can read data across the PagerDuty account via GET requests. The poll reads new incident records, which can include incident details and linked user, service, and team IDs.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Read-only REST API key";
                    readonly secret: true;
                    readonly help: "An admin or account owner can create a dedicated general access API key in Integrations, Developer Tools, API Access Keys. Check Read-only API Key and copy the key for the intended region.";
                }];
            };
            readonly webhook_secret: {
                readonly type: "secret";
                readonly label: "Webhook subscription secret";
                readonly permissions: "Proves a delivery came from PagerDuty. Grants no access to PagerDuty.";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "Signing secret";
                    readonly secret: true;
                    readonly help: "PagerDuty generates it when the webhook subscription is created and returns it only in the creation response.";
                }];
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://www.pagerduty.com/", "https://www.pagerduty.com/newsroom/", "https://www.pagerduty.com/pricing/", "https://www.pagerduty.com/legal/", "https://www.pagerduty.com/terms-of-service/", "https://docs.pagerduty.com/developer"];
            };
            readonly mcp: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://docs.pagerduty.com/ai-automation/advance/pagerduty-mcp-server"];
            };
            readonly api: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://raw.githubusercontent.com/PagerDuty/api-schema/main/reference/REST/openapiv3.json", "https://docs.pagerduty.com/developer/authentication", "https://docs.pagerduty.com/get-started/service-regions"];
            };
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://docs.pagerduty.com/developer/authentication", "https://docs.pagerduty.com/developer/oauth-functionality.md"];
            };
            readonly poll: {
                readonly read: "2026-12-07";
                readonly quote: "A maximum of two fields can be included, separated by a comma.";
                readonly from: readonly ["https://docs.pagerduty.com/developer/api/reference/rest/incidents/list-incidents", "https://docs.pagerduty.com/developer/pagination", "https://docs.pagerduty.com/workflow-actions/pagerduty-incident-management/create-an-incident", "https://docs.pagerduty.com/incident-management/incidents/navigate-incidents-page"];
            };
            readonly poll_key: {
                readonly read: "2026-12-07";
                readonly quote: "Optionally, check Read-only API Key to restrict the key to `GET` calls only.";
                readonly from: readonly ["https://docs.pagerduty.com/account-admin/api-access-keys", "https://docs.pagerduty.com/developer/authentication", "https://docs.pagerduty.com/get-started/service-regions"];
            };
            readonly events: {
                readonly read: "2026-12-08";
                readonly quote: "requires the unaltered raw body of the request";
                readonly from: readonly ["https://docs.pagerduty.com/developer/verifying-webhook-signatures", "https://docs.pagerduty.com/developer/webhooks-overview", "https://docs.pagerduty.com/integrations/webhooks", "https://github.com/PagerDuty/terraform-provider-pagerduty/blob/960ed279bba2b96608bd04e9abedc140c98e782b/pagerduty/resource_pagerduty_webhook_subscription.go#L134-L155", "https://github.com/PagerDuty/terraform-provider-pagerduty/blob/960ed279bba2b96608bd04e9abedc140c98e782b/website/docs/r/webhook_subscription.html.markdown", "https://raw.githubusercontent.com/PagerDuty/api-schema/main/reference/REST/openapiv3.json"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "events";
            readonly needs: "events.pagerduty_scoped_delivery";
            readonly detail: "Verify a live create response with its one-time subscription secret, then check delivery, rotation, and deletion with an authorized account.";
        }, {
            readonly surface: "poll";
            readonly needs: "poll.pagerduty_owner_replay";
            readonly detail: "The published receipt qualifies ascending creation polling. An authenticated multi-page replay and snapshot consistency across concurrent account visibility changes remain unverified. A window with more than 10,000 records stops at the vendor limit and needs reconciliation.";
        }];
    };
};
export default _default;
