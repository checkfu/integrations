export default {
    "format": 1,
    "id": "apollo",
    "name": "Apollo.io",
    "reference": {
        "domain": "apollo.io",
        "categories": [
            "sales",
            "crm"
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Apollo scoped API key",
                "permissions": "Use this to access your own workspace. Scope the key to api/v1/users/api_profile. It acts as the workspace's longest-standing active admin. The named profile read uses zero credits on current plans and remains subject to the workspace's API access and rate limits.",
                "fields": [
                    {
                        "id": "api_key",
                        "label": "API key",
                        "secret": true,
                        "help": "In Settings > Integrations > API Keys, select Create new key, select the current-user profile endpoint, and copy the new key. Leave Set as master key disabled."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://api.apollo.io/api/v1",
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "X-Api-Key",
                            "value": "{api_key}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /users/api_profile",
                    "account": "{team_id}",
                    "response_fields": [
                        "id",
                        "team_id"
                    ]
                },
                "actions": [
                    {
                        "name": "get_current_user_profile",
                        "request": "GET /users/api_profile",
                        "summary": "Read the acting user's ID, workspace ID, name, title, and email. The request uses the default that omits credit balances."
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.apollo.io/reference/authentication",
                    "https://docs.apollo.io/docs/create-api-key",
                    "https://knowledge.apollo.io/hc/en-us/articles/4416173158541-Automate-Your-GTM-with-Apollo-API"
                ],
                "quote": "Apollo users accessing their own data authenticate with an API key passed in the x-api-key header."
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.apollo.io/reference/get-current-user-profile",
                    "https://docs.apollo.io/reference/openapi-specification",
                    "https://docs.apollo.io/openapi/apollo-rest-api.json",
                    "https://docs.apollo.io/docs/test-api-key",
                    "https://docs.apollo.io/reference/rate-limits",
                    "https://docs.apollo.io/docs/api-pricing"
                ]
            },
            "partner_oauth": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.apollo.io/docs/use-oauth-20-authorization-flow-to-access-apollo-user-information-partners"
                ]
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.apollo.io/docs/apollo-mcp",
                    "https://mcp.apollo.io/.well-known/oauth-protected-resource/mcp",
                    "https://mcp.apollo.io/.well-known/oauth-authorization-server"
                ],
                "quote": "Apollo prohibits AI model training with Apollo MCP integrations."
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.apollo.io/reference/people-enrichment",
                    "https://docs.apollo.io/docs/retrieve-mobile-phone-numbers-for-contacts",
                    "https://docs.apollo.io/reference/poll-webhook-result"
                ],
                "quote": "Your webhook URL must be publicly accessible over HTTPS."
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.apollo_openapi_projection",
                "detail": "The full OpenAPI describes writes and credit-consuming operations. The named read uses only the current-user profile. An anonymous profile request returned HTTP 422 with API_KEY_REQUIRED. The separate auth/health returned HTTP 200 with healthy true and is_logged_in false, so HTTP status alone does not establish a valid key."
            },
            {
                "surface": "sign-in",
                "needs": "oauth.apollo_partner_registration",
                "detail": "Apollo directs integrations that act for other workspaces to partner OAuth with a registered and approved app. The user needs permission to authorize third-party integrations or, on plans without custom permissions, the Admin or Billing and Seat Manager role. The profile uses the read_user_profile OAuth scope. Partner client approval and authenticated exchange remain unverified."
            },
            {
                "surface": "mcp",
                "needs": "mcp.apollo_oauth_discovery",
                "detail": "Apollo documents Streamable HTTP with browser OAuth at https://mcp.apollo.io/mcp and partner OAuth app registration. Headless use requires a master key in X-Api-Key, which can perform any API action the workspace permits. Tools can consume workspace credits and share the REST rate limits. Apollo requires model training to be disabled. With a client User-Agent, public initialization returned a Bearer challenge with matching resource and issuer metadata. The issuer advertises S256, dynamic registration, and client ID metadata documents. Generic client enrollment, consent, and authenticated tool access remain unverified."
            },
            {
                "surface": "events",
                "needs": "events.apollo_enrichment_delivery_proof",
                "detail": "An enrichment request can specify its own HTTPS callback, and Apollo may retry deliveries. The vendor examples show payloads without a delivery signature or configured verification secret. This per-request callback is not a managed event subscription."
            },
            {
                "surface": "poll",
                "needs": "poll.apollo_enrichment_request_lifecycle",
                "detail": "The documented enrichment result lookup retrieves a prior job by request ID for up to 30 days. The job must be submitted separately and can use credits. Polling needs correlated request IDs preserved as strings and distinct handling for pending, unknown, and expired results."
            }
        ]
    }
};
