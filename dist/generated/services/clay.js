export default {
    "format": 1,
    "id": "clay",
    "name": "Clay",
    "reference": {
        "domain": "clay.com",
        "categories": [
            "sales",
            "crm"
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Clay Public API key",
                "permissions": "The Public API key is tied to its owner and that user's workspace access. The balance read uses the workspace associated with the key and consumes zero credits.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API key",
                        "secret": true,
                        "help": "In the intended Clay workspace, open API and CLI, select API keys, and choose Add API key. Copy the Public API key when Clay displays it."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://api.clay.com/public/v0",
                "url": "https://developers.clay.com/api-reference/credits/get-workspace-credit-balances",
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "clay-api-key",
                            "value": "{token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /credits/balance",
                    "response_fields": [
                        "balance"
                    ]
                },
                "actions": [
                    {
                        "name": "get_workspace_credit_balances",
                        "request": "GET /credits/balance",
                        "summary": "Read remaining spendable data credits for the key's workspace. Clay can also return remaining actions, a balance message, and the key owner's identity and personal monthly credit balance and limit. The read consumes zero credits."
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.clay.com/public-api/authentication",
                    "https://university.clay.com/docs/guide-find-clay-api-key"
                ],
                "quote": "Clay API key with the Public API scope."
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.clay.com/api-reference/credits/get-workspace-credit-balances.md",
                    "https://developers.clay.com/api-reference/me/get-the-authenticated-user",
                    "https://developers.clay.com/openapi.json",
                    "https://university.clay.com/docs/clay-api-cli"
                ],
                "quote": "Reading balances does not consume credits."
            },
            "tables": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.clay.com/tables.md",
                    "https://university.clay.com/docs/table-management-settings",
                    "https://university.clay.com/docs/clay-api-cli"
                ]
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://university.clay.com/docs/connect-to-clay-mcp",
                    "https://university.clay.com/docs/mcp-settings",
                    "https://university.clay.com/docs/clay-mcp-in-chatgpt",
                    "https://api.clay.com/.well-known/oauth-protected-resource/v3/mcp",
                    "https://api.clay.com/.well-known/oauth-authorization-server"
                ],
                "quote": "Tools consume the connected workspace's credits at the same rate as the equivalent work done inside Clay"
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.clay.com/public-api/webhooks.md",
                    "https://university.clay.com/docs/webhook-integration-guide"
                ],
                "quote": "Clay signs the exact request body with your webhook signing secret"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.clay_owner_key",
                "detail": "Clay documents the developer platform across all plans. The balance and identity endpoints returned 401 without a key. Confirm that an owner-issued Public API key can read the intended workspace's balance. The full OpenAPI also describes data-changing and credit-consuming operations."
            },
            {
                "surface": "api",
                "needs": "api.clay_table_read_scope",
                "detail": "Clay University documents basic row reads across plans. Structured queries use Enterprise API table sync and per-table enablement. The published table query returns rows alongside field metadata. A bounded metadata-only table operation remains unverified."
            },
            {
                "surface": "mcp",
                "needs": "mcp.clay_workspace_admission_and_tool_scope",
                "detail": "Anonymous initialization at https://api.clay.com/v3/mcp returned a 401 Bearer challenge with matching resource and issuer metadata. Dynamic registration uses the mcp scope with S256. Clay recommends confidential clients for most hosted platforms. The member selects a workspace at consent and an admin's Unknown client setting controls authorization and refresh for dynamically registered clients. Tools can spend workspace credits at in-product rates and their availability depends on plan and role. Registration, workspace consent, and an authenticated tool listing remain unverified."
            },
            {
                "surface": "events",
                "needs": "events.clay_routine_webhook_receipt",
                "detail": "Clay documents CLI webhook registration. The signed callback identifies the registered webhook and the routine run separately, and uses hex HMAC-SHA256 over the exact body in X-Clay-Signature, prefixed with sha256=. Clay recommends polling as a fallback because it does not guarantee callback delivery. An owner-authorized signed delivery fixture remains unverified. The separate inbound table source accepts JSON with optional x-clay-webhook-auth."
            }
        ]
    }
};
