export default {
    "format": 1,
    "id": "zep",
    "name": "Zep",
    "reference": {
        "domain": "getzep.com",
        "categories": [
            "databases"
        ],
        "credentials": {
            "project_key": {
                "type": "secret",
                "label": "Zep Cloud project API key",
                "permissions": "Use an Enterprise project key with the default_deny role and no data grants for this metadata check. Zep documents that this role grants project access without data access. A default_allow key with no policies can read and write project data. The check reads only the metadata for the API key's project.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Project API key",
                        "secret": true,
                        "help": "Create a dedicated key in Project → API Keys in the Zep dashboard."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://help.getzep.com/v4/sdk-reference/project/get",
                "base_url": "https://api.getzep.com/api/v4",
                "accepts": [
                    {
                        "credential": "project_key",
                        "send": {
                            "header": "Authorization",
                            "value": "Api-Key {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /project",
                    "account": "{uuid}",
                    "response_fields": [
                        "uuid"
                    ]
                },
                "actions": [
                    {
                        "name": "get_project",
                        "request": "GET /project",
                        "summary": "Read metadata for the key's project, including its UUID, name, description, creation time, default time zone, and graph configuration flags when present."
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://raw.githubusercontent.com/getzep/zep-python/eb828804cdde21cb6c1b2353167237796e65df35/src/zep_cloud/core/client_wrapper.py",
                    "https://raw.githubusercontent.com/getzep/zep/main/ingestion/SETUP.md"
                ],
                "quote": "headers[\"Authorization\"] = f\"Api-Key {self.api_key}\""
            },
            "policy": {
                "read": "2026-12-07",
                "from": [
                    "https://help.getzep.com/v4/attribute-based-access-control"
                ],
                "quote": "Project access only, with no data access"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://help.getzep.com/v4/sdk-reference/project/get",
                    "https://help.getzep.com/v4/faq",
                    "https://raw.githubusercontent.com/getzep/zep-python/eb828804cdde21cb6c1b2353167237796e65df35/src/zep_cloud/project/raw_client.py"
                ],
                "quote": "The unique identifier of the project."
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://help.getzep.com/context-mcp-server/connect",
                    "https://help.getzep.com/v4/context-mcp-server",
                    "https://help.getzep.com/v4/context-mcp-server/authentication",
                    "https://api.getzep.com/.well-known/oauth-protected-resource/mcp",
                    "https://api.getzep.com/.well-known/oauth-authorization-server/v1/oauth"
                ],
                "quote": "Zep issues public clients"
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://help.getzep.com/webhooks"
                ],
                "quote": "{svix-id}.{svix-timestamp}.{raw-body}"
            },
            "delivery_pricing": {
                "read": "2026-12-07",
                "from": [
                    "https://www.getzep.com/pricing/"
                ],
                "quote": "Where available, webhook invocations consume 1/8 of a credit each."
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.zep_owner_project_key_receipt",
                "detail": "The v4 reference publishes a project-key-authenticated metadata response and the SDK implements the same request. The managed-cloud endpoint returned an application 401 without a key. An earlier anonymous probe stopped at the Cloudflare edge. An owner-issued default_deny key and successful project UUID receipt remain unverified. Graph content, users, threads, inference and writes are outside this action. No vendor OpenAPI document has been qualified for import. Community and BYOC deployments are outside the fixed host."
            },
            {
                "surface": "mcp",
                "needs": "mcp.zep_owner_identity_and_project_policy",
                "detail": "The managed Context MCP address is https://api.getzep.com/mcp. It uses OAuth 2.1 with PKCE and public clients through the organization's configured identity provider. Setup requires mcp.connection.manage on the project and an available account seat. Custom OIDC requires Enterprise on managed cloud. An anonymous handshake returned a 401 challenge. The resource and issuer metadata returned 200 and advertised S256, dynamic registration, client ID metadata, graph:read, graph:write, agent:skill:read and agent:skill:write. Owner consent and tool policy remain unverified."
            },
            {
                "surface": "events",
                "needs": "events.zep_signed_fixture_and_registration",
                "detail": "In the project's Webhooks dashboard, set an HTTPS endpoint URL, select event types, and copy the endpoint's signing secret. The dashboard can disable or delete an endpoint and replay failed deliveries. Svix uses HMAC-SHA256 over svix-id, svix-timestamp, and the exact request body, separated by periods. Zep publishes example payloads and verification code with placeholder secrets. A complete Zep-signed delivery vector, an owner delivery, and an API-based registration lifecycle remain unverified. Pricing lists webhooks for Flex Plus and Enterprise at 1/8 credit per invocation where available."
            }
        ]
    }
};
