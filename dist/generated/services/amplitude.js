export default {
    "format": 1,
    "id": "amplitude",
    "name": "Amplitude",
    "reference": {
        "domain": "amplitude.com",
        "categories": [
            "analytics"
        ],
        "settings": [
            {
                "id": "region",
                "label": "Amplitude data region",
                "help": "Select the data residency of the organization that granted access.",
                "default": "us",
                "choices": [
                    {
                        "value": "us",
                        "label": "US",
                        "hosts": {
                            "api": "developer-api.amplitude.com",
                            "mcp": "mcp.amplitude.com"
                        },
                        "surfaces": [
                            "api",
                            "mcp"
                        ]
                    },
                    {
                        "value": "eu",
                        "label": "EU",
                        "hosts": {
                            "api": "developer-api.eu.amplitude.com",
                            "mcp": "mcp.eu.amplitude.com"
                        },
                        "surfaces": [
                            "api",
                            "mcp"
                        ]
                    }
                ]
            }
        ],
        "credentials": {
            "developer_token": {
                "type": "secret",
                "label": "Amplitude Developer API token",
                "permissions": "Use a Personal Access Token with projects:read. The check reads the credential's organization and granted scope metadata. The response also contains the authenticated principal's login ID.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Developer API token",
                        "secret": true,
                        "help": "Paste the raw Personal Access Token beginning with amp_ for the correct organization. Leave out the Bearer and PAT= prefixes."
                    }
                ]
            },
            "mcp_login": {
                "type": "oauth_discovered",
                "label": "Sign in to Amplitude MCP",
                "discover": "https://{region.mcp}/mcp",
                "registration": "client_id_document",
                "permissions": "An active Amplitude account and permission for the selected projects are required. Discovery advertises all:read and all:write. Available tools can read behavioral analytics, and write features depend on Amplitude roles and settings."
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://{region.api}",
                "url": "https://amplitude.com/docs/apis/developer/projects/get-authenticated-context",
                "accepts": [
                    {
                        "credential": "developer_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer PAT={token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /v1/context",
                    "account": "{data.org.id}",
                    "expect": {
                        "data.principal.auth_type": "pat"
                    },
                    "response_fields": [
                        "data.org.id",
                        "data.principal.auth_type",
                        "data.principal.scopes"
                    ]
                }
            },
            "mcp": {
                "url": "https://{region.mcp}/mcp",
                "registration": "client_id_document",
                "accepts": [
                    {
                        "credential": "mcp_login"
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://amplitude.com/docs/apis/developer",
                    "https://amplitude.com/docs/apis/developer/projects/get-authenticated-context",
                    "https://www.amplitude.com/docs/developers/cli/authentication"
                ],
                "quote": "normalizes it to"
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://amplitude.com/docs/amplitude-ai/amplitude-mcp/other-clients",
                    "https://amplitude.com/docs/amplitude-ai/amplitude-mcp/service-accounts",
                    "https://mcp.amplitude.com/.well-known/oauth-protected-resource/mcp",
                    "https://mcp.amplitude.com/.well-known/oauth-authorization-server",
                    "https://mcp.eu.amplitude.com/.well-known/oauth-protected-resource/mcp",
                    "https://mcp.eu.amplitude.com/.well-known/oauth-authorization-server"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.amplitude_owner_context_and_openapi_projection",
                "detail": "Both regional Developer API context endpoints returned 401 without a token. The bounded check projects the organization ID from the documented response. A positive token receipt is pending. The full Developer API includes write scopes and no OpenAPI import is qualified here."
            },
            {
                "surface": "mcp",
                "needs": "mcp.amplitude_account_consent",
                "detail": "Both regional endpoints returned 401 and disclosed resource-bound authorization metadata with client ID metadata-document support. Browser consent and authenticated tool access remain unverified. The separate Amplitude documentation server can answer anonymously."
            }
        ]
    }
};
