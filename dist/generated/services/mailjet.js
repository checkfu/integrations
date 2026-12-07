export default {
    "format": 1,
    "id": "mailjet",
    "name": "Mailjet",
    "reference": {
        "domain": "mailjet.com",
        "categories": [
            "email"
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Mailjet API key and secret",
                "permissions": "The key pair grants access to the Mailjet account or subaccount that issued it. The credential check and read action return contact list metadata.",
                "fields": [
                    {
                        "id": "public_key",
                        "label": "Public API key"
                    },
                    {
                        "id": "private_key",
                        "label": "Private API key",
                        "secret": true,
                        "help": "Find the private key in API Keys in the Mailjet dashboard."
                    }
                ]
            }
        },
        "settings": [
            {
                "id": "region",
                "label": "Mailjet API environment",
                "help": "Choose US architecture if Mailjet provisioned your account there.",
                "default": "standard",
                "choices": [
                    {
                        "value": "standard",
                        "label": "Standard",
                        "hosts": {
                            "api": "api.mailjet.com"
                        }
                    },
                    {
                        "value": "us",
                        "label": "US architecture",
                        "hosts": {
                            "api": "api.us.mailjet.com"
                        }
                    }
                ]
            }
        ],
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://dev.mailjet.com/docs/api-reference",
                "base_url": "https://{region.api}",
                "headers": {
                    "Accept": "application/json"
                },
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "basic": {
                                "username": "{public_key}",
                                "password": "{private_key}"
                            }
                        }
                    }
                ],
                "check": {
                    "request": "GET /v3/REST/contactslist?Limit=1",
                    "expect": {
                        "Count": [
                            0,
                            1
                        ]
                    }
                },
                "actions": [
                    {
                        "name": "get_contact_list",
                        "request": "GET /v3/REST/contactslist/{list_id}",
                        "summary": "Read metadata for a single Mailjet contact list.",
                        "input": {
                            "list_id": {
                                "type": "integer",
                                "description": "The numeric contact list ID.",
                                "required": true,
                                "in": "path"
                            }
                        }
                    }
                ]
            },
            "mcp": {
                "url": "https://dev.mailjet.com/mcp"
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://dev.mailjet.com/docs/api-reference",
                    "https://dev.mailjet.com/docs/email-api/email-api-overview/authentication"
                ],
                "quote": "Your API Key is the username and your Secret Key is the password."
            },
            "settings": {
                "read": "2026-12-07",
                "from": [
                    "https://dev.mailjet.com/docs/email-api/developer-tools/go",
                    "https://raw.githubusercontent.com/mailjet/mailjet-apiv3-go/master/README.md"
                ],
                "quote": "the URL value you need to set is https://api.us.mailjet.com"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://dev.mailjet.com/docs/api-reference/email-api/categories/contacts",
                    "https://dev.mailjet.com/docs/api-reference/email-api/email-api-overview/pagination",
                    "https://dev.mailjet.com/_bundle/openapi/openapi-mailjet.yaml"
                ]
            },
            "openapi": {
                "read": "2026-12-07",
                "from": [
                    "https://dev.mailjet.com/llms.txt",
                    "https://dev.mailjet.com/_bundle/openapi/openapi-mailjet.yaml"
                ]
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://dev.mailjet.com/docs/email-api/webhooks/webhooks-overview"
                ],
                "quote": "We strongly recommend using a secure (HTTPS) URL in combination with a basic authentication"
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://dev.mailjet.com/docs/email-api/developer-tools/mcp-server"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.openapi_json_document",
                "detail": "The vendor publishes an OpenAPI YAML document. A vendor-published JSON description remains unverified."
            },
            {
                "surface": "events",
                "needs": "events.basic_auth_delivery",
                "detail": "Mailjet documents webhook registration through eventcallbackurl and HTTPS Basic authentication through callback URL credentials. Delivery proof remains unqualified without a vendor-authenticated request fixture."
            },
            {
                "surface": "mcp",
                "needs": "mcp.local_process",
                "detail": "The remote MCP serves public documentation and API descriptions. Mailjet's account-data MCP runs as a separate local process using Mailjet API credentials. Anonymous initialization, listing, and a read of public API descriptions passed on 2026-12-07. The advertised OAuth issuer has not qualified."
            }
        ]
    }
};
