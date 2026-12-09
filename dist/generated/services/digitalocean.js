export default {
    "format": 1,
    "id": "digitalocean",
    "name": "DigitalOcean",
    "reference": {
        "domain": "digitalocean.com",
        "categories": [
            "hosting"
        ],
        "surfaces": {
            "mcp": {
                "url": "https://mcp.digitalocean.com/mcp",
                "registration": "dynamic",
                "accepts": [
                    {
                        "credential": "token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ]
            },
            "api": {
                "type": "openapi",
                "description": "https://api-engineering.nyc3.digitaloceanspaces.com/spec-ci/DigitalOcean-public.v2.yaml",
                "document_operations": [
                    "account_get"
                ],
                "base_url": "https://api.digitalocean.com",
                "accepts": [
                    {
                        "credential": "token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    },
                    {
                        "credential": "app",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {access_token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /v2/account",
                    "account": "{account.email}"
                }
            }
        },
        "credentials": {
            "token": {
                "type": "secret",
                "label": "Personal access token",
                "permissions": "Lets the holder do what the token's scopes allow on the account or team it was made for, up to full read and write access to every team resource. The token page says tokens function like passwords.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Personal access token",
                        "secret": true
                    }
                ]
            },
            "app": {
                "type": "oauth",
                "label": "Sign in with your own DigitalOcean OAuth app",
                "permissions": "What the signed-in person approves on the consent screen, as their own DigitalOcean account or team. Tokens it makes start with doo_v1_ and are renewed with a refresh token that works once.",
                "authorization_url": "https://cloud.digitalocean.com/v1/oauth/authorize",
                "token_url": "https://cloud.digitalocean.com/v1/oauth/token",
                "scopes": [],
                "refresh": {
                    "rotates": true
                },
                "client": {
                    "setup": [
                        "Open https://cloud.digitalocean.com/account/api/applications/new and register a new application.",
                        "Give it the callback URL {redirect_url}.",
                        "Copy the client ID and the client secret."
                    ]
                }
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-11-29",
                "from": [
                    "https://docs.digitalocean.com/reference/api/create-personal-access-token/",
                    "https://docs.digitalocean.com/reference/api/oauth/",
                    "https://docs.digitalocean.com/reference/api/scopes/"
                ]
            },
            "mcp": {
                "read": "2026-11-29",
                "from": [
                    "https://docs.digitalocean.com/reference/mcp/configure-mcp/"
                ]
            },
            "api": {
                "read": "2026-11-29",
                "from": [
                    "https://api-engineering.nyc3.digitaloceanspaces.com/spec-ci/DigitalOcean-public.v2.yaml",
                    "https://raw.githubusercontent.com/digitalocean/openapi/main/specification/DigitalOcean-public.v2.yaml",
                    "https://raw.githubusercontent.com/digitalocean/openapi/main/specification/resources/account/account_get.yml"
                ]
            }
        }
    }
};
