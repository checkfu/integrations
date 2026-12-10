export default {
    "format": 1,
    "id": "pipedrive",
    "name": "Pipedrive",
    "reference": {
        "domain": "pipedrive.com",
        "categories": [
            "crm"
        ],
        "surfaces": {
            "mcp": {
                "url": "https://mcp.pipedrive.ai/mcp",
                "registration": "client_id_document",
                "accepts": [
                    {
                        "credential": "mcp_login"
                    }
                ]
            },
            "api": {
                "type": "openapi",
                "description": "https://developers.pipedrive.com/docs/api/v1/openapi.yaml",
                "document_base_url": "https://{company}.pipedrive.com/api/v1",
                "document_operations": [
                    "getCurrentUser"
                ],
                "base_url": "https://{company}.pipedrive.com",
                "accepts": [
                    {
                        "credential": "api_token",
                        "send": {
                            "header": "x-api-token",
                            "value": "{token}"
                        }
                    },
                    {
                        "credential": "app"
                    }
                ],
                "check": {
                    "request": "GET /api/v1/users/me"
                }
            },
            "poll": [
                {
                    "id": "updated_deals",
                    "summary": "Read changed, non-deleted deals visible to the Pipedrive token. Deal records can contain customer and custom field data.",
                    "credential": "api_token",
                    "request": "GET /api/v2/deals",
                    "query": {
                        "sort_by": "update_time",
                        "sort_direction": "asc",
                        "limit": 10
                    },
                    "page_size_parameter": "limit",
                    "items": "data",
                    "item_id": "id",
                    "occurred_at": {
                        "unit": "iso",
                        "value": "update_time"
                    },
                    "cursor": {
                        "kind": "watermark",
                        "parameter": "updated_since",
                        "page_parameter": "cursor",
                        "precision_ms": 1,
                        "next": {
                            "token_field": "additional_data.next_cursor"
                        }
                    },
                    "examples": [
                        {
                            "source": "https://developers.pipedrive.com/docs/api/v1/openapi-v2.yaml",
                            "inputs": {},
                            "settings": {
                                "company": "mycompany"
                            },
                            "host": "mycompany.pipedrive.com",
                            "request": {
                                "url": "https://mycompany.pipedrive.com/api/v2/deals?sort_by=update_time&sort_direction=asc&limit=10&updated_since=2021-01-01T00%3A00%3A00.999Z"
                            },
                            "start": "2021-01-01T00:00:01Z",
                            "body": {
                                "success": true,
                                "data": [
                                    {
                                        "id": 1,
                                        "title": "Deal Title",
                                        "update_time": "2021-01-01T00:00:00Z",
                                        "status": "open"
                                    }
                                ],
                                "additional_data": {
                                    "next_cursor": "eyJmaWVsZCI6ImlkIiwiZmllbGRWYWx1ZSI6Nywic29ydERpcmVjdGlvbiI6ImFzYyIsImlkIjo3fQ"
                                }
                            }
                        }
                    ]
                }
            ]
        },
        "settings": [
            {
                "id": "company",
                "label": "Pipedrive company domain",
                "placeholder": "mycompany",
                "help": "The first part of your Pipedrive address. If the address is https://mycompany.pipedrive.com, enter mycompany.",
                "pattern": "^[A-Za-z0-9-]+$"
            }
        ],
        "credentials": {
            "mcp_login": {
                "type": "oauth_discovered",
                "label": "Sign in to Pipedrive",
                "discover": "https://mcp.pipedrive.ai/mcp",
                "permissions": "Whatever the Pipedrive user who signs in is allowed to do: the support page says access follows the user's existing permissions in Pipedrive."
            },
            "api_token": {
                "type": "secret",
                "label": "Pipedrive API token",
                "permissions": "Full access to everything the Pipedrive user who owns the token can reach, in one company. The token belongs to one user, only one is active at a time, and changing it breaks every integration using the old one.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API token",
                        "secret": true
                    }
                ]
            },
            "app": {
                "type": "oauth",
                "label": "Sign in with your Pipedrive app",
                "permissions": "The scopes listed, as the Pipedrive user who signs in; users accept or deny all of an app's scopes together. Access tokens last 60 minutes and are renewed for you; the renewal key expires if unused for 60 days, after which the user signs in again.",
                "authorization_url": "https://oauth.pipedrive.com/oauth/authorize",
                "token_url": "https://oauth.pipedrive.com/oauth/token",
                "client_auth": "client_secret_basic",
                "scopes": [
                    "base",
                    "deals:full",
                    "contacts:full",
                    "activities:full",
                    "leads:full",
                    "products:full",
                    "users:read",
                    "search:read",
                    "webhooks:full"
                ],
                "client": {
                    "setup": [
                        "In Pipedrive, open Settings from your profile name, choose your company name and then Developer Hub, click Create an app, then Create public app. Enter an app name and, as the callback URL, {redirect_url}.",
                        "On the OAuth & access scopes tab, select the scopes the app needs, then copy the client ID and client secret."
                    ]
                }
            }
        },
        "sources": {
            "brand": {
                "read": "2026-11-29",
                "from": [
                    "https://www.pipedrive.com/",
                    "https://www.pipedrive.com/en/newsroom",
                    "https://www.pipedrive.com/en/newsroom/press-kit",
                    "https://www.pipedrive.com/en/pricing",
                    "https://developers.pipedrive.com",
                    "https://developers.pipedrive.com/docs/api/v1",
                    "https://status.pipedrive.com/",
                    "https://support.pipedrive.com/en"
                ]
            },
            "credentials": {
                "read": "2026-11-29",
                "from": [
                    "https://pipedrive.readme.io/docs/core-api-concepts-authentication",
                    "https://pipedrive.readme.io/docs/marketplace-oauth-authorization",
                    "https://pipedrive.readme.io/docs/marketplace-scopes-and-permissions-explanations",
                    "https://pipedrive.readme.io/docs/marketplace-registering-the-app",
                    "https://support.pipedrive.com/en/article/mcp-chatgpt"
                ]
            },
            "mcp": {
                "read": "2026-11-29",
                "from": [
                    "https://support.pipedrive.com/en/article/mcp-chatgpt",
                    "https://www.pipedrive.com/en/features/mcp-server"
                ]
            },
            "api": {
                "read": "2026-12-09",
                "from": [
                    "https://developers.pipedrive.com/docs/api/v1/openapi.yaml",
                    "https://developers.pipedrive.com/docs/api/v1/Users",
                    "https://pipedrive.readme.io/docs/core-api-concepts-authentication"
                ]
            },
            "events": {
                "read": "2026-11-29",
                "from": [
                    "https://developers.pipedrive.com/docs/api/v1/Webhooks",
                    "https://pipedrive.readme.io/docs/guide-for-webhooks-v2"
                ]
            },
            "poll": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.pipedrive.com/docs/api/v1/Deals#getDeals",
                    "https://developers.pipedrive.com/docs/api/v1/openapi-v2.yaml"
                ],
                "quote": "The value of the `next_cursor` field will be `null` if you have reached the end of the dataset"
            }
        },
        "gaps": [
            {
                "surface": "poll",
                "needs": "poll.pipedrive_owner_deals_receipt",
                "detail": "The vendor's v2 OpenAPI deal and cursor example is covered. An authenticated account with a nonempty second page remains pending."
            }
        ]
    }
};
