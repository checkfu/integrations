export default {
    "format": 1,
    "id": "onfleet",
    "name": "Onfleet",
    "reference": {
        "domain": "onfleet.com",
        "categories": [
            "productivity"
        ],
        "credentials": {
            "organization_key": {
                "type": "secret",
                "label": "Onfleet organization API key",
                "permissions": "The organization read uses an organization key. Onfleet offers a separate task-scoped key for creating and managing its own tasks and related webhooks.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API key",
                        "secret": true,
                        "help": "Ask an organization administrator to create the key in the API section of the Onfleet dashboard with the task-only restriction cleared."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://docs.onfleet.com/reference/introduction",
                "base_url": "https://onfleet.com/api/v2",
                "accepts": [
                    {
                        "credential": "organization_key",
                        "send": {
                            "basic": {
                                "username": "{token}",
                                "password": ""
                            }
                        }
                    }
                ],
                "check": {
                    "request": "GET /organization",
                    "account": "{id}"
                },
                "actions": [
                    {
                        "name": "get_organization",
                        "request": "GET /organization",
                        "summary": "Read the organization associated with the supplied API key."
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.onfleet.com/reference/authentication",
                    "https://docs.onfleet.com/reference/scope-api-key",
                    "https://docs.onfleet.com/reference/setup-tutorial"
                ],
                "quote": "the key string is the username of the request, and the password is blank"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.onfleet.com/reference/introduction",
                    "https://docs.onfleet.com/reference/organizations",
                    "https://raw.githubusercontent.com/onfleet/pyonfleet/master/onfleet/onfleet.py",
                    "https://raw.githubusercontent.com/onfleet/pyonfleet/master/test/test_onfleet.py"
                ],
                "quote": "organization.get = Request('GET', ['/organization', '/organizations/:orgId'], _session)"
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.onfleet.com/reference/secrets",
                    "https://docs.onfleet.com/reference/validation",
                    "https://docs.onfleet.com/reference/create-webhook",
                    "https://docs.onfleet.com/reference/webhook-payload-examples"
                ],
                "quote": "Each webhook request contains a signature from Onfleet in X-Onfleet-Signature header."
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.onfleet.com/llms.txt"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.onfleet_live_organization_read",
                "detail": "The vendor SDK documents the route and its authenticated response ID. An owner key and a first-party OpenAPI document for the route remain unverified."
            },
            {
                "surface": "events",
                "needs": "events.onfleet_vendor_delivery_and_get_challenge",
                "detail": "Private definitions can verify HMAC SHA-512 over the raw body with a hex-decoded secret. Onfleet publishes unsigned payload examples and challenges the HTTPS receiver using a GET with a check query parameter before activation. Native support still needs a vendor-signed delivery and a compatible registration challenge."
            },
            {
                "surface": "mcp",
                "needs": "mcp.onfleet_first_party_endpoint",
                "detail": "Onfleet publishes an API documentation index. A documented hosted MCP endpoint remains unverified."
            }
        ]
    }
};
