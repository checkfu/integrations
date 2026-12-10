export default {
    "format": 1,
    "id": "clickfunnels",
    "name": "ClickFunnels",
    "surfaces": {
        "webhook": {
            "setup": "import"
        }
    },
    "reference": {
        "domain": "myclickfunnels.com",
        "categories": [
            "marketing",
            "commerce"
        ],
        "credentials": {
            "token": {
                "type": "secret",
                "label": "ClickFunnels API access token",
                "permissions": "The token must have access to the configured workspace. API registration and removal require webhooks:write.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API access token",
                        "secret": true
                    }
                ]
            },
            "signing_secret": {
                "type": "secret",
                "label": "ClickFunnels webhook secret",
                "permissions": "Used to verify events from the configured webhook endpoint.",
                "fields": [
                    {
                        "id": "secret",
                        "label": "Webhook secret",
                        "secret": true
                    }
                ]
            }
        },
        "settings": [
            {
                "id": "subdomain",
                "label": "ClickFunnels team or workspace subdomain",
                "help": "Enter the subdomain of the team or workspace you use to access the API.",
                "placeholder": "myteam",
                "pattern": "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$"
            },
            {
                "id": "workspace_id",
                "label": "Workspace ID",
                "help": "Enter the numeric ID for the workspace the token can read.",
                "placeholder": "12345",
                "pattern": "^[1-9][0-9]{0,15}$"
            }
        ],
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://developers.myclickfunnels.com/reference/getworkspaces",
                "base_url": "https://{subdomain}.myclickfunnels.com",
                "headers": {
                    "User-Agent": "integrations-client"
                },
                "accepts": [
                    {
                        "credential": "token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /api/v2/workspaces/{workspace_id}",
                    "account": "{id}"
                },
                "actions": [
                    {
                        "name": "get_workspace",
                        "request": "GET /api/v2/workspaces/{workspace_id}",
                        "summary": "Read the configured workspace's metadata."
                    }
                ]
            },
            "events": {
                "accepts": [
                    {
                        "credential": "signing_secret"
                    }
                ],
                "requires": "A ClickFunnels workspace with an active subscription and permission to configure a V2 outgoing webhook.",
                "setup": [
                    "Create a V2 outgoing webhook for the workspace and set its callback to {events_url}.",
                    "Select the event types and copy the signing secret from the endpoint settings or creation receipt.",
                    "Enter the workspace ID that appears in the event envelope."
                ],
                "verify": {
                    "type": "hmac_sha256",
                    "encoding": "hex",
                    "header": "X-Webhook-ClickFunnels-Signature",
                    "header_format": "{signature}",
                    "signed_content": "{timestamp}.{body}",
                    "timestamp": {
                        "value": "{header.X-Webhook-ClickFunnels-Timestamp}",
                        "unit": "s",
                        "tolerance_seconds": 600
                    }
                },
                "event_type": "{body.event_type}",
                "event_id": "{body.event_id}",
                "event_account": "{body.workspace_id}",
                "occurred_at": {
                    "value": "{body.created_at}",
                    "unit": "iso"
                },
                "field_formats": {
                    "id": "opaque_id",
                    "account": "positive_integer"
                },
                "types": [
                    {
                        "type": "survey_workflow_run.completed",
                        "summary": "A completed survey includes the full saved response with answer values, selected labels, and anonymous respondents. Retries retain the event ID."
                    }
                ],
                "examples": [
                    {
                        "name": "Survey completion signed with the documented Ruby verifier",
                        "source": "https://developers.myclickfunnels.com/docs/signature-verification",
                        "secret": "test-clickfunnels-endpoint-secret",
                        "at": "2026-12-07T00:00:00Z",
                        "headers": {
                            "X-Webhook-ClickFunnels-Signature": "7f369cb482ae0635aa915298a5e7c2612513229d24752ce9a15e81060f220c9c",
                            "X-Webhook-ClickFunnels-Timestamp": "1796601600"
                        },
                        "body": "{\"event_id\":\"376ecfd6-b609-4cfe-8781-86b713801c1d\",\"event_type\":\"survey_workflow_run.completed\",\"workspace_id\":42,\"subject_id\":1,\"created_at\":\"2026-12-07T00:00:00Z\",\"api_version\":2,\"data\":{\"id\":1}}",
                        "expected": {
                            "proof": "signature",
                            "event": "survey_workflow_run.completed",
                            "id": "376ecfd6-b609-4cfe-8781-86b713801c1d",
                            "account": "42"
                        }
                    }
                ],
                "subscribe": {
                    "credential": "token",
                    "request": "POST /api/v2/workspaces/{workspace_id}/webhooks/outgoing/endpoints",
                    "api_headers": [
                        "User-Agent"
                    ],
                    "account_input": "workspace_id",
                    "require_events": true,
                    "inputs": [
                        {
                            "id": "workspace_id",
                            "label": "Workspace ID",
                            "pattern": "^[1-9][0-9]{0,15}$"
                        },
                        {
                            "id": "name",
                            "label": "Webhook name"
                        }
                    ],
                    "body": {
                        "webhooks_outgoing_endpoint": {
                            "url": "{events_url}",
                            "name": "{name}",
                            "event_type_ids": "{types}"
                        }
                    },
                    "secret": {
                        "from_response": "{webhook_secret}"
                    },
                    "expect": {
                        "api_version": 2
                    },
                    "id": "{id}",
                    "unsubscribe": "DELETE /api/v2/webhooks/outgoing/endpoints/{subscription_id}",
                    "response_callback_url": "url",
                    "response_events": "event_type_ids",
                    "response_example": {
                        "source": "https://developers.myclickfunnels.com/reference/createwebhooksoutgoingendpoints",
                        "request_url": "https://receiver.example.test/clickfunnels",
                        "request_events": [
                            "survey_workflow_run.completed"
                        ],
                        "request": {
                            "method": "POST",
                            "url": "https://exampleteam.myclickfunnels.com/api/v2/workspaces/42/webhooks/outgoing/endpoints",
                            "inputs": {
                                "workspace_id": "42",
                                "name": "Survey workflow"
                            },
                            "settings": {
                                "subdomain": "exampleteam"
                            },
                            "headers": {
                                "User-Agent": "integrations-client"
                            },
                            "body": {
                                "webhooks_outgoing_endpoint": {
                                    "url": "https://receiver.example.test/clickfunnels",
                                    "name": "Survey workflow",
                                    "event_type_ids": [
                                        "survey_workflow_run.completed"
                                    ]
                                }
                            }
                        },
                        "cleanup_request": {
                            "method": "DELETE",
                            "url": "https://exampleteam.myclickfunnels.com/api/v2/webhooks/outgoing/endpoints/5",
                            "headers": {
                                "User-Agent": "integrations-client"
                            }
                        },
                        "body": {
                            "id": 5,
                            "api_version": 2,
                            "workspace_id": 42,
                            "url": "https://receiver.example.test/clickfunnels",
                            "event_type_ids": [
                                "survey_workflow_run.completed"
                            ],
                            "webhook_secret": "test-clickfunnels-endpoint-secret"
                        }
                    }
                }
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.myclickfunnels.com/docs/authentication",
                    "https://developers.myclickfunnels.com/reference/getworkspaces",
                    "https://developers.myclickfunnels.com/changelog/workspace-scoped-api-keys"
                ],
                "quote": "Our security settings require a User-Agent."
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.myclickfunnels.com/docs/signature-verification",
                    "https://developers.myclickfunnels.com/docs/webhook-event-types",
                    "https://developers.myclickfunnels.com/docs/forms"
                ],
                "quote": "signature_payload = \"#{timestamp}.#{payload}\""
            },
            "registration": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.myclickfunnels.com/reference/createwebhooksoutgoingendpoints",
                    "https://developers.myclickfunnels.com/reference/removewebhooksoutgoingendpoints"
                ],
                "quote": "Signing secret, returned only in this create response."
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.clickfunnels_owner_read",
                "detail": "Check a workspace-limited token on a workspace it can access and a different workspace."
            },
            {
                "surface": "events",
                "needs": "events.clickfunnels_live_subscription",
                "detail": "Register and remove a V2 endpoint in an active workspace and verify a genuine signed survey delivery."
            }
        ]
    }
};
