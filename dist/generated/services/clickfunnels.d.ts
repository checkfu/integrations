declare const _default: {
    readonly format: 1;
    readonly id: "clickfunnels";
    readonly name: "ClickFunnels";
    readonly surfaces: {
        readonly webhook: {
            readonly setup: "import";
        };
    };
    readonly reference: {
        readonly domain: "myclickfunnels.com";
        readonly categories: readonly ["marketing", "commerce"];
        readonly credentials: {
            readonly token: {
                readonly type: "secret";
                readonly label: "ClickFunnels API access token";
                readonly permissions: "The token must have access to the configured workspace. API registration and removal require webhooks:write.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API access token";
                    readonly secret: true;
                }];
            };
            readonly signing_secret: {
                readonly type: "secret";
                readonly label: "ClickFunnels webhook secret";
                readonly permissions: "Used to verify events from the configured webhook endpoint.";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "Webhook secret";
                    readonly secret: true;
                }];
            };
        };
        readonly settings: readonly [{
            readonly id: "subdomain";
            readonly label: "ClickFunnels team or workspace subdomain";
            readonly help: "Enter the subdomain of the team or workspace you use to access the API.";
            readonly placeholder: "myteam";
            readonly pattern: "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$";
        }, {
            readonly id: "workspace_id";
            readonly label: "Workspace ID";
            readonly help: "Enter the numeric ID for the workspace the token can read.";
            readonly placeholder: "12345";
            readonly pattern: "^[1-9][0-9]{0,15}$";
        }];
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://developers.myclickfunnels.com/reference/getworkspaces";
                readonly base_url: "https://{subdomain}.myclickfunnels.com";
                readonly headers: {
                    readonly "User-Agent": "integrations-client";
                };
                readonly accepts: readonly [{
                    readonly credential: "token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /api/v2/workspaces/{workspace_id}";
                    readonly account: "{id}";
                };
                readonly actions: readonly [{
                    readonly name: "get_workspace";
                    readonly request: "GET /api/v2/workspaces/{workspace_id}";
                    readonly summary: "Read the configured workspace's metadata.";
                }];
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "signing_secret";
                }];
                readonly requires: "A ClickFunnels workspace with an active subscription and permission to configure a V2 outgoing webhook.";
                readonly setup: readonly ["Create a V2 outgoing webhook for the workspace and set its callback to {events_url}.", "Select the event types and copy the signing secret from the endpoint settings or creation receipt.", "Enter the workspace ID that appears in the event envelope."];
                readonly verify: {
                    readonly type: "hmac_sha256";
                    readonly encoding: "hex";
                    readonly header: "X-Webhook-ClickFunnels-Signature";
                    readonly header_format: "{signature}";
                    readonly signed_content: "{timestamp}.{body}";
                    readonly timestamp: {
                        readonly value: "{header.X-Webhook-ClickFunnels-Timestamp}";
                        readonly unit: "s";
                        readonly tolerance_seconds: 600;
                    };
                };
                readonly event_type: "{body.event_type}";
                readonly event_id: "{body.event_id}";
                readonly event_account: "{body.workspace_id}";
                readonly occurred_at: {
                    readonly value: "{body.created_at}";
                    readonly unit: "iso";
                };
                readonly field_formats: {
                    readonly id: "opaque_id";
                    readonly account: "positive_integer";
                };
                readonly types: readonly [{
                    readonly type: "survey_workflow_run.completed";
                    readonly summary: "A completed survey includes the full saved response with answer values, selected labels, and anonymous respondents. Retries retain the event ID.";
                }];
                readonly examples: readonly [{
                    readonly name: "Survey completion signed with the documented Ruby verifier";
                    readonly source: "https://developers.myclickfunnels.com/docs/signature-verification";
                    readonly secret: "test-clickfunnels-endpoint-secret";
                    readonly at: "2026-12-07T00:00:00Z";
                    readonly headers: {
                        readonly "X-Webhook-ClickFunnels-Signature": "7f369cb482ae0635aa915298a5e7c2612513229d24752ce9a15e81060f220c9c";
                        readonly "X-Webhook-ClickFunnels-Timestamp": "1796601600";
                    };
                    readonly body: "{\"event_id\":\"376ecfd6-b609-4cfe-8781-86b713801c1d\",\"event_type\":\"survey_workflow_run.completed\",\"workspace_id\":42,\"subject_id\":1,\"created_at\":\"2026-12-07T00:00:00Z\",\"api_version\":2,\"data\":{\"id\":1}}";
                    readonly expected: {
                        readonly proof: "signature";
                        readonly event: "survey_workflow_run.completed";
                        readonly id: "376ecfd6-b609-4cfe-8781-86b713801c1d";
                        readonly account: "42";
                    };
                }];
                readonly subscribe: {
                    readonly credential: "token";
                    readonly request: "POST /api/v2/workspaces/{workspace_id}/webhooks/outgoing/endpoints";
                    readonly api_headers: readonly ["User-Agent"];
                    readonly account_input: "workspace_id";
                    readonly require_events: true;
                    readonly inputs: readonly [{
                        readonly id: "workspace_id";
                        readonly label: "Workspace ID";
                        readonly pattern: "^[1-9][0-9]{0,15}$";
                    }, {
                        readonly id: "name";
                        readonly label: "Webhook name";
                    }];
                    readonly body: {
                        readonly webhooks_outgoing_endpoint: {
                            readonly url: "{events_url}";
                            readonly name: "{name}";
                            readonly event_type_ids: "{types}";
                        };
                    };
                    readonly secret: {
                        readonly from_response: "{webhook_secret}";
                    };
                    readonly expect: {
                        readonly api_version: 2;
                    };
                    readonly id: "{id}";
                    readonly unsubscribe: "DELETE /api/v2/webhooks/outgoing/endpoints/{subscription_id}";
                    readonly response_callback_url: "url";
                    readonly response_events: "event_type_ids";
                    readonly response_example: {
                        readonly source: "https://developers.myclickfunnels.com/reference/createwebhooksoutgoingendpoints";
                        readonly request_url: "https://receiver.example.test/clickfunnels";
                        readonly request_events: readonly ["survey_workflow_run.completed"];
                        readonly request: {
                            readonly method: "POST";
                            readonly url: "https://exampleteam.myclickfunnels.com/api/v2/workspaces/42/webhooks/outgoing/endpoints";
                            readonly inputs: {
                                readonly workspace_id: "42";
                                readonly name: "Survey workflow";
                            };
                            readonly settings: {
                                readonly subdomain: "exampleteam";
                            };
                            readonly headers: {
                                readonly "User-Agent": "integrations-client";
                            };
                            readonly body: {
                                readonly webhooks_outgoing_endpoint: {
                                    readonly url: "https://receiver.example.test/clickfunnels";
                                    readonly name: "Survey workflow";
                                    readonly event_type_ids: readonly ["survey_workflow_run.completed"];
                                };
                            };
                        };
                        readonly cleanup_request: {
                            readonly method: "DELETE";
                            readonly url: "https://exampleteam.myclickfunnels.com/api/v2/webhooks/outgoing/endpoints/5";
                            readonly headers: {
                                readonly "User-Agent": "integrations-client";
                            };
                        };
                        readonly body: {
                            readonly id: 5;
                            readonly api_version: 2;
                            readonly workspace_id: 42;
                            readonly url: "https://receiver.example.test/clickfunnels";
                            readonly event_type_ids: readonly ["survey_workflow_run.completed"];
                            readonly webhook_secret: "test-clickfunnels-endpoint-secret";
                        };
                    };
                };
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.myclickfunnels.com/docs/authentication", "https://developers.myclickfunnels.com/reference/getworkspaces", "https://developers.myclickfunnels.com/changelog/workspace-scoped-api-keys"];
                readonly quote: "Our security settings require a User-Agent.";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.myclickfunnels.com/docs/signature-verification", "https://developers.myclickfunnels.com/docs/webhook-event-types", "https://developers.myclickfunnels.com/docs/forms"];
                readonly quote: "signature_payload = \"#{timestamp}.#{payload}\"";
            };
            readonly registration: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.myclickfunnels.com/reference/createwebhooksoutgoingendpoints", "https://developers.myclickfunnels.com/reference/removewebhooksoutgoingendpoints"];
                readonly quote: "Signing secret, returned only in this create response.";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.clickfunnels_owner_read";
            readonly detail: "Check a workspace-limited token on a workspace it can access and a different workspace.";
        }, {
            readonly surface: "events";
            readonly needs: "events.clickfunnels_live_subscription";
            readonly detail: "Register and remove a V2 endpoint in an active workspace and verify a genuine signed survey delivery.";
        }];
    };
};
export default _default;
