export default {
    "format": 1,
    "id": "bitly",
    "name": "Bitly",
    "reference": {
        "domain": "bitly.com",
        "categories": [
            "marketing"
        ],
        "credentials": {
            "access_token": {
                "type": "secret",
                "label": "Bitly access token",
                "permissions": "The token acts as the Bitly user who generated it. The credential check and group action use read endpoints.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Access token",
                        "secret": true,
                        "help": "Generate a generic access token in your Bitly API settings."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://api-ssl.bitly.com/v4",
                "accepts": [
                    {
                        "credential": "access_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /user",
                    "account": "{login}"
                },
                "actions": [
                    {
                        "name": "get_group",
                        "request": "GET /groups/{group_guid}",
                        "summary": "Read one Bitly group by its GUID.",
                        "input": {
                            "group_guid": {
                                "type": "string",
                                "description": "The Bitly GUID of the group to read.",
                                "required": true,
                                "in": "path"
                            }
                        }
                    }
                ]
            },
            "mcp": {
                "url": "https://api-ssl.bitly.com/v4/mcp",
                "accepts": [
                    {
                        "credential": "access_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://dev.bitly.com/docs/getting-started/authentication/"
                ],
                "quote": "Authorization: Bearer {token}"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://dev.bitly.com/api-reference/"
                ]
            },
            "openapi": {
                "read": "2026-12-07",
                "from": [
                    "https://dev.bitly.com/v4/v4.json"
                ]
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://dev.bitly.com/docs/tutorials/create-a-webhook/",
                    "https://dev.bitly.com/api-reference/"
                ],
                "quote": "Bitly currently supports API Key, HTTP Basic Auth, and OAuth 2.0 client credentials grant for posting webhook events."
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://dev.bitly.com/bitly-mcp/using-the-bitly-mcp-server/configuration-details/"
                ],
                "quote": "Bearer YOUR_BITLY_AUTH_TOKEN"
            },
            "mcp_oauth": {
                "read": "2026-12-07",
                "from": [
                    "https://dev.bitly.com/bitly-mcp/overview/mcp-changelog/",
                    "https://dev.bitly.com/bitly-mcp/using-the-bitly-mcp-server/configuration-details/",
                    "https://api-ssl.bitly.com/.well-known/oauth-protected-resource",
                    "https://api-ssl.bitly.com/.well-known/oauth-authorization-server"
                ],
                "quote": "https://api-ssl.bitly.com/oauth/access_token"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.openapi_operation_selection",
                "detail": "The full Bitly OpenAPI document exceeds the compiled tool limit when imported without an operation selection. Selecting getUser and getGroup imports successfully."
            },
            {
                "surface": "events",
                "needs": "events.authenticated_delivery_fixture",
                "detail": "Bitly registers webhooks through POST /v4/webhooks and can send a verification ping. The vendor describes callback credentials and provides a payload example. An authenticated delivery fixture compatible with the verifier remains unqualified."
            },
            {
                "surface": "mcp",
                "needs": "mcp.oauth_discovery",
                "detail": "Bitly documents dynamic registration. The MCP challenge uses as_uri, and the discovery metadata and setup guide publish different token endpoint paths. This definition uses the documented bearer token mode."
            }
        ]
    }
};
