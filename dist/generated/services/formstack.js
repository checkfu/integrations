export default {
    "format": 1,
    "id": "formstack",
    "name": "Formstack",
    "reference": {
        "domain": "formstack.com",
        "categories": [
            "forms"
        ],
        "credentials": {
            "personal_token": {
                "type": "secret",
                "label": "Formstack Forms V2025 personal access token",
                "permissions": "The token inherits the issuing user's Formstack permissions. The named action reads details for a single visible form. Field definitions are omitted by default.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Personal access token",
                        "secret": true,
                        "help": "A Forms API add-on and permission to generate tokens are required. Ask an organization administrator to enable token creation if necessary, then generate a token under Access Tokens."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://developers.formstack.com/reference/api-overview",
                "base_url": "https://www.formstack.com/api/v2025",
                "accepts": [
                    {
                        "credential": "personal_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /forms?pageNumber=1&pageSize=10",
                    "expect": {
                        "pagination.pageNumber": 1
                    },
                    "response_fields": [
                        "pagination.totalElements"
                    ]
                },
                "actions": [
                    {
                        "name": "get_form",
                        "request": "GET /forms/{id}",
                        "summary": "Read details for one visible form by numeric ID. Fields are omitted by default.",
                        "input": {
                            "id": {
                                "type": "integer",
                                "in": "path",
                                "required": true,
                                "description": "Numeric Formstack form ID."
                            }
                        }
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.formstack.com/reference/authentication",
                    "https://developers.formstack.com/reference/api-overview",
                    "https://help.formstack.com/hc/en-us/articles/44593278449555-Formstack-Personal-Access-Tokens"
                ],
                "quote": "Personal Access Tokens are tied to a Formstack user and follow Formstack (in-app) user permissions."
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.formstack.com/reference/getformslist-1.md",
                    "https://developers.formstack.com/reference/getformdetails-1.md"
                ],
                "quote": "Number of forms to return per page"
            },
            "older_api": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.formstack.com/v2.0/reference/api-overview",
                    "https://developers.formstack.com/v2.0/reference/authorization"
                ],
                "quote": "The REST API uses OAuth2 access tokens for this purpose."
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.formstack.com/reference/createwebhook-1",
                    "https://developers.formstack.com/reference/webhook",
                    "https://help.formstack.com/hc/en-us/articles/44592535914387-WebHook-Submit-Actions"
                ],
                "quote": "If left blank, X-FS-Signature will be used as the HMAC header."
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.formstack.com/reference/api-overview",
                    "https://developers.formstack.com/llms.txt"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.formstack_v2025_live_token",
                "detail": "Anonymous access to the limited Forms list returned 401. A token in an enabled account remains untested. The owner-provisioned V2025 PAT flow is separate from V2 OAuth, and the published per-operation OpenAPI excerpts remain reference evidence."
            },
            {
                "surface": "mcp",
                "needs": "mcp.formstack_hosted_endpoint",
                "detail": "The vendor publishes an AI-readable documentation index. A first-party hosted MCP connection remains unverified."
            },
            {
                "surface": "events",
                "needs": "events.formstack_signed_fixture",
                "detail": "V2025 creates webhooks under a form and accepts a named HMAC secret and optional custom header. The default header is X-FS-Signature. A signed vendor delivery, secret lifecycle, and automatic setup remain unqualified."
            }
        ]
    }
};
