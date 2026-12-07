export default {
    "format": 1,
    "id": "beehiiv",
    "name": "Beehiiv",
    "surfaces": {
        "webhook": {
            "setup": "import",
            "secretPrefixes": [
                "whsec_"
            ]
        }
    },
    "reference": {
        "domain": "beehiiv.com",
        "categories": [
            "email",
            "marketing"
        ],
        "settings": [
            {
                "id": "publication_id",
                "label": "Beehiiv publication ID",
                "placeholder": "pub_00000000-0000-4000-8000-000000000000",
                "pattern": "^pub_[0-9A-Fa-f-]+$",
                "help": "Use the prefixed publication ID for the publication that the key is scoped to."
            }
        ],
        "credentials": {
            "publication_key": {
                "type": "secret",
                "label": "Beehiiv publication-scoped API key",
                "permissions": "Create a key restricted to this one publication. That restriction limits which publication a key can reach. Other API operations within the publication may still be authorized. The catalog reads its publication metadata.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Publication API key",
                        "secret": true,
                        "help": "In Workspace Settings, open API and create a key restricted to the selected publication. Copy it before leaving the page."
                    }
                ]
            },
            "docs_oauth": {
                "type": "oauth_discovered",
                "label": "Connect to Beehiiv developer documentation",
                "discover": "https://developers.beehiiv.com/_mcp/server",
                "registration": "client_id_document",
                "permissions": "The documentation server lists four discovery tools for searching, querying, and fetching developer documentation. Publication API credentials and scopes are separate."
            },
            "signing_secret": {
                "type": "secret",
                "label": "Beehiiv webhook signing secret",
                "permissions": "Verifies deliveries for one webhook endpoint in the selected publication.",
                "fields": [
                    {
                        "id": "secret",
                        "label": "Webhook signing secret",
                        "secret": true,
                        "help": "Copy the signing secret from the endpoint details in Settings, then Webhooks."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://developers.beehiiv.com/api-reference/publications/show",
                "base_url": "https://api.beehiiv.com/v2",
                "accepts": [
                    {
                        "credential": "publication_key",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /publications/{publication_id}",
                    "account": "{data.id}",
                    "response_fields": [
                        "data.id",
                        "data.name"
                    ]
                },
                "actions": [
                    {
                        "name": "get_publication",
                        "request": "GET /publications/{publication_id}",
                        "summary": "Read the selected publication's ID, name, organization name, referral-program flag, and creation time. The request omits the optional subscriber and engagement statistics expansion."
                    }
                ]
            },
            "mcp": {
                "url": "https://developers.beehiiv.com/_mcp/server",
                "registration": "client_id_document",
                "accepts": [
                    {
                        "credential": "docs_oauth"
                    }
                ]
            },
            "events": {
                "accepts": [
                    {
                        "credential": "signing_secret"
                    }
                ],
                "requires": "Beehiiv Lite or higher, with permission to manage webhooks for the selected publication.",
                "setup": [
                    "In the publication, open Settings, then Webhooks, and create an endpoint.",
                    "Use this callback URL: {events_url}",
                    "Select the event and copy the endpoint's signing secret from its details."
                ],
                "verify": {
                    "type": "hmac_sha256",
                    "encoding": "base64",
                    "header": "svix-signature",
                    "header_format": "v1,{signature}",
                    "header_separator": " ",
                    "signing_id": "{header.svix-id}",
                    "signed_content": "{header.svix-id}.{header.svix-timestamp}.{body}",
                    "secret": {
                        "strip_prefix": "whsec_",
                        "decode": "base64"
                    },
                    "timestamp": {
                        "value": "{header.svix-timestamp}",
                        "unit": "s",
                        "tolerance_seconds": 300
                    }
                },
                "event_type": "{body.event_type}",
                "event_id": "{body.uid}",
                "field_formats": {
                    "id": "opaque_id"
                },
                "types": [
                    {
                        "type": "post.sent",
                        "summary": "A publication sends a post."
                    },
                    {
                        "type": "subscription.confirmed",
                        "summary": "A subscriber confirms their subscription."
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.beehiiv.com/welcome/create-an-api-key"
                ],
                "quote": "The beehiiv API key is used as the Bearer Token for all requests."
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.beehiiv.com/api-reference/publications/show",
                    "https://developers.beehiiv.com/api-reference/publications/show.md"
                ],
                "quote": "A unique prefixed id of the publication"
            },
            "oauth": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.beehiiv.com/oauth2/"
                ],
                "quote": "For more information about registering an OAuth client, contact"
            },
            "openapi": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.beehiiv.com/llms.txt",
                    "https://developers.beehiiv.com/openapi.json"
                ]
            },
            "docs_mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.beehiiv.com/llms.txt",
                    "https://developers.beehiiv.com/.well-known/oauth-protected-resource/_mcp/server",
                    "https://developers.beehiiv.com/.well-known/oauth-authorization-server/_mcp/oauth"
                ],
                "quote": "client_id_metadata_document_supported"
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.beehiiv.com/webhooks/",
                    "https://developers.beehiiv.com/webhooks/post/sent",
                    "https://developers.beehiiv.com/webhooks/subscription/confirmed",
                    "https://developers.beehiiv.com/api-reference/webhooks/create",
                    "https://developers.beehiiv.com/api-reference/webhooks/delete"
                ],
                "quote": "svix-signature"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.beehiiv_scoped_owner_receipt",
                "detail": "An anonymous read for a synthetic publication returned 401 with INVALID_API_KEY. The documented response identifies the selected publication. The key guide documents a 404 for out-of-scope publications, the same response as for a missing publication. Both outcomes await an owner-issued key. The named request pins its publication to the setup setting, which the generated OpenAPI action cannot represent. The full vendor OpenAPI describes broader operations and remains source evidence."
            },
            {
                "surface": "sign-in",
                "needs": "oauth.beehiiv_client_registration",
                "detail": "Beehiiv tells external integration builders to use OAuth2 and contact Support to register a client. Its authorization and token routes are under https://app.beehiiv.com/oauth, and the read requires publications:read. Client approval, configured redirect, token exchange, and owner consent remain unverified."
            },
            {
                "surface": "mcp",
                "needs": "mcp.beehiiv_documentation_consent",
                "detail": "The documentation MCP initialized anonymously and listed searchDocs, keywordSearch, askDocs, and fetchPage. The resource metadata identifies a separate issuer that advertises Client ID Metadata Documents and S256. OAuth consent and tool execution remain unverified."
            },
            {
                "surface": "events",
                "needs": "events.beehiiv_owner_lifecycle",
                "detail": "Beehiiv documents publication-scoped create and remove routes on Lite or higher. The create response does not show the signing secret, which the dashboard exposes. The Svix SDK fixture checks the verification recipe. Owner-authorized registration, delivered headers, and cleanup remain unverified."
            }
        ]
    }
};
