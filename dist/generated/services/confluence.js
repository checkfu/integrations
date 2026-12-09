export default {
    "format": 1,
    "id": "confluence",
    "name": "Confluence",
    "reference": {
        "domain": "atlassian.com",
        "categories": [
            "documentation"
        ],
        "surfaces": {
            "mcp": {
                "url": "https://mcp.atlassian.com/v2/mcp",
                "registration": "client_id_document",
                "accepts": [
                    {
                        "credential": "mcp_sign_in"
                    },
                    {
                        "credential": "mcp_api_token",
                        "send": {
                            "basic": {
                                "username": "{email}",
                                "password": "{token}"
                            }
                        }
                    }
                ]
            },
            "api": {
                "type": "openapi",
                "description": "https://dac-static.atlassian.com/cloud/confluence/openapi-v2.v3.json",
                "base_url": "https://{site}.atlassian.net",
                "document_base_url": "https://{site}.atlassian.net/wiki/api/v2",
                "document_operations": [
                    "getSpaces"
                ],
                "accepts": [
                    {
                        "credential": "api_token",
                        "send": {
                            "basic": {
                                "username": "{email}",
                                "password": "{token}"
                            }
                        }
                    }
                ],
                "check": {
                    "request": "GET /wiki/rest/api/user/current",
                    "expect": {
                        "type": "known"
                    },
                    "account": "{accountId}"
                }
            }
        },
        "settings": [
            {
                "id": "site",
                "label": "Confluence site",
                "placeholder": "your-domain",
                "help": "The first part of your Confluence address. If the address is https://your-domain.atlassian.net, enter your-domain.",
                "pattern": "^[A-Za-z0-9-]+$"
            }
        ],
        "credentials": {
            "mcp_sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with Atlassian",
                "permissions": "What the signed-in person can see and do in Confluence and the other Atlassian products the Rovo MCP server reaches; Atlassian says actions respect the person's existing permissions. This sign-in works on the MCP server only, not on the REST API.",
                "discover": "https://mcp.atlassian.com/v2/mcp"
            },
            "mcp_api_token": {
                "type": "secret",
                "label": "Personal API token (MCP server)",
                "permissions": "What the token's owner can do, limited to the scopes chosen when the token was created. An organization admin must have API token authentication turned on for the Atlassian Rovo MCP server. Sent to the MCP server only.",
                "fields": [
                    {
                        "id": "email",
                        "label": "Atlassian account email",
                        "placeholder": "you@example.com",
                        "help": "The email address of the Atlassian account that owns the token."
                    },
                    {
                        "id": "token",
                        "label": "API token",
                        "secret": true,
                        "help": "Create one at id.atlassian.com/manage/api-tokens, with the scopes the agent needs."
                    }
                ]
            },
            "api_token": {
                "type": "secret",
                "label": "Unscoped personal API token (REST API)",
                "permissions": "Everything the token's owner can do in Confluence through the REST API. Scoped tokens use the Atlassian API gateway with a Cloud ID.",
                "fields": [
                    {
                        "id": "email",
                        "label": "Atlassian account email",
                        "placeholder": "you@example.com",
                        "help": "The email address of the Atlassian account that owns the token."
                    },
                    {
                        "id": "token",
                        "label": "API token",
                        "secret": true,
                        "help": "Select Create API token without scopes at id.atlassian.com/manage/api-tokens."
                    }
                ]
            }
        },
        "sources": {
            "brand": {
                "read": "2026-11-29",
                "from": [
                    "https://www.atlassian.com/software/confluence",
                    "https://support.atlassian.com/confluence-cloud/",
                    "https://status.atlassian.com/",
                    "https://atlassian.design/foundations/logos"
                ]
            },
            "mcp": {
                "read": "2026-11-29",
                "from": [
                    "https://support.atlassian.com/atlassian-ai-gateway/docs/get-started-with-the-atlassian-remote-mcp-server/",
                    "https://support.atlassian.com/atlassian-ai-gateway/docs/configure-authentication-via-api-token/",
                    "https://mcp.atlassian.com/.well-known/oauth-protected-resource"
                ]
            },
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://developer.atlassian.com/cloud/confluence/basic-auth-for-rest-apis/",
                    "https://support.atlassian.com/atlassian-account/docs/manage-api-tokens-for-your-atlassian-account/",
                    "https://support.atlassian.com/atlassian-ai-gateway/docs/configure-authentication-via-api-token/",
                    "https://developer.atlassian.com/cloud/confluence/oauth-2-3lo-apps.md",
                    "https://developer.atlassian.com/cloud/confluence/scopes-for-oauth-2-3LO-and-forge-apps.md"
                ]
            },
            "api": {
                "read": "2026-12-09",
                "from": [
                    "https://dac-static.atlassian.com/cloud/confluence/openapi-v2.v3.json",
                    "https://developer.atlassian.com/cloud/confluence/rest/v1/api-group-users/#api-wiki-rest-api-user-current-get",
                    "https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-space/"
                ]
            },
            "events": {
                "read": "2026-11-29",
                "from": [
                    "https://developer.atlassian.com/cloud/confluence/modules/webhook/"
                ]
            }
        }
    }
};
