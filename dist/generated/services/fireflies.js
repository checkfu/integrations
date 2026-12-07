export default {
    "format": 1,
    "id": "fireflies",
    "name": "Fireflies.ai",
    "reference": {
        "domain": "fireflies.ai",
        "categories": [
            "communications",
            "productivity"
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Fireflies.ai API key",
                "permissions": "Acts with the Fireflies access of the key owner. An Enterprise Super Admin can access meetings across the team despite meeting privacy settings. Use a regular member's key to minimize access. The identity query targets the key owner when the argument is omitted.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API key",
                        "secret": true,
                        "help": "In the intended Fireflies account, open Integrations, select Fireflies API, and copy the API key."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "graphql",
                "url": "https://api.fireflies.ai/graphql",
                "headers": {
                    "Content-Type": "application/json"
                },
                "accepts": [
                    {
                        "credential": "api_key",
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
                    "https://docs.fireflies.ai/fundamentals/authorization.md",
                    "https://docs.fireflies.ai/fundamentals/limits.md",
                    "https://docs.fireflies.ai/fundamentals/super-admin.md"
                ],
                "quote": "Authorization: Bearer your_api_key"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.fireflies.ai/graphql-api/query/user.md",
                    "https://docs.fireflies.ai/schema/user.md",
                    "https://docs.fireflies.ai/graphql-api/query/transcripts.md",
                    "https://fireflies.ai/api"
                ],
                "quote": "owner of the API key"
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.fireflies.ai/getting-started/mcp-configuration.md",
                    "https://docs.fireflies.ai/mcp-tools/overview.md",
                    "https://docs.fireflies.ai/getting-started/docs-mcp-server.md",
                    "https://api.fireflies.ai/.well-known/oauth-protected-resource/mcp",
                    "https://api.fireflies.ai/.well-known/oauth-authorization-server"
                ],
                "quote": "https://api.fireflies.ai/token"
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.fireflies.ai/graphql-api/webhooks-v2.md",
                    "https://guide.fireflies.ai/articles/4539113610-how-to-integrate-webhooks-with-fireflies"
                ],
                "quote": "Compute the HMAC-SHA256 digest of the raw request body using your signing secret"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.fireflies_fixed_graphql_identity",
                "detail": "The bounded candidate is JSON POST /graphql with the fixed query `query { user { user_id } }` and no user ID argument. The successful receipt would require the key owner's data.user.user_id and no GraphQL errors. Anonymous POST returned HTTP 500 with a GraphQL auth_failed error. The package needs support for a fixed GraphQL check document and its receipt before projecting this read. Vendor access with an owner-issued key remains unverified. The GraphQL API can expose transcript contents and perform writes, so the catalog offers no unrestricted query tool."
            },
            {
                "surface": "mcp",
                "needs": "mcp.fireflies_owner_consent_and_tool_scope",
                "detail": "Anonymous Streamable HTTP initialization at https://api.fireflies.ai/mcp returned 401 with matching protected-resource metadata. The issuer is https://api.fireflies.ai/ and advertises dynamic registration, client ID metadata documents, and S256. The vendor also documents Bearer API keys. The meeting-data server can return detailed transcripts, share them, and modify meeting privacy within the user's authority. Registration, real consent, and a metadata-only grant remain unverified. The separate Fireflies documentation MCP serves API documentation."
            },
            {
                "surface": "events",
                "needs": "events.fireflies_v2_signed_delivery",
                "detail": "Webhooks V2 is configured in the dashboard for meeting.transcribed, meeting.summarized, and meeting.bot_joined. Configuring a signing secret yields X-Hub-Signature with sha256= followed by a hex HMAC-SHA256 of the raw body. Regular accounts receive their own meetings, and Enterprise Super Admin webhooks can also receive team meetings. The signed payload's meeting_id is the transcript ID. Delivery timestamps change on retry, and optional resends for changes include reprocessed_at. The vendor guide supplies payload examples and verifier code. A matching public signature vector or an authorized signed delivery remains unverified. The old V1 payload has different fields."
            }
        ]
    }
};
