declare const _default: {
    readonly format: 1;
    readonly id: "pagerduty";
    readonly name: "PagerDuty";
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
                }];
                readonly check: {
                    readonly request: "GET /abilities";
                };
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "webhook_secret";
                }];
                readonly setup: readonly ["Create a webhook subscription with PagerDuty's Webhook Subscriptions API (POST /webhook_subscriptions). Give it the event types to send, a filter, and this as the destination URL: {events_url}", "Copy the secret from the creation response into the box below. PagerDuty returns it only there."];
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
                readonly subscribe: {
                    readonly credential: "api_key";
                    readonly request: "POST /webhook_subscriptions";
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
            readonly events: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://docs.pagerduty.com/developer/verifying-webhook-signatures", "https://docs.pagerduty.com/developer/webhooks-overview", "https://raw.githubusercontent.com/PagerDuty/api-schema/main/reference/REST/openapiv3.json"];
            };
        };
    };
};
export default _default;
