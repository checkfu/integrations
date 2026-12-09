declare const _default: {
    readonly format: 1;
    readonly id: "incidentio";
    readonly name: "incident.io";
    readonly surfaces: {
        readonly webhook: {
            readonly setup: "import";
            readonly secretPrefixes: readonly ["whsec_"];
        };
    };
    readonly reference: {
        readonly domain: "incident.io";
        readonly categories: readonly ["incident-management"];
        readonly surfaces: {
            readonly mcp: {
                readonly url: "https://mcp.incident.io/mcp";
                readonly registration: "client_id_document";
                readonly accepts: readonly [{
                    readonly credential: "sign_in";
                }, {
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
            };
            readonly api: {
                readonly type: "openapi";
                readonly description: "https://api.incident.io/v1/openapiV3.json";
                readonly document_operations: readonly ["Users_V2_List"];
                readonly base_url: "https://api.incident.io";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /v1/identity";
                    readonly name: "{identity.name}";
                };
            };
            readonly events: {
                readonly by_hand: true;
                readonly accepts: readonly [{
                    readonly credential: "signing_secret";
                }];
                readonly setup: readonly ["In incident.io, open Settings, then Webhooks, and create a webhook endpoint.", "URL: {events_url}", "Copy the endpoint's Signing secret into the box below."];
                readonly verify: {
                    readonly type: "standard_webhooks";
                    readonly tolerance_seconds: "host";
                };
                readonly event_type: "{body.event_type}";
                readonly event_id: "{header.webhook-id}";
                readonly deliveries_repeat: true;
                readonly examples: readonly [{
                    readonly name: "Private incident example signed with the documented Svix transport";
                    readonly source: "https://docs.incident.io/openapi/webhooks.json";
                    readonly at: "2026-01-27T15:30:00.000Z";
                    readonly secret: "whsec_BwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwc=";
                    readonly headers: {
                        readonly "webhook-id": "msg_incident_fixture";
                        readonly "webhook-timestamp": "1769527800";
                        readonly "webhook-signature": "v1,a0nbc/xD0t32P6wa1376pBw3+6ttJ2edbTPDXco2JRE=";
                    };
                    readonly body: "{\"event_type\":\"private_incident.incident_created_v2\",\"private_incident.incident_created_v2\":{\"id\":\"abc123\"}}";
                    readonly expected: {
                        readonly proof: "signature";
                        readonly event: "private_incident.incident_created_v2";
                        readonly id: "msg_incident_fixture";
                        readonly account: null;
                    };
                }];
                readonly types: readonly [{
                    readonly type: "public_incident.incident_created_v2";
                    readonly summary: "A public incident is created.";
                }, {
                    readonly type: "public_incident.incident_updated_v2";
                    readonly summary: "A public incident is updated.";
                }, {
                    readonly type: "public_incident.incident_status_updated_v2";
                    readonly summary: "The status of a public incident changes.";
                }, {
                    readonly type: "public_incident.follow_up_created_v1";
                    readonly summary: "A follow-up is created on a public incident (version 1 payload).";
                }, {
                    readonly type: "public_incident.follow_up_updated_v1";
                    readonly summary: "A follow-up on a public incident is updated (version 1 payload).";
                }, {
                    readonly type: "public_incident.follow_up_created_v2";
                    readonly summary: "A follow-up is created on a public incident (version 2 payload).";
                }, {
                    readonly type: "public_incident.follow_up_updated_v2";
                    readonly summary: "A follow-up on a public incident is updated (version 2 payload).";
                }, {
                    readonly type: "public_incident.action_created_v1";
                    readonly summary: "An action is created on a public incident.";
                }, {
                    readonly type: "public_incident.action_updated_v1";
                    readonly summary: "An action on a public incident is updated.";
                }, {
                    readonly type: "public_incident.postmortem_document_status_updated_v1";
                    readonly summary: "The status of a public incident's post-mortem document changes.";
                }, {
                    readonly type: "private_incident.incident_created_v2";
                    readonly summary: "A private incident is created; only the resource ID is sent.";
                }, {
                    readonly type: "private_incident.incident_updated_v2";
                    readonly summary: "A private incident is updated; only the resource ID is sent.";
                }, {
                    readonly type: "private_incident.follow_up_created_v1";
                    readonly summary: "A follow-up is created on a private incident (version 1 payload); only the resource ID is sent.";
                }, {
                    readonly type: "private_incident.follow_up_updated_v1";
                    readonly summary: "A follow-up on a private incident is updated (version 1 payload); only the resource ID is sent.";
                }, {
                    readonly type: "private_incident.follow_up_created_v2";
                    readonly summary: "A follow-up is created on a private incident (version 2 payload); only the resource ID is sent.";
                }, {
                    readonly type: "private_incident.follow_up_updated_v2";
                    readonly summary: "A follow-up on a private incident is updated (version 2 payload); only the resource ID is sent.";
                }, {
                    readonly type: "private_incident.action_created_v1";
                    readonly summary: "An action is created on a private incident; only the resource ID is sent.";
                }, {
                    readonly type: "private_incident.action_updated_v1";
                    readonly summary: "An action on a private incident is updated; only the resource ID is sent.";
                }, {
                    readonly type: "private_incident.membership_granted_v1";
                    readonly summary: "A user is granted access to a private incident; the payload carries the actor, incident and user IDs.";
                }, {
                    readonly type: "private_incident.membership_revoked_v1";
                    readonly summary: "A user's access to a private incident is revoked; the payload carries the actor, incident and user IDs.";
                }, {
                    readonly type: "private_incident.postmortem_document_status_updated_v1";
                    readonly summary: "The status of a private incident's post-mortem document changes; only the resource ID is sent.";
                }, {
                    readonly type: "public_alert.alert_created_v1";
                    readonly summary: "A public alert is created.";
                }, {
                    readonly type: "public_alert.alert_resolved_v1";
                    readonly summary: "A public alert is resolved.";
                }, {
                    readonly type: "private_alert.alert_created_v1";
                    readonly summary: "A private alert is created; only the resource ID is sent.";
                }, {
                    readonly type: "private_alert.alert_resolved_v1";
                    readonly summary: "A private alert is resolved; only the resource ID is sent.";
                }, {
                    readonly type: "public_escalation.escalation_created_v1";
                    readonly summary: "A public escalation is created.";
                }, {
                    readonly type: "public_escalation.escalation_status_updated_v1";
                    readonly summary: "The status of a public escalation changes.";
                }, {
                    readonly type: "private_escalation.escalation_created_v1";
                    readonly summary: "A private escalation is created; only the resource ID is sent.";
                }, {
                    readonly type: "private_escalation.escalation_status_updated_v1";
                    readonly summary: "The status of a private escalation changes; only the resource ID is sent.";
                }, {
                    readonly type: "schedule.created_v1";
                    readonly summary: "A schedule is created.";
                }, {
                    readonly type: "schedule.updated_v1";
                    readonly summary: "A schedule is updated.";
                }, {
                    readonly type: "schedule.deleted_v1";
                    readonly summary: "A schedule is deleted.";
                }, {
                    readonly type: "schedule.shift_change_v1";
                    readonly summary: "A schedule's on-call shift changes.";
                }, {
                    readonly type: "status_page_incident.update_shared_v1";
                    readonly summary: "An update to a status page incident is shared.";
                }];
            };
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with incident.io";
                readonly permissions: "What the signed-in person can see and do in incident.io. Actions are attributed to that person's own user. The connection lasts 28 days, then must be approved again.";
                readonly discover: "https://mcp.incident.io/mcp";
            };
            readonly api_key: {
                readonly type: "secret";
                readonly label: "API key";
                readonly permissions: "What the key was given when it was created in incident.io: permissions are chosen at creation and cannot be changed later. The key acts as a service actor and works until it is deleted.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "Create one under Settings, then API keys, in incident.io. The token is shown only once.";
                }];
            };
            readonly signing_secret: {
                readonly type: "secret";
                readonly label: "Webhook signing secret";
                readonly permissions: "Proves an event came from incident.io. Grants no access to incident.io.";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "Signing secret";
                    readonly secret: true;
                    readonly placeholder: "whsec_...";
                    readonly help: "The Signing secret of the webhook endpoint, in Settings, then Webhooks, in incident.io.";
                }];
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://incident.io/brand", "https://incident.io/", "https://docs.incident.io/index.md", "https://docs.incident.io/api-reference/introduction.md", "https://status.incident.io/", "https://incident.io/pricing", "https://incident.io/changelog", "https://incident.io/legal/terms"];
            };
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://docs.incident.io/ai/remote-mcp", "https://docs.incident.io/api-reference/introduction.md"];
            };
            readonly mcp: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://docs.incident.io/ai/remote-mcp"];
            };
            readonly api: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://docs.incident.io/api-reference/introduction.md", "https://docs.incident.io/openapi/tags/utilities-v1.json"];
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.incident.io/integrations/webhooks", "https://docs.incident.io/api-reference/webhooks", "https://docs.svix.com/receiving/verifying-payloads/how-manual", "https://docs.incident.io/openapi/webhooks.json"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "events";
            readonly needs: "events.incidentio_owner_signed_delivery";
            readonly detail: "The vendor's private incident example is signed offline through the documented Svix transport. Live delivery and an authenticated webhook registration and removal lifecycle remain unverified.";
        }];
    };
};
export default _default;
