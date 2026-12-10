export default {
    "format": 1,
    "id": "squarespace",
    "name": "Squarespace",
    "surfaces": {
        "webhook": {
            "setup": "import"
        }
    },
    "reference": {
        "domain": "squarespace.com",
        "categories": [
            "commerce",
            "website-builder"
        ],
        "settings": [
            {
                "id": "user_agent",
                "label": "Application user agent",
                "placeholder": "ExampleApp/1.0",
                "pattern": "^[!-~][ -~]{0,127}$",
                "help": "Send the application name and release version in the required User-Agent header."
            }
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Squarespace site API key",
                "permissions": "The key works on its issuing website with the Commerce API permissions selected in that website.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Site API key",
                        "secret": true,
                        "help": "Create or select a developer API key on the merchant website."
                    }
                ]
            },
            "extension_token": {
                "type": "secret",
                "label": "Squarespace extension OAuth access token",
                "permissions": "Use a token granted for this website and the topics selected during setup. Order topics require order access. Contact and address topics require contact access.",
                "fields": [
                    {
                        "id": "token",
                        "label": "OAuth access token",
                        "secret": true,
                        "help": "Supply a current token from the merchant's OAuth consent for your approved application."
                    }
                ]
            },
            "webhook_secret": {
                "type": "secret",
                "label": "Squarespace subscription signing secret",
                "permissions": "Verifies notifications for one webhook subscription.",
                "fields": [
                    {
                        "id": "secret",
                        "label": "Hexadecimal signing secret",
                        "secret": true,
                        "help": "Retain the signing secret returned at subscription creation or rotation."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://developers.squarespace.com/commerce-apis/retrieve-basic-site-info",
                "base_url": "https://api.squarespace.com",
                "headers": {
                    "Accept": "application/json",
                    "User-Agent": "{user_agent}"
                },
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    },
                    {
                        "credential": "extension_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "examples": [
                        {
                            "credential": "extension_token",
                            "settings": {
                                "user_agent": "ExampleApp/1.0"
                            },
                            "credential_values": {
                                "token": "fixture"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://api.squarespace.com/1.0/authorization/website",
                                "headers": {
                                    "User-Agent": "ExampleApp/1.0"
                                }
                            },
                            "auth_headers": {
                                "Authorization": "Bearer fixture"
                            },
                            "setup_credentials": [
                                "api_key",
                                "extension_token"
                            ],
                            "response": {
                                "body": {
                                    "id": "5f3c3d55ac435e1a051f77b3",
                                    "siteId": "shop"
                                },
                                "account": "5f3c3d55ac435e1a051f77b3"
                            }
                        }
                    ],
                    "request": "GET /1.0/authorization/website",
                    "account": "{id}",
                    "response_fields": [
                        "siteId"
                    ]
                },
                "actions": [
                    {
                        "name": "get_authorized_website",
                        "request": "GET /1.0/authorization/website",
                        "summary": "Identify the one website that granted the credential."
                    }
                ]
            },
            "mcp": {
                "url": "https://mcp.squarespace.com/mcp"
            },
            "events": {
                "accepts": [
                    {
                        "credential": "webhook_secret"
                    }
                ],
                "setup": [
                    "Create a Webhook Subscription with an OAuth token for the selected website and event topics.",
                    "Set the subscription endpoint to {events_url}.",
                    "Enter the hexadecimal signing secret returned by the create response."
                ],
                "verify": {
                    "type": "hmac_sha256",
                    "encoding": "hex",
                    "secret": {
                        "decode": "hex"
                    },
                    "header": "Squarespace-Signature",
                    "header_format": "{signature}",
                    "signed_content": "{body}"
                },
                "event_id": "{body.id}",
                "event_type": "{body.topic}",
                "event_account": "{body.websiteId}",
                "types": [
                    {
                        "type": "order.create"
                    },
                    {
                        "type": "order.update"
                    },
                    {
                        "type": "contact.create"
                    },
                    {
                        "type": "contact.update"
                    },
                    {
                        "type": "contact.delete"
                    },
                    {
                        "type": "address.create"
                    },
                    {
                        "type": "address.update"
                    },
                    {
                        "type": "address.delete"
                    },
                    {
                        "type": "extension.uninstall"
                    }
                ],
                "examples": [
                    {
                        "name": "Order creation with the documented hexadecimal-key HMAC",
                        "source": "https://developers.squarespace.com/commerce-apis/webhooks/events/order-create",
                        "at": "2020-04-22T22:18:00Z",
                        "secret": "00112233445566778899aabbccddeeff00112233445566778899aabbccddeeff",
                        "headers": {
                            "Squarespace-Signature": "103086eb2d30b7f8ac06e531e43a8cce93a8a8f44f9fe34fdf7ef9a5d80c54d2"
                        },
                        "body": "{\"id\":\"5c2ba184b63ed3cb411ce2b1\",\"websiteId\":\"5f3c3d55ac435e1a051f77b3\",\"subscriptionId\":\"5f3c2155d947844beedda991\",\"topic\":\"order.create\",\"createdOn\":\"2020-04-22T22:18+00:00\",\"data\":{\"orderId\":\"5f3c39ce69e11e796f19990e\"}}",
                        "expected": {
                            "proof": "signature",
                            "event": "order.create",
                            "id": "5c2ba184b63ed3cb411ce2b1",
                            "account": "5f3c3d55ac435e1a051f77b3"
                        }
                    }
                ],
                "subscribe": {
                    "credential": "extension_token",
                    "request": "POST /1.0/webhook_subscriptions",
                    "api_headers": [
                        "User-Agent"
                    ],
                    "account_input": "website_id",
                    "account_check": true,
                    "require_events": true,
                    "inputs": [
                        {
                            "id": "website_id",
                            "label": "Website ID",
                            "pattern": "^[A-Za-z0-9_-]{1,128}$",
                            "help": "Use the id returned by the authorization website read."
                        }
                    ],
                    "body": {
                        "endpointUrl": "{events_url}",
                        "topics": "{types}"
                    },
                    "id": "{id}",
                    "secret": {
                        "from_response": "{secret}",
                        "pattern": "^(?:[a-fA-F0-9]{2}){8,256}$"
                    },
                    "response_account": "websiteId",
                    "unsubscribe": "DELETE /1.0/webhook_subscriptions/{subscription_id}",
                    "response_callback_url": "endpointUrl",
                    "response_events": "topics",
                    "response_example": {
                        "source": "https://developers.squarespace.com/commerce-apis/v1/webhooksubscriptions",
                        "request_url": "https://checks.example.com/received",
                        "request_events": [
                            "order.create"
                        ],
                        "request": {
                            "method": "POST",
                            "url": "https://api.squarespace.com/1.0/webhook_subscriptions",
                            "settings": {
                                "user_agent": "ExampleApp/1.0"
                            },
                            "inputs": {
                                "website_id": "5f3c3d55ac435e1a051f77b3"
                            },
                            "headers": {
                                "User-Agent": "ExampleApp/1.0"
                            },
                            "body": {
                                "endpointUrl": "https://checks.example.com/received",
                                "topics": [
                                    "order.create"
                                ]
                            }
                        },
                        "cleanup_request": {
                            "method": "DELETE",
                            "url": "https://api.squarespace.com/1.0/webhook_subscriptions/7aff04bb-90e0-4002-96c2-69d8162c8dae",
                            "headers": {
                                "User-Agent": "ExampleApp/1.0"
                            }
                        },
                        "body": {
                            "id": "7aff04bb-90e0-4002-96c2-69d8162c8dae",
                            "endpointUrl": "https://checks.example.com/received",
                            "topics": [
                                "order.create"
                            ],
                            "websiteId": "5f3c3d55ac435e1a051f77b3",
                            "secret": "00112233445566778899aabbccddeeff00112233445566778899aabbccddeeff"
                        }
                    }
                }
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://developers.squarespace.com/commerce-apis/retrieve-basic-site-info",
                    "https://commerce-apis.squarespace.com/commerce-apis/authentication-and-permissions"
                ]
            },
            "mcp": {
                "read": "2026-12-08",
                "from": [
                    "https://developers.squarespace.com/mcp/overview",
                    "https://developers.squarespace.com/mcp/tools/commerce"
                ]
            },
            "events": {
                "read": "2026-12-08",
                "from": [
                    "https://developers.squarespace.com/commerce-apis/webhooks/verifying-notifications",
                    "https://developers.squarespace.com/commerce-apis/webhooks/events/order-create",
                    "https://developers.squarespace.com/commerce-apis/webhooks/notification-delivery",
                    "https://developers.squarespace.com/commerce-apis/v1/webhooksubscriptions"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.squarespace_owner_site_identity",
                "detail": "Confirm a successful website identity receipt with a site key and an OAuth token from an owner account."
            },
            {
                "surface": "mcp",
                "needs": "mcp.squarespace_commerce_client",
                "detail": "The anonymous MCP connection offers public domain discovery. The vendor currently documents signed-in Commerce tools for Claude and ChatGPT."
            },
            {
                "surface": "events",
                "needs": "events.squarespace_owner_lifecycle",
                "detail": "Verify a site-authorized OAuth create, real order notification, duplicate suppression and deletion. The subscription has no scheduled expiration."
            }
        ]
    }
};
