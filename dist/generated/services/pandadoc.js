export default {
    "format": 1,
    "id": "pandadoc",
    "name": "PandaDoc",
    "reference": {
        "domain": "pandadoc.com",
        "categories": [
            "documents",
            "e-signature"
        ],
        "settings": [
            {
                "id": "region",
                "label": "PandaDoc region",
                "help": "Select the region where your PandaDoc account is hosted. Choose Europe if you sign in at app.pandadoc.eu.",
                "choices": [
                    {
                        "value": "global",
                        "label": "Global",
                        "hosts": {
                            "api": "api.pandadoc.com",
                            "mcp": "mcp.pandadoc.com"
                        },
                        "surfaces": [
                            "api",
                            "mcp"
                        ]
                    },
                    {
                        "value": "eu",
                        "label": "Europe",
                        "hosts": {
                            "api": "api.pandadoc.eu",
                            "mcp": "mcp.pandadoc.eu"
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
            "api_key": {
                "type": "secret",
                "label": "PandaDoc API key",
                "permissions": "Use an authorized key for the legacy API key flow. Keys inherit the issuing user's role and license and are deactivated if the user is removed from the workspace. The current-member read returns that user's profile. PandaDoc recommends REST OAuth for new integrations.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API key",
                        "secret": true,
                        "help": "The account owner or an admin can enable the Dev Center in Settings under API and Integrations. Manage Sandbox and Production keys under Dev Center Configuration."
                    }
                ]
            },
            "mcp_oauth": {
                "type": "oauth_discovered",
                "label": "Sign in to PandaDoc MCP",
                "discover": "https://{region.mcp}/v1/mcp",
                "registration": "dynamic",
                "permissions": "Each connection authorizes one PandaDoc workspace under the signed-in user's role. The server advertises read, write, documents:read, documents:edit, and documents:send scopes. Authorized tools can read, create, edit and send documents. Creating production documents uses usage credits.",
                "client": {
                    "setup": [
                        "Choose the PandaDoc account's region and consent to the intended workspace in the browser."
                    ]
                }
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://{region.api}/public/v1",
                "url": "https://developers.pandadoc.com/reference/details-current-member",
                "headers": {
                    "Accept": "application/json"
                },
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "Authorization",
                            "value": "API-Key {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /members/current",
                    "account": "{user_id}",
                    "response_fields": [
                        "user_id",
                        "membership_id"
                    ]
                },
                "actions": [
                    {
                        "name": "get_current_member",
                        "request": "GET /members/current",
                        "response_media_type": "application/json",
                        "summary": "Read one profile for the API key owner, including member and user IDs, name, email, active workspace, role, license, account status, email verification, and timestamps."
                    }
                ]
            },
            "mcp": {
                "url": "https://{region.mcp}/v1/mcp",
                "registration": "dynamic",
                "accepts": [
                    {
                        "credential": "mcp_oauth"
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-08",
                "from": [
                    "https://developers.pandadoc.com/reference/api-key-authentication-process",
                    "https://developers.pandadoc.com/reference/production-api-key",
                    "https://support.pandadoc.com/en/articles/9714958-pandadoc-api"
                ],
                "quote": "Authorization: API-Key {{api_key}}"
            },
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://developers.pandadoc.com/reference/details-current-member",
                    "https://developers.pandadoc.com/reference/version",
                    "https://developers.pandadoc.com/reference/list-members",
                    "https://raw.githubusercontent.com/PandaDoc/pandadoc-openapi-specification/main/openapi.json"
                ],
                "quote": "Returns the member details of the current user (the owner of the API key)."
            },
            "rest_oauth": {
                "read": "2026-12-08",
                "from": [
                    "https://developers.pandadoc.com/reference/auth-overview",
                    "https://developers.pandadoc.com/reference/authentication-process",
                    "https://support.pandadoc.com/en/articles/17236207-compare-api-feature-access-by-plan"
                ],
                "quote": "OAuth 2.0 is the recommended authentication method for all new integrations"
            },
            "events": {
                "read": "2026-12-08",
                "from": [
                    "https://developers.pandadoc.com/docs/webhook-verification",
                    "https://developers.pandadoc.com/docs/webhook-events",
                    "https://developers.pandadoc.com/reference/create-webhook-subscription",
                    "https://developers.pandadoc.com/reference/delete-webhook-subscription"
                ],
                "quote": "Signature sent as URL query parameter"
            },
            "mcp": {
                "read": "2026-12-08",
                "from": [
                    "https://developers.pandadoc.com/docs/getting-started-with-mcp",
                    "https://developers.pandadoc.com/docs/how-to-use-the-pandadoc-mcp-server",
                    "https://mcp.pandadoc.com/.well-known/oauth-protected-resource/v1/mcp",
                    "https://mcp.pandadoc.eu/.well-known/oauth-protected-resource/v1/mcp",
                    "https://mcp.pandadoc.com/.well-known/oauth-authorization-server",
                    "https://mcp.pandadoc.eu/.well-known/oauth-authorization-server"
                ],
                "quote": "Compatible clients register themselves with the server automatically when you connect."
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.pandadoc_owner_key",
                "detail": "Anonymous requests to both regions returned HTTP 401 with type authentication_error and detail Authentication credentials were not provided. The documented 200 sample includes user_id and membership_id. The check reports the user ID. The returned workspace is the user's active workspace and is not evidence of the credential's workspace. An authorized receipt remains pending. The full vendor OpenAPI includes document reads and mutations. This definition projects only the fixed current-member read."
            },
            {
                "surface": "sign-in",
                "needs": "signin.pandadoc_rest_eligibility",
                "detail": "Developer documentation lists Sandbox and Production keys on all plans. The Help Center's same API article lists Free, Starter, Business, and Enterprise availability and describes Sandbox keys for Business and Enterprise. Confirm entitlement in Dev Center for the intended account. PandaDoc describes the key flow as legacy and recommends OAuth for new integrations. REST OAuth application availability varies by plan and registration and consent remain unverified."
            },
            {
                "surface": "events",
                "needs": "events.pandadoc_query_signature",
                "detail": "PandaDoc sends a hex HMAC-SHA256 of the raw UTF-8 request body in the signature query parameter. The payload is an array of events and verification uses the subscription shared key. The current HMAC verifier reads signatures from headers. Workspace-scoped create and delete operations are documented. A query-signature verifier and authorized registration and delivery are pending."
            },
            {
                "surface": "mcp",
                "needs": "mcp.pandadoc_owner_consent",
                "detail": "Anonymous initialization returned HTTP 401 in each region. Matching public resource and issuer metadata advertised dynamic registration, S256 and token endpoint authentication method none. Registration, real workspace consent, and access with a read-only grant remain unverified. The separate documentation MCP searches public API documentation."
            }
        ]
    }
};
