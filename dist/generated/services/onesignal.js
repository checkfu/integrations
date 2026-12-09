export default {
    "format": 1,
    "id": "onesignal",
    "name": "OneSignal",
    "reference": {
        "domain": "onesignal.com",
        "categories": [
            "messaging",
            "marketing"
        ],
        "settings": [
            {
                "id": "app_id",
                "label": "OneSignal App ID",
                "help": "Copy the App ID from Settings, then Keys & IDs in the same app as the key.",
                "placeholder": "00000000-0000-4000-8000-000000000000",
                "pattern": "^[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-4[A-Fa-f0-9]{3}-[89AaBb][A-Fa-f0-9]{3}-[A-Fa-f0-9]{12}$"
            }
        ],
        "credentials": {
            "app_key": {
                "type": "secret",
                "label": "OneSignal App API key",
                "permissions": "Use the App API key for the selected app.",
                "fields": [
                    {
                        "id": "token",
                        "label": "App API key",
                        "secret": true,
                        "help": "Create the app API key in Settings, then Keys & IDs, and copy the value when OneSignal displays it."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://documentation.onesignal.com/reference/view-templates",
                "base_url": "https://api.onesignal.com",
                "headers": {
                    "Content-Type": "application/json; charset=utf-8"
                },
                "accepts": [
                    {
                        "credential": "app_key",
                        "send": {
                            "header": "Authorization",
                            "value": "Key {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /templates?app_id={app_id}&limit=1",
                    "response_fields": [
                        "templates",
                        "limit",
                        "offset",
                        "total_count"
                    ],
                    "examples": [
                        {
                            "credential": "app_key",
                            "credential_values": {
                                "token": "fixture"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://api.onesignal.com/templates?app_id=00000000-0000-4000-8000-000000000000&limit=1",
                                "headers": {
                                    "content-type": "application/json; charset=utf-8"
                                }
                            },
                            "auth_headers": {
                                "Authorization": "Key fixture"
                            },
                            "response": {
                                "body": {
                                    "templates": [],
                                    "limit": 1,
                                    "offset": 0,
                                    "total_count": 0
                                },
                                "account": null
                            },
                            "settings": {
                                "app_id": "00000000-0000-4000-8000-000000000000"
                            },
                            "action": "list_first_template",
                            "rejected_settings": [
                                {
                                    "setting": "app_id",
                                    "value": "00000000-0000-4000-8000-000000000000&limit=100"
                                }
                            ]
                        }
                    ]
                },
                "actions": [
                    {
                        "name": "list_first_template",
                        "request": "GET /templates?app_id={app_id}&limit=1",
                        "summary": "Read the first template's ID, name and timestamps for the selected app."
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://documentation.onesignal.com/reference/view-templates",
                    "https://documentation.onesignal.com/reference/view-templates.md"
                ]
            },
            "credentials": {
                "read": "2026-12-08",
                "from": [
                    "https://documentation.onesignal.com/reference/view-templates.md",
                    "https://documentation.onesignal.com/docs/en/keys-and-ids"
                ],
                "quote": "Key YOUR_APP_API_KEY"
            },
            "mcp": {
                "read": "2026-12-08",
                "from": [
                    "https://documentation.onesignal.com/docs/en/model-context-protocol",
                    "https://api.onesignal.com/.well-known/oauth-protected-resource/mcp/oauth"
                ]
            },
            "events": {
                "read": "2026-12-08",
                "from": [
                    "https://documentation.onesignal.com/docs/en/event-streams"
                ]
            }
        },
        "gaps": [
            {
                "surface": "mcp",
                "needs": "mcp.onesignal_exact_resource_discovery",
                "detail": "Anonymous initialization at the documented OAuth endpoint returned an API key error without a bearer challenge. The independently discovered metadata names the API origin as the protected resource. Secure discovery for the exact MCP endpoint, workspace consent and a scoped tool call remain unverified."
            },
            {
                "surface": "events",
                "needs": "events.onesignal_owner_event_stream",
                "detail": "Verify a configured Event Stream sender, payload template, event identity and delivery lifecycle with an app owner."
            },
            {
                "surface": "api",
                "needs": "api.onesignal_owner_template_page",
                "detail": "Verify the one-item metadata response with the owner's App API key. The template endpoint returns summaries. The app details endpoint can return push platform credentials and is outside this recipe."
            }
        ]
    }
};
