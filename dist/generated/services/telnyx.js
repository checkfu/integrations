export default {
    "format": 1,
    "id": "telnyx",
    "name": "Telnyx",
    "surfaces": {
        "webhook": {
            "setup": "import"
        }
    },
    "reference": {
        "domain": "telnyx.com",
        "categories": [
            "communications",
            "messaging"
        ],
        "settings": [
            {
                "id": "profile_id",
                "label": "Messaging profile ID",
                "placeholder": "00000000-0000-4000-8000-000000000000",
                "pattern": "^[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
                "help": "Enter the ID of the messaging profile you manage."
            }
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Telnyx API v2 key",
                "permissions": "Access depends on the key's organization and grants. The check reads one messaging profile. MCP tools can perform writes within the key's permissions.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API key",
                        "secret": true,
                        "help": "Use a Telnyx API v2 key issued for the intended organization."
                    }
                ]
            },
            "public_key": {
                "type": "secret",
                "label": "Telnyx webhook public key",
                "permissions": "Verifies signed Telnyx deliveries and grants no API access.",
                "fields": [
                    {
                        "id": "public_key",
                        "label": "Base64 public key",
                        "secret": true,
                        "help": "Copy the webhook public key from Telnyx Mission Control."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://api.telnyx.com/v2",
                "headers": {
                    "Accept": "application/json"
                },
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
                    "examples": [
                        {
                            "credential": "api_key",
                            "settings": {
                                "profile_id": "00000000-0000-4000-8000-000000000000"
                            },
                            "credential_values": {
                                "token": "fixture"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://api.telnyx.com/v2/messaging_profiles/00000000-0000-4000-8000-000000000000"
                            },
                            "auth_headers": {
                                "Authorization": "Bearer fixture"
                            },
                            "response": {
                                "body": {
                                    "data": {
                                        "id": "00000000-0000-4000-8000-000000000000"
                                    }
                                },
                                "account": "00000000-0000-4000-8000-000000000000"
                            }
                        }
                    ],
                    "request": "GET /messaging_profiles/{profile_id}",
                    "account": "{data.id}"
                }
            },
            "mcp": {
                "url": "https://api.telnyx.com/v2/mcp",
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ]
            },
            "events": {
                "accepts": [
                    {
                        "credential": "public_key"
                    }
                ],
                "by_hand": true,
                "requires": "Access to configure the webhook URL on the selected messaging profile and copy its organization's public key.",
                "setup": [
                    "Paste this delivery URL into the messaging profile's webhook settings: {events_url}",
                    "Copy the Base64 webhook public key from Mission Control and bind the receiver to the intended messaging profile ID."
                ],
                "verify": {
                    "type": "ed25519",
                    "encoding": "base64",
                    "header": "Telnyx-Signature-Ed25519",
                    "header_format": "{signature}",
                    "signed_content": "{header.Telnyx-Timestamp}|{body}",
                    "secret": {
                        "decode": "base64"
                    },
                    "timestamp": {
                        "value": "{header.Telnyx-Timestamp}",
                        "unit": "s",
                        "tolerance_seconds": 300
                    }
                },
                "event_type": "{body.data.event_type}",
                "event_id": "{body.data.id}",
                "event_account": "{body.data.payload.messaging_profile_id}",
                "field_formats": {
                    "id": "uuid",
                    "account": "uuid"
                },
                "examples": [
                    {
                        "name": "Ed25519 message accepted by the vendor SDK",
                        "source": "https://github.com/team-telnyx/telnyx-node/blob/0edade9af4ea66603a88b4a54ed315a11f58ee85/tests/webhooks.test.ts",
                        "at": "2026-12-09T02:37:34.000Z",
                        "secret": "qQ7ekI7QWWbU17z4Ym5qu7cSFFU2StsKalAnPCJGzJc=",
                        "headers": {
                            "telnyx-timestamp": "1796783854",
                            "telnyx-signature-ed25519": "x23t1SPEm9KIAjF9mWy+sUECDBUhOsDYnePW/RO4W1J4f+pe3dgkFfNSjT359YbdQ5N8DchycFpXY34uo715DA=="
                        },
                        "body": "{\"data\":{\"id\":\"00000000-0000-4000-8000-000000000001\",\"event_type\":\"message.received\",\"payload\":{\"messaging_profile_id\":\"00000000-0000-4000-8000-000000000002\",\"text\":\"café\"}}}\n",
                        "expected": {
                            "proof": "signature",
                            "event": "message.received",
                            "id": "00000000-0000-4000-8000-000000000001",
                            "account": "00000000-0000-4000-8000-000000000002"
                        }
                    }
                ],
                "types": [
                    {
                        "type": "message.received",
                        "summary": "A message arrives on the selected Telnyx messaging profile."
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://github.com/team-telnyx/telnyx-node/blob/0edade9af4ea66603a88b4a54ed315a11f58ee85/src/resources/messaging-profiles/messaging-profiles.ts"
                ]
            },
            "mcp": {
                "read": "2026-12-08",
                "from": [
                    "https://developers.telnyx.com/docs/development/mcp/remote-mcp"
                ]
            },
            "events": {
                "read": "2026-12-08",
                "from": [
                    "https://github.com/team-telnyx/telnyx-node/blob/0edade9af4ea66603a88b4a54ed315a11f58ee85/src/lib/webhooks.ts",
                    "https://github.com/team-telnyx/telnyx-node/blob/0edade9af4ea66603a88b4a54ed315a11f58ee85/tests/webhooks.test.ts",
                    "https://github.com/team-telnyx/telnyx-node/blob/0edade9af4ea66603a88b4a54ed315a11f58ee85/src/resources/webhooks.ts",
                    "https://github.com/team-telnyx/telnyx-node/blob/0edade9af4ea66603a88b4a54ed315a11f58ee85/src/resources/messages/messages.ts"
                ],
                "quote": "Create the exact signed payload: timestamp|unmodified payload"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.telnyx_owner_profile_receipt",
                "detail": "Verify the selected profile using an owner-authorized token."
            },
            {
                "surface": "events",
                "needs": "events.telnyx_owner_delivery",
                "detail": "Verify a real inbound message, replay and removal for an owner-controlled messaging profile."
            },
            {
                "surface": "mcp",
                "needs": "mcp.telnyx_owner_tool_discovery",
                "detail": "Verify the documented Bearer setup and scoped tool discovery with an authorized key. OAuth requires separate consent evidence."
            }
        ]
    }
};
