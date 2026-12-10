export default {
    "format": 1,
    "id": "pagerduty",
    "name": "PagerDuty",
    "surfaces": {
        "webhook": {
            "setup": "import"
        }
    },
    "reference": {
        "domain": "pagerduty.com",
        "categories": [
            "incident-management"
        ],
        "surfaces": {
            "mcp": {
                "url": "https://mcp.{host}/mcp",
                "accepts": [
                    {
                        "credential": "sign_in"
                    }
                ]
            },
            "api": {
                "type": "openapi",
                "description": "https://raw.githubusercontent.com/PagerDuty/api-schema/main/reference/REST/openapiv3.json",
                "document_operations": [
                    "listTags"
                ],
                "base_url": "https://api.{host}",
                "headers": {
                    "Accept": "application/vnd.pagerduty+json;version=2"
                },
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "Authorization",
                            "value": "Token token={token}"
                        }
                    },
                    {
                        "credential": "incident_read_key",
                        "send": {
                            "header": "Authorization",
                            "value": "Token token={token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /abilities"
                }
            },
            "poll": [
                {
                    "id": "new_incidents",
                    "summary": "Read newly created incidents visible to the connected PagerDuty account key.",
                    "credential": "incident_read_key",
                    "request": "GET /incidents",
                    "query": {
                        "sort_by": "created_at:asc,incident_number:asc",
                        "time_zone": "UTC",
                        "limit": 25
                    },
                    "page_size_parameter": "limit",
                    "items": "incidents",
                    "item_id": "id",
                    "occurred_at": {
                        "value": "created_at",
                        "unit": "iso"
                    },
                    "cursor": {
                        "kind": "window_offset",
                        "parameter": "since",
                        "end_parameter": "until",
                        "page_parameter": "offset",
                        "precision_ms": 1000,
                        "max_seconds": 3600,
                        "max_records": 10000,
                        "offset_field": "offset",
                        "limit_field": "limit",
                        "more_field": "more",
                        "ordinal_field": "incident_number"
                    },
                    "examples": [
                        {
                            "source": "https://docs.pagerduty.com/developer/api/reference/rest/incidents/list-incidents",
                            "inputs": {},
                            "settings": {
                                "host": "pagerduty.com"
                            },
                            "host": "api.pagerduty.com",
                            "request": {
                                "url": "https://api.pagerduty.com/incidents?sort_by=created_at%3Aasc%2Cincident_number%3Aasc&time_zone=UTC&limit=1&since=2015-10-06T21%3A30%3A41.000Z&until=2015-10-06T21%3A30%3A42.000Z&offset=0",
                                "headers": {
                                    "accept": "application/vnd.pagerduty+json;version=2"
                                }
                            },
                            "start": "2015-10-06T21:30:42Z",
                            "max_page_size": 1,
                            "body": {
                                "incidents": [
                                    {
                                        "id": "PT4KHLK",
                                        "type": "incident",
                                        "incident_number": 1234,
                                        "created_at": "2015-10-06T21:30:42Z"
                                    }
                                ],
                                "limit": 1,
                                "offset": 0,
                                "more": true
                            }
                        }
                    ]
                }
            ],
            "events": {
                "accepts": [
                    {
                        "credential": "webhook_secret"
                    }
                ],
                "requires": "An account owner or admin can configure an account-level subscription. Managers can configure subscriptions for their permitted services or teams.",
                "setup": [
                    "Create a webhook subscription with PagerDuty's Webhook Subscriptions API (POST /webhook_subscriptions). Give it the event types to send, a filter, and this as the destination URL: {events_url}",
                    "Copy the unique signing secret into the box below. PagerDuty shows it in the creation response or the dashboard confirmation."
                ],
                "verify": {
                    "type": "hmac_sha256",
                    "encoding": "hex",
                    "header": "X-PagerDuty-Signature",
                    "header_format": "v1={signature}",
                    "header_separator": ",",
                    "signed_content": "{body}"
                },
                "occurred_at": {
                    "value": "{body.event.occurred_at}",
                    "unit": "iso"
                },
                "event_type": "{body.event.event_type}",
                "event_id": "{body.event.id}",
                "examples": [
                    {
                        "name": "V3 incident update with two rotation candidates",
                        "source": "https://docs.pagerduty.com/developer/verifying-webhook-signatures",
                        "at": "2026-12-08T03:00:00Z",
                        "secret": "fixture-pagerduty-signing-secret",
                        "headers": {
                            "X-PagerDuty-Signature": "v1=8ee515187e8ae34aaed32c3c363d1e9706e84d5f735d4548d92057df4e649de3,v1=534177e16e72fec3730a08457da99ab1b12c77d34fe53844cb5af6e78cb91e76"
                        },
                        "body": "{\"event\":{\"id\":\"fixture-pagerduty-event\",\"event_type\":\"incident.priority_updated\",\"resource_type\":\"incident\",\"occurred_at\":\"2026-12-08T03:00:00Z\",\"agent\":null,\"client\":null,\"data\":{\"id\":\"PTEST01\",\"type\":\"incident\",\"status\":\"triggered\"}}}",
                        "expected": {
                            "proof": "signature",
                            "event": "incident.priority_updated",
                            "id": "fixture-pagerduty-event",
                            "account": null
                        }
                    }
                ],
                "subscribe": {
                    "credential": "api_key",
                    "request": "POST /webhook_subscriptions",
                    "api_headers": [
                        "Accept"
                    ],
                    "require_events": true,
                    "body": {
                        "webhook_subscription": {
                            "type": "webhook_subscription",
                            "delivery_method": {
                                "type": "http_delivery_method",
                                "url": "{events_url}"
                            },
                            "events": "{types}",
                            "filter": {
                                "type": "account_reference"
                            }
                        }
                    },
                    "secret": {
                        "from_response": "{webhook_subscription.delivery_method.secret}"
                    },
                    "id": "{webhook_subscription.id}",
                    "unsubscribe": "DELETE /webhook_subscriptions/{subscription_id}",
                    "expect": {
                        "webhook_subscription.active": true,
                        "webhook_subscription.delivery_method.type": "http_delivery_method"
                    },
                    "response_callback_url": "webhook_subscription.delivery_method.url",
                    "response_events": "webhook_subscription.events",
                    "response_example": {
                        "source": "https://docs.pagerduty.com/developer/api/reference/rest/webhooks/create-webhook-subscription",
                        "request_url": "https://example.com/webhooks",
                        "request_events": [
                            "incident.acknowledged"
                        ],
                        "request": {
                            "method": "POST",
                            "url": "https://api.pagerduty.com/webhook_subscriptions",
                            "settings": {
                                "host": "pagerduty.com"
                            },
                            "headers": {
                                "Accept": "application/vnd.pagerduty+json;version=2"
                            },
                            "body": {
                                "webhook_subscription": {
                                    "type": "webhook_subscription",
                                    "delivery_method": {
                                        "type": "http_delivery_method",
                                        "url": "https://example.com/webhooks"
                                    },
                                    "events": [
                                        "incident.acknowledged"
                                    ],
                                    "filter": {
                                        "type": "account_reference"
                                    }
                                }
                            }
                        },
                        "cleanup_request": {
                            "method": "DELETE",
                            "url": "https://api.pagerduty.com/webhook_subscriptions/PY1OL64",
                            "headers": {
                                "Accept": "application/vnd.pagerduty+json;version=2"
                            }
                        },
                        "body": {
                            "webhook_subscription": {
                                "id": "PY1OL64",
                                "type": "webhook_subscription",
                                "active": true,
                                "events": [
                                    "incident.acknowledged"
                                ],
                                "delivery_method": {
                                    "type": "http_delivery_method",
                                    "url": "https://example.com/webhooks",
                                    "secret": "fixture-one-time-signing-secret"
                                }
                            }
                        }
                    }
                },
                "types": [
                    {
                        "type": "incident.acknowledged",
                        "summary": "Sent when an incident is acknowledged."
                    },
                    {
                        "type": "incident.annotated",
                        "summary": "Sent when a note is added to an incident."
                    },
                    {
                        "type": "incident.conference_bridge.updated",
                        "summary": "Sent when an incident's conference bridge number and/or conference bridge url is updated."
                    },
                    {
                        "type": "incident.custom_field_values.updated",
                        "summary": "Sent when an incident's custom fields values are updated."
                    },
                    {
                        "type": "incident.delegated",
                        "summary": "Sent when an incident has been reassigned to another escalation policy."
                    },
                    {
                        "type": "incident.escalated",
                        "summary": "Sent when an incident has been escalated to another user in the same escalation level."
                    },
                    {
                        "type": "incident.incident_type.changed",
                        "summary": "Sent when an incident has changed its incident type."
                    },
                    {
                        "type": "incident.priority_updated",
                        "summary": "Sent when the priority of an incident has changed."
                    },
                    {
                        "type": "incident.reassigned",
                        "summary": "Sent when an incident has been reassigned to another user."
                    },
                    {
                        "type": "incident.reopened",
                        "summary": "Sent when an incident is reopened."
                    },
                    {
                        "type": "incident.resolved",
                        "summary": "Sent when an incident is resolved."
                    },
                    {
                        "type": "incident.responder.added",
                        "summary": "Sent when a responder has been added to an incident."
                    },
                    {
                        "type": "incident.responder.replied",
                        "summary": "Sent when a responder replies to a request."
                    },
                    {
                        "type": "incident.role.assigned",
                        "summary": "Sent when an incident role is assigned or unassigned."
                    },
                    {
                        "type": "incident.service_updated",
                        "summary": "Sent when the service of an incident has changed."
                    },
                    {
                        "type": "incident.status_update_published",
                        "summary": "Sent when a status update is added to an incident."
                    },
                    {
                        "type": "incident.task.completed",
                        "summary": "Sent when an incident task is completed."
                    },
                    {
                        "type": "incident.task.created",
                        "summary": "Sent when an incident task is created."
                    },
                    {
                        "type": "incident.task.updated",
                        "summary": "Sent when an incident task is updated."
                    },
                    {
                        "type": "incident.triggered",
                        "summary": "Sent when an incident is newly created/triggered."
                    },
                    {
                        "type": "incident.unacknowledged",
                        "summary": "Sent when an incident is unacknowledged."
                    },
                    {
                        "type": "incident.action_invocation.created",
                        "summary": "Sent when an incident action invocation is created."
                    },
                    {
                        "type": "incident.action_invocation.terminated",
                        "summary": "Sent when an incident action invocation is terminated."
                    },
                    {
                        "type": "incident.action_invocation.updated",
                        "summary": "Sent when an incident action invocation is updated."
                    },
                    {
                        "type": "incident.workflow.started",
                        "summary": "Sent when an incident workflow starts."
                    },
                    {
                        "type": "incident.workflow.completed",
                        "summary": "Sent when an incident workflow completes."
                    },
                    {
                        "type": "scribe.summary.created",
                        "summary": "Sent when Scribe Agent generates (or fails to generate) a meeting summary. Available only for account_reference webhooks."
                    },
                    {
                        "type": "service.created",
                        "summary": "Sent when a service is created."
                    },
                    {
                        "type": "service.custom_field_values.updated",
                        "summary": "Sent when a service's custom fields values are updated."
                    },
                    {
                        "type": "service.deleted",
                        "summary": "Sent when a service is deleted."
                    },
                    {
                        "type": "service.updated",
                        "summary": "Sent when a service is updated."
                    }
                ]
            }
        },
        "settings": [
            {
                "id": "host",
                "label": "PagerDuty service region",
                "placeholder": "pagerduty.com",
                "pattern": "^(?:eu\\.)?pagerduty\\.com$",
                "help": "Enter pagerduty.com if your PagerDuty account is in the US service region, or eu.pagerduty.com if it is in the EU service region. EU-based accounts have eu in their web address, such as your-subdomain.eu.pagerduty.com.",
                "host": {
                    "suffixes": [
                        "pagerduty.com",
                        "eu.pagerduty.com"
                    ]
                }
            }
        ],
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with PagerDuty",
                "permissions": "Whatever the PagerDuty user who signs in can do: PagerDuty says agents act with the permissions of that user. Scopes are those of the OAuth app registered in PagerDuty. This sign-in works on the MCP server only.",
                "discover": "https://mcp.{host}/mcp",
                "registration": "pre_registered",
                "client": {
                    "setup": [
                        "Register an OAuth app in PagerDuty, following PagerDuty's OAuth Functionality page.",
                        "Add this redirect URL to the app: {redirect_url}",
                        "Choose the scopes the agent needs. To use the ai-agents tool group, include pd_advance.write (Scoped OAuth), or enable write access (Classic User OAuth).",
                        "Copy the app's client ID and client secret into the boxes below."
                    ]
                }
            },
            "api_key": {
                "type": "secret",
                "label": "REST API key",
                "permissions": "An account API token has access to all of the data on the account, read-only or full access as chosen when it was created; only an account administrator can create one. A user API token has access to everything its user has access to. This key works on the API only.",
                "fields": [
                    {
                        "id": "token",
                        "label": "REST API key",
                        "secret": true,
                        "help": "In PagerDuty, create an API key with the access the agent needs. A user-level key acts as that user; an account-level key is tied to the account and can be read-only."
                    }
                ]
            },
            "incident_read_key": {
                "type": "secret",
                "label": "PagerDuty read-only account REST API key",
                "permissions": "An account key created with Read-only API Key can read data across the PagerDuty account via GET requests. The poll reads new incident records, which can include incident details and linked user, service, and team IDs.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Read-only REST API key",
                        "secret": true,
                        "help": "An admin or account owner can create a dedicated general access API key in Integrations, Developer Tools, API Access Keys. Check Read-only API Key and copy the key for the intended region."
                    }
                ]
            },
            "webhook_secret": {
                "type": "secret",
                "label": "Webhook subscription secret",
                "permissions": "Proves a delivery came from PagerDuty. Grants no access to PagerDuty.",
                "fields": [
                    {
                        "id": "secret",
                        "label": "Signing secret",
                        "secret": true,
                        "help": "PagerDuty generates it when the webhook subscription is created and returns it only in the creation response."
                    }
                ]
            }
        },
        "sources": {
            "brand": {
                "read": "2026-11-29",
                "from": [
                    "https://www.pagerduty.com/",
                    "https://www.pagerduty.com/newsroom/",
                    "https://www.pagerduty.com/pricing/",
                    "https://www.pagerduty.com/legal/",
                    "https://www.pagerduty.com/terms-of-service/",
                    "https://docs.pagerduty.com/developer"
                ]
            },
            "mcp": {
                "read": "2026-11-29",
                "from": [
                    "https://docs.pagerduty.com/ai-automation/advance/pagerduty-mcp-server"
                ]
            },
            "api": {
                "read": "2026-11-29",
                "from": [
                    "https://raw.githubusercontent.com/PagerDuty/api-schema/main/reference/REST/openapiv3.json",
                    "https://docs.pagerduty.com/developer/authentication",
                    "https://docs.pagerduty.com/get-started/service-regions"
                ]
            },
            "credentials": {
                "read": "2026-11-29",
                "from": [
                    "https://docs.pagerduty.com/developer/authentication",
                    "https://docs.pagerduty.com/developer/oauth-functionality.md"
                ]
            },
            "poll": {
                "read": "2026-12-07",
                "quote": "A maximum of two fields can be included, separated by a comma.",
                "from": [
                    "https://docs.pagerduty.com/developer/api/reference/rest/incidents/list-incidents",
                    "https://docs.pagerduty.com/developer/pagination",
                    "https://docs.pagerduty.com/workflow-actions/pagerduty-incident-management/create-an-incident",
                    "https://docs.pagerduty.com/incident-management/incidents/navigate-incidents-page"
                ]
            },
            "poll_key": {
                "read": "2026-12-07",
                "quote": "Optionally, check Read-only API Key to restrict the key to `GET` calls only.",
                "from": [
                    "https://docs.pagerduty.com/account-admin/api-access-keys",
                    "https://docs.pagerduty.com/developer/authentication",
                    "https://docs.pagerduty.com/get-started/service-regions"
                ]
            },
            "events": {
                "read": "2026-12-08",
                "quote": "requires the unaltered raw body of the request",
                "from": [
                    "https://docs.pagerduty.com/developer/verifying-webhook-signatures",
                    "https://docs.pagerduty.com/developer/webhooks-overview",
                    "https://docs.pagerduty.com/integrations/webhooks",
                    "https://github.com/PagerDuty/terraform-provider-pagerduty/blob/960ed279bba2b96608bd04e9abedc140c98e782b/pagerduty/resource_pagerduty_webhook_subscription.go#L134-L155",
                    "https://github.com/PagerDuty/terraform-provider-pagerduty/blob/960ed279bba2b96608bd04e9abedc140c98e782b/website/docs/r/webhook_subscription.html.markdown",
                    "https://raw.githubusercontent.com/PagerDuty/api-schema/main/reference/REST/openapiv3.json"
                ]
            }
        },
        "gaps": [
            {
                "surface": "events",
                "needs": "events.pagerduty_scoped_delivery",
                "detail": "Verify a live create response with its one-time subscription secret, then check delivery, rotation, and deletion with an authorized account."
            },
            {
                "surface": "poll",
                "needs": "poll.pagerduty_owner_replay",
                "detail": "The published receipt qualifies ascending creation polling. An authenticated multi-page replay and snapshot consistency across concurrent account visibility changes remain unverified. A window with more than 10,000 records stops at the vendor limit and needs reconciliation."
            }
        ]
    }
};
