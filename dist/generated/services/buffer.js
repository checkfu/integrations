export default {
    "format": 1,
    "id": "buffer",
    "name": "Buffer",
    "reference": {
        "domain": "buffer.com",
        "categories": [
            "marketing",
            "social"
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Buffer personal API key",
                "permissions": "Acts as the Buffer account across the organizations and channels that account can access. The key's selected API permissions limit operations.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Buffer API key",
                        "secret": true,
                        "help": "In a Buffer organization you own, use a verified account and create a personal key under Settings, then API. Select accountRead and postsRead for the documented read queries."
                    }
                ]
            },
            "api_app": {
                "type": "oauth",
                "label": "Buffer API app sign-in",
                "permissions": "Requests account and post read scopes for the Buffer user who authorizes the registered confidential client.",
                "authorization_url": "https://auth.buffer.com/auth",
                "token_url": "https://auth.buffer.com/token",
                "client_auth": "client_secret_post",
                "scopes": [
                    "account:read",
                    "posts:read"
                ],
                "client": {
                    "setup": [
                        "As an organization owner, register a confidential app under Buffer Settings, then API.",
                        "Register this callback URL: {redirect_url}",
                        "Enter the issued client ID and client secret. Buffer requires PKCE with S256 for the authorization code flow."
                    ]
                }
            },
            "mcp_sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with Buffer",
                "permissions": "Uses the scopes approved by the Buffer user for the MCP server. The server advertises permissions that can allow creating or changing content.",
                "discover": "https://mcp.buffer.com/mcp",
                "registration": "dynamic"
            }
        },
        "surfaces": {
            "api": {
                "type": "graphql",
                "url": "https://api.buffer.com",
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
                    },
                    {
                        "credential": "api_app",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ]
            },
            "mcp": {
                "url": "https://mcp.buffer.com/mcp",
                "registration": "dynamic",
                "accepts": [
                    {
                        "credential": "mcp_sign_in"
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
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.buffer.com/guides/authentication.html",
                    "https://buffer.com/api"
                ],
                "quote": "It can access all organizations and channels in your account"
            },
            "oauth": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.buffer.com/guides/authentication.html#oauth",
                    "https://auth.buffer.com/.well-known/openid-configuration"
                ],
                "quote": "which is required for all Buffer OAuth clients"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.buffer.com/guides/getting-started.html",
                    "https://developers.buffer.com/guides/data-model.html",
                    "https://developers.buffer.com/guides/error-handling.html",
                    "https://developers.buffer.com/examples/get-paginated-posts.html"
                ]
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.buffer.com/guides/integrations/mcp.html",
                    "https://developers.buffer.com/guides/integrations/other-ai-tools.html"
                ],
                "quote": "Most AI tools connect to Buffer over OAuth, with no API key."
            },
            "mcp_oauth": {
                "read": "2026-12-07",
                "from": [
                    "https://mcp.buffer.com/.well-known/oauth-protected-resource/mcp",
                    "https://auth.buffer.com/.well-known/oauth-authorization-server"
                ],
                "quote": "https://auth.buffer.com/reg"
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.buffer.com/guides/efficient-api-usage.html"
                ],
                "quote": "There are no webhooks, so keeping data in sync means polling."
            }
        },
        "gaps": [
            {
                "surface": "settings",
                "needs": "settings.buffer_help_center_source_check",
                "detail": "The Buffer Help Center documents email verification and the accountRead and postsRead key permissions at https://support.buffer.com/en-us/articles/how-to-create-your-buffer-api-key-ShIgYVwM6j. The source checker received HTTP 429, so this page was reviewed through the public web index."
            },
            {
                "surface": "api",
                "needs": "api.buffer_graphql_posts",
                "detail": "Buffer reads use JSON GraphQL documents sent by POST. For a credential check, select account.id and require data.account.id without GraphQL errors. For a bounded read, select post IDs with first set to 5 and an explicit organization ID, channel ID, and sent status. The request interpreter needs fixed GraphQL documents and validated variables before it can offer these as a check or action."
            },
            {
                "surface": "api",
                "needs": "api.buffer_graphql_import",
                "detail": "The documented Buffer interface is GraphQL. An importable read-only operation set for this catalog remains unqualified."
            },
            {
                "surface": "sign-in",
                "needs": "oauth.buffer_registered_app_round_trip",
                "detail": "The Buffer API OAuth flow requires a registered app, S256 PKCE, and account consent. A registered-client exchange and credential check remain unverified."
            },
            {
                "surface": "mcp",
                "needs": "mcp.buffer_oauth_round_trip",
                "detail": "The public challenge names protected-resource metadata for /mcp, which points to the Buffer issuer and advertises dynamic registration with S256. The vendor documents get_account and get_channel with one channelId. A registered client, consent, and authenticated tool calls remain unverified."
            },
            {
                "surface": "events",
                "needs": "events.buffer_vendor_webhooks",
                "detail": "Buffer's current API guide directs integrators to poll for synchronization because the API has no webhooks."
            }
        ]
    }
};
