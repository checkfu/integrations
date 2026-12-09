export default {
    "format": 1,
    "id": "sparkpost",
    "name": "SparkPost",
    "reference": {
        "domain": "sparkpost.com",
        "categories": [
            "email",
            "communications"
        ],
        "settings": [
            {
                "id": "region",
                "label": "SparkPost account region",
                "default": "us",
                "choices": [
                    {
                        "value": "us",
                        "label": "United States",
                        "hosts": {
                            "api": "api.sparkpost.com",
                            "mcp": "mcp.sparkpost.com"
                        }
                    },
                    {
                        "value": "eu",
                        "label": "European Union",
                        "hosts": {
                            "api": "api.eu.sparkpost.com",
                            "mcp": "mcp.eu.sparkpost.com"
                        }
                    }
                ]
            }
        ],
        "credentials": {
            "account_key": {
                "type": "secret",
                "label": "SparkPost API key",
                "permissions": "Use a key from the selected region with permission to read the account. Additional access depends on the key's grants.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API key",
                        "secret": true,
                        "help": "Create or select the key in API Keys on the SparkPost account."
                    }
                ]
            },
            "mcp_sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in to SparkPost MCP",
                "discover": "https://{region.mcp}/mcp",
                "registration": "dynamic",
                "permissions": "Select the permissions to grant during SparkPost consent. The vendor limits those permissions to the capabilities of the signed-in user."
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://developers.sparkpost.com/api/account/",
                "base_url": "https://{region.api}/api/v1",
                "headers": {
                    "Accept": "application/json"
                },
                "accepts": [
                    {
                        "credential": "account_key",
                        "send": {
                            "header": "Authorization",
                            "value": "{token}"
                        }
                    }
                ],
                "check": {
                    "examples": [
                        {
                            "credential": "account_key",
                            "settings": {
                                "region": "eu"
                            },
                            "credential_values": {
                                "token": "fixture"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://api.eu.sparkpost.com/api/v1/account"
                            },
                            "auth_headers": {
                                "Authorization": "fixture"
                            },
                            "response": {
                                "body": {
                                    "results": {
                                        "customer_id": 123,
                                        "status": "active"
                                    }
                                },
                                "account": "123"
                            },
                            "action": "get_account"
                        }
                    ],
                    "request": "GET /account",
                    "account": "{results.customer_id}"
                },
                "actions": [
                    {
                        "name": "get_account",
                        "request": "GET /account",
                        "summary": "Read the selected SparkPost account without requesting quota usage.",
                        "response_media_type": "application/json"
                    }
                ]
            },
            "mcp": {
                "url": "https://{region.mcp}/mcp",
                "registration": "dynamic",
                "accepts": [
                    {
                        "credential": "mcp_sign_in"
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://developers.sparkpost.com/api/",
                    "https://developers.sparkpost.com/api/account/"
                ]
            },
            "mcp": {
                "read": "2026-12-08",
                "from": [
                    "https://developers.sparkpost.com/mcp-server/",
                    "https://mcp.sparkpost.com/.well-known/oauth-protected-resource/mcp",
                    "https://api.sparkpost.com/.well-known/oauth-authorization-server",
                    "https://mcp.eu.sparkpost.com/.well-known/oauth-protected-resource/mcp",
                    "https://api.eu.sparkpost.com/.well-known/oauth-authorization-server"
                ]
            },
            "events": {
                "read": "2026-12-08",
                "from": [
                    "https://developers.sparkpost.com/api/webhooks/"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.sparkpost_regional_owner_receipt",
                "detail": "Verify the authenticated account receipt with a permitted key in its own region. Enterprise accounts can require a tenant-specific endpoint."
            },
            {
                "surface": "mcp",
                "needs": "mcp.sparkpost_owner_consent",
                "detail": "Both standard regions advertised dynamic client registration with S256. Check consent, a scoped account read and revocation. Enterprise tenants have separate URLs."
            },
            {
                "surface": "events",
                "needs": "events.sparkpost_batch_authentication",
                "detail": "The event hook can carry a shared token and each event carries its own ID under one of several event wrappers. Verify all supported wrappers, the chosen authentication mode, replay behavior and owner-account removal."
            }
        ]
    }
};
