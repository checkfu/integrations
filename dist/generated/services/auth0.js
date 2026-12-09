export default {
    "format": 1,
    "id": "auth0",
    "name": "Auth0",
    "reference": {
        "domain": "auth0.com",
        "categories": [
            "authentication"
        ],
        "surfaces": {
            "api": {
                "type": "openapi",
                "description": "https://auth0.com/docs/oas/management/v2/management-api-oas.json",
                "document_base_url": "https://{tenant_domain}/api/v2",
                "document_operations": [
                    "tenant_settings_route"
                ],
                "base_url": "https://{tenant_domain}",
                "accepts": [
                    {
                        "credential": "management_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /api/v2/tenants/settings",
                    "name": "{friendly_name}"
                }
            }
        },
        "settings": [
            {
                "id": "tenant_domain",
                "label": "Auth0 tenant domain",
                "placeholder": "example-tenant.auth0.com",
                "help": "The domain of your tenant, such as example-tenant.auth0.com or, with a region, example-tenant.au.auth0.com, or a custom domain of your tenant such as login.example.com.",
                "host": {
                    "suffixes": [
                        "auth0.com"
                    ],
                    "owner_named": true
                }
            }
        ],
        "credentials": {
            "management_token": {
                "type": "secret",
                "label": "Management API access token",
                "permissions": "Acts on the one Auth0 tenant it was issued for, with the scopes granted to it: it can call the Management API operations those scopes allow, which can include reading and changing users, applications, connections and tenant settings. Auth0 issues these tokens for a limited time, so a new one is needed when it ends.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Access token",
                        "secret": true,
                        "help": "A Management API access token for your tenant, issued with the Management API as its audience. Auth0's dashboard offers one for testing; for production request one with a machine-to-machine application."
                    }
                ]
            }
        },
        "sources": {
            "settings": {
                "read": "2026-11-30",
                "from": [
                    "https://auth0.com/docs/get-started/auth0-overview/create-tenants",
                    "https://auth0.com/docs/customize/custom-domains"
                ]
            },
            "credentials": {
                "read": "2026-11-29",
                "from": [
                    "https://auth0.com/docs/api/management/v2",
                    "https://auth0.com/docs/get-started/authentication-and-authorization-flow/client-credentials-flow/call-your-api-using-the-client-credentials-flow"
                ]
            },
            "api": {
                "read": "2026-11-29",
                "from": [
                    "https://auth0.com/docs/api/management/v2",
                    "https://auth0.com/docs/api/management/v2/tenants/tenant-settings-route"
                ]
            },
            "events": {
                "read": "2026-11-29",
                "from": [
                    "https://auth0.com/docs/customize/log-streams/custom-log-streams"
                ]
            },
            "mcp": {
                "read": "2026-11-29",
                "from": [
                    "https://github.com/auth0/auth0-mcp-server",
                    "https://auth0.com/docs/get-started/auth0-mcp-server"
                ]
            }
        }
    }
};
