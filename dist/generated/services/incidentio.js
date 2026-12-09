export default {
    "format": 1,
    "id": "incidentio",
    "name": "incident.io",
    "surfaces": {
        "webhook": {
            "setup": "import",
            "secretPrefixes": [
                "whsec_"
            ]
        }
    },
    "reference": {
        "domain": "incident.io",
        "categories": [
            "incident-management"
        ],
        "surfaces": {
            "mcp": {
                "url": "https://mcp.incident.io/mcp",
                "registration": "client_id_document",
                "accepts": [
                    {
                        "credential": "sign_in"
                    },
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ]
            },
            "api": {
                "type": "openapi",
                "description": "https://api.incident.io/v1/openapiV3.json",
                "document_operations": [
                    "Users_V2_List"
                ],
                "base_url": "https://api.incident.io",
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /v1/identity",
                    "name": "{identity.name}"
                }
            },
            "events": {
                "by_hand": true,
                "accepts": [
                    {
                        "credential": "signing_secret"
                    }
                ],
                "setup": [
                    "In incident.io, open Settings, then Webhooks, and create a webhook endpoint.",
                    "URL: {events_url}",
                    "Copy the endpoint's Signing secret into the box below."
                ],
                "verify": {
                    "type": "standard_webhooks",
                    "tolerance_seconds": "host"
                },
                "event_type": "{body.event_type}",
                "event_id": "{header.webhook-id}",
                "deliveries_repeat": true,
                "examples": [
                    {
                        "name": "Private incident example signed with the documented Svix transport",
                        "source": "https://docs.incident.io/openapi/webhooks.json",
                        "at": "2026-01-27T15:30:00.000Z",
                        "secret": "whsec_BwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwc=",
                        "headers": {
                            "webhook-id": "msg_incident_fixture",
                            "webhook-timestamp": "1769527800",
                            "webhook-signature": "v1,a0nbc/xD0t32P6wa1376pBw3+6ttJ2edbTPDXco2JRE="
                        },
                        "body": "{\"event_type\":\"private_incident.incident_created_v2\",\"private_incident.incident_created_v2\":{\"id\":\"abc123\"}}",
                        "expected": {
                            "proof": "signature",
                            "event": "private_incident.incident_created_v2",
                            "id": "msg_incident_fixture",
                            "account": null
                        }
                    }
                ],
                "types": [
                    {
                        "type": "public_incident.incident_created_v2",
                        "summary": "A public incident is created."
                    },
                    {
                        "type": "public_incident.incident_updated_v2",
                        "summary": "A public incident is updated."
                    },
                    {
                        "type": "public_incident.incident_status_updated_v2",
                        "summary": "The status of a public incident changes."
                    },
                    {
                        "type": "public_incident.follow_up_created_v1",
                        "summary": "A follow-up is created on a public incident (version 1 payload)."
                    },
                    {
                        "type": "public_incident.follow_up_updated_v1",
                        "summary": "A follow-up on a public incident is updated (version 1 payload)."
                    },
                    {
                        "type": "public_incident.follow_up_created_v2",
                        "summary": "A follow-up is created on a public incident (version 2 payload)."
                    },
                    {
                        "type": "public_incident.follow_up_updated_v2",
                        "summary": "A follow-up on a public incident is updated (version 2 payload)."
                    },
                    {
                        "type": "public_incident.action_created_v1",
                        "summary": "An action is created on a public incident."
                    },
                    {
                        "type": "public_incident.action_updated_v1",
                        "summary": "An action on a public incident is updated."
                    },
                    {
                        "type": "public_incident.postmortem_document_status_updated_v1",
                        "summary": "The status of a public incident's post-mortem document changes."
                    },
                    {
                        "type": "private_incident.incident_created_v2",
                        "summary": "A private incident is created; only the resource ID is sent."
                    },
                    {
                        "type": "private_incident.incident_updated_v2",
                        "summary": "A private incident is updated; only the resource ID is sent."
                    },
                    {
                        "type": "private_incident.follow_up_created_v1",
                        "summary": "A follow-up is created on a private incident (version 1 payload); only the resource ID is sent."
                    },
                    {
                        "type": "private_incident.follow_up_updated_v1",
                        "summary": "A follow-up on a private incident is updated (version 1 payload); only the resource ID is sent."
                    },
                    {
                        "type": "private_incident.follow_up_created_v2",
                        "summary": "A follow-up is created on a private incident (version 2 payload); only the resource ID is sent."
                    },
                    {
                        "type": "private_incident.follow_up_updated_v2",
                        "summary": "A follow-up on a private incident is updated (version 2 payload); only the resource ID is sent."
                    },
                    {
                        "type": "private_incident.action_created_v1",
                        "summary": "An action is created on a private incident; only the resource ID is sent."
                    },
                    {
                        "type": "private_incident.action_updated_v1",
                        "summary": "An action on a private incident is updated; only the resource ID is sent."
                    },
                    {
                        "type": "private_incident.membership_granted_v1",
                        "summary": "A user is granted access to a private incident; the payload carries the actor, incident and user IDs."
                    },
                    {
                        "type": "private_incident.membership_revoked_v1",
                        "summary": "A user's access to a private incident is revoked; the payload carries the actor, incident and user IDs."
                    },
                    {
                        "type": "private_incident.postmortem_document_status_updated_v1",
                        "summary": "The status of a private incident's post-mortem document changes; only the resource ID is sent."
                    },
                    {
                        "type": "public_alert.alert_created_v1",
                        "summary": "A public alert is created."
                    },
                    {
                        "type": "public_alert.alert_resolved_v1",
                        "summary": "A public alert is resolved."
                    },
                    {
                        "type": "private_alert.alert_created_v1",
                        "summary": "A private alert is created; only the resource ID is sent."
                    },
                    {
                        "type": "private_alert.alert_resolved_v1",
                        "summary": "A private alert is resolved; only the resource ID is sent."
                    },
                    {
                        "type": "public_escalation.escalation_created_v1",
                        "summary": "A public escalation is created."
                    },
                    {
                        "type": "public_escalation.escalation_status_updated_v1",
                        "summary": "The status of a public escalation changes."
                    },
                    {
                        "type": "private_escalation.escalation_created_v1",
                        "summary": "A private escalation is created; only the resource ID is sent."
                    },
                    {
                        "type": "private_escalation.escalation_status_updated_v1",
                        "summary": "The status of a private escalation changes; only the resource ID is sent."
                    },
                    {
                        "type": "schedule.created_v1",
                        "summary": "A schedule is created."
                    },
                    {
                        "type": "schedule.updated_v1",
                        "summary": "A schedule is updated."
                    },
                    {
                        "type": "schedule.deleted_v1",
                        "summary": "A schedule is deleted."
                    },
                    {
                        "type": "schedule.shift_change_v1",
                        "summary": "A schedule's on-call shift changes."
                    },
                    {
                        "type": "status_page_incident.update_shared_v1",
                        "summary": "An update to a status page incident is shared."
                    }
                ]
            }
        },
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with incident.io",
                "permissions": "What the signed-in person can see and do in incident.io. Actions are attributed to that person's own user. The connection lasts 28 days, then must be approved again.",
                "discover": "https://mcp.incident.io/mcp"
            },
            "api_key": {
                "type": "secret",
                "label": "API key",
                "permissions": "What the key was given when it was created in incident.io: permissions are chosen at creation and cannot be changed later. The key acts as a service actor and works until it is deleted.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API key",
                        "secret": true,
                        "help": "Create one under Settings, then API keys, in incident.io. The token is shown only once."
                    }
                ]
            },
            "signing_secret": {
                "type": "secret",
                "label": "Webhook signing secret",
                "permissions": "Proves an event came from incident.io. Grants no access to incident.io.",
                "fields": [
                    {
                        "id": "secret",
                        "label": "Signing secret",
                        "secret": true,
                        "placeholder": "whsec_...",
                        "help": "The Signing secret of the webhook endpoint, in Settings, then Webhooks, in incident.io."
                    }
                ]
            }
        },
        "sources": {
            "brand": {
                "read": "2026-11-29",
                "from": [
                    "https://incident.io/brand",
                    "https://incident.io/",
                    "https://docs.incident.io/index.md",
                    "https://docs.incident.io/api-reference/introduction.md",
                    "https://status.incident.io/",
                    "https://incident.io/pricing",
                    "https://incident.io/changelog",
                    "https://incident.io/legal/terms"
                ]
            },
            "credentials": {
                "read": "2026-11-29",
                "from": [
                    "https://docs.incident.io/ai/remote-mcp",
                    "https://docs.incident.io/api-reference/introduction.md"
                ]
            },
            "mcp": {
                "read": "2026-11-29",
                "from": [
                    "https://docs.incident.io/ai/remote-mcp"
                ]
            },
            "api": {
                "read": "2026-11-29",
                "from": [
                    "https://docs.incident.io/api-reference/introduction.md",
                    "https://docs.incident.io/openapi/tags/utilities-v1.json"
                ]
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.incident.io/integrations/webhooks",
                    "https://docs.incident.io/api-reference/webhooks",
                    "https://docs.svix.com/receiving/verifying-payloads/how-manual",
                    "https://docs.incident.io/openapi/webhooks.json"
                ]
            }
        },
        "gaps": [
            {
                "surface": "events",
                "needs": "events.incidentio_owner_signed_delivery",
                "detail": "The vendor's private incident example is signed offline through the documented Svix transport. Live delivery and an authenticated webhook registration and removal lifecycle remain unverified."
            }
        ]
    }
};
