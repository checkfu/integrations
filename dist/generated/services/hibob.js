export default {
    "format": 1,
    "id": "hibob",
    "name": "HiBob",
    "surfaces": {
        "webhook": {
            "setup": "import"
        }
    },
    "reference": {
        "domain": "hibob.com",
        "categories": [
            "hr"
        ],
        "settings": [
            {
                "id": "list_name",
                "label": "Company list internal name",
                "pattern": "^[A-Za-z0-9][A-Za-z0-9_-]{0,127}$",
                "placeholder": "department",
                "help": "Use the internal list name from the employee field metadata."
            }
        ],
        "credentials": {
            "service_user": {
                "type": "secret",
                "label": "Bob service user ID and token",
                "permissions": "Reading company field and list metadata has no additional permission requirement. Other data is limited to the service user’s permission group.",
                "two_secrets": {
                    "fields": [
                        "user_id",
                        "token"
                    ],
                    "reason": "Basic authentication sends the service user ID and token as a colon-delimited pair.",
                    "join": "basic_pair"
                },
                "fields": [
                    {
                        "id": "user_id",
                        "label": "Service user ID",
                        "secret": true
                    },
                    {
                        "id": "token",
                        "label": "Service user token",
                        "secret": true
                    }
                ]
            },
            "signing_secret": {
                "type": "secret",
                "label": "Bob webhook signing token",
                "permissions": "Verifies Bob webhook notifications.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Signing token",
                        "secret": true
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://api.hibob.com/v1",
                "accepts": [
                    {
                        "credential": "service_user",
                        "send": {
                            "basic": {
                                "username": "{user_id}",
                                "password": "{token}"
                            }
                        }
                    }
                ],
                "check": {
                    "request": "GET /company/named-lists/{list_name}?includeArchived=false"
                },
                "actions": [
                    {
                        "name": "get_company_list",
                        "request": "GET /company/named-lists/{list_name}?includeArchived=false",
                        "summary": "Read active values and their IDs from the selected company list."
                    }
                ]
            },
            "events": {
                "accepts": [
                    {
                        "credential": "signing_secret"
                    }
                ],
                "by_hand": true,
                "setup": [
                    "Configure a v2 webhook in Bob and copy its signing token.",
                    "Bob sends a setup ping and expects an HTTP 200 response before sending events."
                ],
                "verify": {
                    "type": "hmac_sha512",
                    "encoding": "base64",
                    "header": "Bob-Signature",
                    "header_format": "{signature}",
                    "signed_content": "{body}"
                },
                "event_type": "{body.type}",
                "event_account": "{body.companyId}",
                "field_formats": {
                    "account": "positive_int64"
                },
                "occurred_at": {
                    "value": "{body.triggeredAt}",
                    "unit": "iso"
                },
                "types": [
                    {
                        "type": "employee.created",
                        "summary": "An employee was created in Bob."
                    }
                ],
                "examples": [
                    {
                        "name": "V2 employee event signed with the documented Node HMAC",
                        "source": "https://apidocs.hibob.com/reference/getting-started-webhooks",
                        "at": "2026-12-08T00:00:00Z",
                        "secret": "fixture-bob-webhook-secret",
                        "headers": {
                            "Bob-Signature": "+Jj5Bo94R3CnmsBHRlUydYxJMxwySq1wiLX9Mp8CDj1uX6HovIDzO5LH/icOLml/rSX3WPL5Sysv/m7mFeQ3pA=="
                        },
                        "body": "{\"companyId\":637323,\"type\":\"employee.created\",\"triggeredBy\":\"system\",\"triggeredAt\":\"2026-12-08T00:00:00Z\",\"version\":\"v2\",\"data\":{\"employeeId\":\"fixture-employee\"}}",
                        "expected": {
                            "proof": "signature",
                            "event": "employee.created",
                            "id": null,
                            "account": "637323"
                        }
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://apidocs.hibob.com/reference/get_company-named-lists-listname",
                    "https://apidocs.hibob.com/reference/metadata",
                    "https://apidocs.hibob.com/docs/fields-metadata"
                ]
            },
            "credentials": {
                "read": "2026-12-08",
                "from": [
                    "https://apidocs.hibob.com/reference/authorization",
                    "https://apidocs.hibob.com/docs/api-service-users"
                ],
                "quote": "The authentication method must be basic access authentication."
            },
            "events": {
                "read": "2026-12-08",
                "from": [
                    "https://apidocs.hibob.com/reference/getting-started-webhooks",
                    "https://apidocs.hibob.com/reference/post_webhook_employee-created"
                ],
                "quote": "The algorithm used for creating the signature is HMAC SHA512."
            },
            "mcp": {
                "read": "2026-12-08",
                "from": [
                    "https://apidocs.hibob.com/docs/hibob-mcp-connector"
                ],
                "quote": "https://mcp.hibob.com/mcp/public"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.hibob_owner_list",
                "detail": "Verify a named list with a minimally scoped service user. The operation schema shows name and items, while the metadata walkthrough shows a keyed list with values."
            },
            {
                "surface": "events",
                "needs": "events.hibob_replay_and_ping",
                "detail": "Confirm a trusted event key across retries and the initial ping lifecycle before enabling managed routing. Retry can last three days."
            },
            {
                "surface": "mcp",
                "needs": "mcp.hibob_admin_enablement",
                "detail": "Verify company enablement and employee OAuth under an allowed MCP client with a Bob administrator."
            }
        ]
    }
};
