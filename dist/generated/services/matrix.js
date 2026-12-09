export default {
    "format": 1,
    "id": "matrix",
    "name": "Matrix",
    "reference": {
        "domain": "matrix.org",
        "categories": [
            "chat"
        ],
        "settings": [
            {
                "id": "host",
                "label": "Matrix homeserver hostname",
                "placeholder": "matrix.example.com",
                "help": "Enter the hostname from your client's homeserver URL or the hostname in m.homeserver.base_url from Matrix client discovery. Use a public HTTPS homeserver that serves /_matrix at the root on port 443.",
                "host": {
                    "owner_named": true
                }
            }
        ],
        "credentials": {
            "access_token": {
                "type": "secret",
                "label": "Matrix access token",
                "permissions": "The token can act with the permissions of its Matrix session. Use a dedicated non-admin account with access to only the rooms it needs.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Access token",
                        "secret": true,
                        "help": "Sign in to the chosen homeserver. In Element Web or Desktop, open Settings, Help & About, Advanced, and copy the session's access token. Session tokens issued by Matrix Authentication Service can expire."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "openapi",
                "description": "https://spec.matrix.org/v1.18/client-server-api/api.json",
                "document_operations": [
                    "getTokenOwner"
                ],
                "base_url": "https://{host}",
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
                    "request": "GET /_matrix/client/v3/account/whoami",
                    "account": "{user_id}"
                },
                "actions": [
                    {
                        "name": "get_homeserver_capabilities",
                        "request": "GET /_matrix/client/v3/capabilities",
                        "summary": "Read the feature flags and capabilities reported by this homeserver for the current account."
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://spec.matrix.org/v1.18/client-server-api/#using-access-tokens",
                    "https://docs.element.io/latest/element-support/frequently-asked-questions/"
                ],
                "quote": "Authorization: Bearer TheTokenHere"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://spec.matrix.org/v1.18/client-server-api/#well-known-uris",
                    "https://spec.matrix.org/v1.18/client-server-api/#get_matrixclientv3accountwhoami",
                    "https://spec.matrix.org/v1.18/client-server-api/#get_matrixclientv3capabilities",
                    "https://spec.matrix.org/v1.18/client-server-api/api.json"
                ]
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://spec.matrix.org/v1.18/application-service-api/#registration",
                    "https://spec.matrix.org/v1.18/application-service-api/#authorization",
                    "https://spec.matrix.org/v1.18/application-service-api/#put_matrixappv1transactionstxnid"
                ],
                "quote": "Application services MUST verify that the provided Bearer token matches their known hs_token"
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://matrix.org/ecosystem/integrations/"
                ]
            }
        },
        "gaps": [
            {
                "surface": "events",
                "needs": "events.application_service_transactions",
                "detail": "Homeserver operators register application services in homeserver configuration. Delivery uses authenticated PUT transactions and can contain several events. The receiver needs to handle this transaction route and batch format."
            },
            {
                "surface": "mcp",
                "needs": "mcp.vendor_endpoint",
                "detail": "A first-party Matrix MCP server remains unverified."
            }
        ]
    }
};
