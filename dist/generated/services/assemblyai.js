export default {
    "format": 1,
    "id": "assemblyai",
    "name": "AssemblyAI",
    "reference": {
        "domain": "assemblyai.com",
        "categories": [
            "streaming",
            "communications"
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "AssemblyAI API key",
                "permissions": "Use a key from the intended AssemblyAI project. Hosted MCP can read full transcripts, submit paid processing and delete transcripts. Tools should be allowed for each task.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API key",
                        "secret": true,
                        "help": "Copy a key for the intended project from the AssemblyAI dashboard."
                    }
                ]
            },
            "mcp_login": {
                "type": "oauth_discovered",
                "label": "Sign in to AssemblyAI MCP",
                "discover": "https://mcp.assemblyai.com/mcp",
                "registration": "dynamic",
                "permissions": "Sign in to an AssemblyAI account and approve the app. Calls can read transcripts, submit paid processing or delete transcripts under the account's permissions."
            }
        },
        "surfaces": {
            "mcp": {
                "url": "https://mcp.assemblyai.com/mcp",
                "registration": "dynamic",
                "accepts": [
                    {
                        "credential": "mcp_login"
                    },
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
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://www.assemblyai.com/docs/pre-recorded-audio/api-reference/transcripts/list"
                ],
                "quote": "Add your AssemblyAI API key as the Authorization header value."
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://www.assemblyai.com/docs/pre-recorded-audio/webhooks"
                ],
                "quote": "The webhook payload only contains the"
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://www.assemblyai.com/docs/mcp-server",
                    "https://mcp.assemblyai.com/.well-known/oauth-protected-resource",
                    "https://auth.assemblyai.com/.well-known/oauth-authorization-server"
                ],
                "quote": "The REST API takes the raw key, but the MCP server returns"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.assemblyai_private_credential_receipt",
                "detail": "The US and EU GET /v2/transcript?limit=1 reads returned 401 anonymously. Even one result can expose the original media URL and error text. There is no account identifier on this response. A credential check that avoids transcript data remains unqualified."
            },
            {
                "surface": "events",
                "needs": "events.assemblyai_job_bound_callback",
                "detail": "A submit request can set webhook_url and a caller-defined authentication header. The header carries a shared token. It does not sign transcript_id or status. The callback is per transcription job and is not a separately registered subscription. Token custody and correlation to a locally authorized job remain unqualified."
            },
            {
                "surface": "mcp",
                "needs": "mcp.assemblyai_owner_consent_and_tool_access",
                "detail": "The hosted product server returned 401 with resource-bound discovery and dynamic client registration. Account consent, Bearer key access and positive tool calls remain unverified. The separate documentation-only MCP accepted an anonymous handshake."
            }
        ]
    }
};
