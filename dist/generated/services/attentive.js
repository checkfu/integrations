export default {
    "format": 1,
    "id": "attentive",
    "name": "Attentive",
    "reference": {
        "domain": "attentive.com",
        "categories": [
            "marketing",
            "messaging"
        ],
        "credentials": {
            "app_key": {
                "type": "secret",
                "label": "Attentive private app API key",
                "permissions": "Use a private app created for the intended Attentive company and grant the minimum API scopes. The credential check reads installation identity. Its response also contains the app contact email.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Attentive API key",
                        "secret": true,
                        "help": "Create or open a private custom app under Built by you in the Attentive App Marketplace. Copy the API key from the app."
                    }
                ]
            },
            "mcp_login": {
                "type": "oauth_discovered",
                "label": "Sign in to Attentive MCP",
                "discover": "https://attentive-ui-mcp.attentivemobile.com/mcp",
                "registration": "dynamic",
                "permissions": "Uses the vendor's default read-only business-data mode. The signed-in user's company access and enabled features govern the results. The server can switch among companies accessible to that user, and account reads can contain sensitive marketing data."
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://api.attentivemobile.com/v1",
                "url": "https://docs.attentive.com/reference/getme",
                "headers": {
                    "Accept": "application/json"
                },
                "accepts": [
                    {
                        "credential": "app_key",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /me",
                    "account": "{companyId}",
                    "response_fields": [
                        "companyId",
                        "applicationName"
                    ]
                }
            },
            "mcp": {
                "url": "https://attentive-ui-mcp.attentivemobile.com/mcp",
                "registration": "dynamic",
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
                    "https://docs.attentive.com/reference/getme.md",
                    "https://help.attentive.com/hc/en-us/articles/360062103592-Attentive-s-APIs"
                ],
                "quote": "The installer company ID"
            },
            "authentication": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.attentive.com/docs/authentication.md",
                    "https://docs.attentive.com/docs/create-and-manage-custom-apps",
                    "https://docs.attentive.com/reference/access-token"
                ],
                "quote": "https://api.attentivemobile.com/v1/me"
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.attentive.com/docs/webhook-authentication",
                    "https://docs.attentive.com/docs/webhook-payloads",
                    "https://docs.attentive.com/docs/create-and-manage-webhooks",
                    "https://docs.attentive.com/reference/createwebhook",
                    "https://docs.attentive.com/reference/deletewebhook"
                ],
                "quote": "x-attentive-hmac-sha256"
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.attentive.com/docs/mcp-installation",
                    "https://docs.attentive.com/docs/mcp-about",
                    "https://attentive-ui-mcp.attentivemobile.com/.well-known/oauth-protected-resource/mcp",
                    "https://mcp-auth.attentivemobile.com/.well-known/oauth-authorization-server"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.attentive_owner_key_receipt",
                "detail": "The fixed /v1/me request returned 401 anonymously. A private app key and positive company receipt remain unverified. Public apps use a separate authorization-code installation flow. The full OpenAPI also covers messaging and subscriber writes and is not imported by this definition."
            },
            {
                "surface": "events",
                "needs": "events.attentive_signed_payload_and_subscription",
                "detail": "When signing is configured, Attentive signs the unmodified body with a per-webhook HMAC-SHA256 key and sends the hex digest in x-attentive-hmac-sha256. Copy the key from the webhook settings. The subscription endpoints create and remove hooks with POST /v1/webhooks and DELETE /v1/webhooks/{webhookId}. Creation returns the installed hook ID and no signing key. A worked signed delivery and create, verify, and remove receipt remain unqualified."
            },
            {
                "surface": "mcp",
                "needs": "mcp.attentive_account_consent",
                "detail": "The read-only endpoint returned 401 and resource-bound authorization metadata advertises dynamic registration and S256. The write-enabled URL is separate. Account consent, company selection, and authenticated read-only tools remain unverified."
            }
        ]
    }
};
