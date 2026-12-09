export default {
    "format": 1,
    "id": "gumroad",
    "name": "Gumroad",
    "reference": {
        "domain": "gumroad.com",
        "categories": [
            "commerce"
        ],
        "credentials": {
            "profile_access_token": {
                "type": "secret",
                "label": "Gumroad profile OAuth access token",
                "permissions": "Authorize a registered Gumroad app with only view_profile. The token can read the creator's profile and products. The profile response can include the creator's email.",
                "fields": [
                    {
                        "id": "token",
                        "label": "OAuth access token",
                        "secret": true,
                        "help": "Request view_profile through the authorization-code flow for a registered app. Copy its access token. The dashboard's Generate access token button grants broader account and write scopes."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://gumroad.com/api#user",
                "base_url": "https://api.gumroad.com/v2",
                "headers": {
                    "Accept": "application/json"
                },
                "accepts": [
                    {
                        "credential": "profile_access_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /user",
                    "expect": {
                        "success": true
                    },
                    "account": "{user.id}",
                    "name": "{user.name}",
                    "examples": [
                        {
                            "credential": "profile_access_token",
                            "credential_values": {
                                "token": "fixture"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://api.gumroad.com/v2/user"
                            },
                            "auth_headers": {
                                "Authorization": "Bearer fixture"
                            },
                            "response": {
                                "body": {
                                    "success": true,
                                    "user": {
                                        "id": "creator",
                                        "email": "creator@example.com"
                                    }
                                },
                                "account": "creator"
                            },
                            "refused_responses": [
                                {
                                    "success": true,
                                    "user": {
                                        "user_id": "creator"
                                    }
                                }
                            ]
                        }
                    ]
                },
                "actions": [
                    {
                        "name": "get_profile",
                        "request": "GET /user",
                        "summary": "Read the authenticated Gumroad profile, including identifiers, email, profile and store images and URLs, currency, bio, social handle, product links, and storefront search metadata when present.",
                        "response_media_type": "application/json"
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-08",
                "from": [
                    "https://gumroad.com/help/article/280-create-application-api",
                    "https://github.com/antiwork/omniauth-gumroad",
                    "https://gumroad.com/help/article/326-teams-and-roles",
                    "https://gumroad.com/pricing"
                ],
                "quote": "https://api.gumroad.com/oauth/token"
            },
            "bearer_header": {
                "read": "2026-12-08",
                "from": [
                    "https://raw.githubusercontent.com/antiwork/gumroad-cli/ecf4bd4819fc03769141c1db3e52b4953132b029/internal/api/client.go",
                    "https://raw.githubusercontent.com/antiwork/gumroad-cli/ecf4bd4819fc03769141c1db3e52b4953132b029/internal/api/client_test.go"
                ],
                "quote": "req.Header.Set(\"Authorization\", \"Bearer \"+c.token)"
            },
            "scopes": {
                "read": "2026-12-08",
                "from": [
                    "https://raw.githubusercontent.com/antiwork/gumroad/568ff51e68eba890f27387190b9daf61edebc598/app/javascript/components/ApiDocumentation/Scopes.tsx",
                    "https://raw.githubusercontent.com/antiwork/gumroad/568ff51e68eba890f27387190b9daf61edebc598/app/models/oauth_application.rb",
                    "https://raw.githubusercontent.com/antiwork/gumroad/568ff51e68eba890f27387190b9daf61edebc598/config/initializers/doorkeeper.rb",
                    "https://raw.githubusercontent.com/antiwork/gumroad/568ff51e68eba890f27387190b9daf61edebc598/spec/requests/oauth_applications_pages_spec.rb"
                ],
                "quote": "read-only access to the user's public information and products."
            },
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://gumroad.com/api#user",
                    "https://raw.githubusercontent.com/antiwork/gumroad/568ff51e68eba890f27387190b9daf61edebc598/app/javascript/components/ApiDocumentation/responseFieldDefinitions.ts",
                    "https://raw.githubusercontent.com/antiwork/gumroad/568ff51e68eba890f27387190b9daf61edebc598/app/models/concerns/user/as_json.rb",
                    "https://raw.githubusercontent.com/antiwork/gumroad/568ff51e68eba890f27387190b9daf61edebc598/spec/controllers/api/v2/users_controller_spec.rb",
                    "https://raw.githubusercontent.com/antiwork/gumroad/568ff51e68eba890f27387190b9daf61edebc598/app/javascript/components/ApiDocumentation/Endpoints/User.tsx"
                ],
                "quote": "Unique identifier for the user"
            },
            "ping": {
                "read": "2026-12-08",
                "from": [
                    "https://gumroad.com/ping#verifying-pings",
                    "https://raw.githubusercontent.com/antiwork/gumroad/568ff51e68eba890f27387190b9daf61edebc598/app/javascript/pages/Public/Ping.tsx",
                    "https://raw.githubusercontent.com/antiwork/gumroad/568ff51e68eba890f27387190b9daf61edebc598/app/modules/user/ping_notification.rb",
                    "https://raw.githubusercontent.com/antiwork/gumroad/568ff51e68eba890f27387190b9daf61edebc598/spec/services/ping_signature_spec.rb"
                ],
                "quote": "X-Gumroad-Signature"
            },
            "ping_signed_input": {
                "read": "2026-12-08",
                "from": [
                    "https://raw.githubusercontent.com/antiwork/gumroad/568ff51e68eba890f27387190b9daf61edebc598/app/services/ping_signature.rb"
                ],
                "quote": "OpenSSL::HMAC.hexdigest(\"SHA256\", secret, \"#{timestamp}.#{body}\")"
            },
            "resource_subscriptions": {
                "read": "2026-12-08",
                "from": [
                    "https://gumroad.com/api#resource-subscriptions",
                    "https://raw.githubusercontent.com/antiwork/gumroad/568ff51e68eba890f27387190b9daf61edebc598/app/sidekiq/post_to_individual_ping_endpoint_worker.rb"
                ],
                "quote": "an application's resource subscription holds no seller secret to verify against."
            },
            "mcp": {
                "read": "2026-12-08",
                "from": [
                    "https://gumroad.com/muse",
                    "https://gumroad.com/cursor",
                    "https://gumroad.com/help/article/355-connect-ai-assistants-to-gumroad",
                    "https://gumroad.com/.well-known/mcp.json",
                    "https://gumroad.com/.well-known/oauth-protected-resource/muse/v1/mcp",
                    "https://gumroad.com/.well-known/oauth-authorization-server"
                ],
                "quote": "https://gumroad.com/muse/v1/oauth2/register"
            },
            "mcp_events": {
                "read": "2026-12-08",
                "from": [
                    "https://raw.githubusercontent.com/antiwork/gumroad/568ff51e68eba890f27387190b9daf61edebc598/app/services/mcp/server.rb",
                    "https://raw.githubusercontent.com/antiwork/gumroad/568ff51e68eba890f27387190b9daf61edebc598/app/services/mcp/events.rb",
                    "https://raw.githubusercontent.com/antiwork/gumroad/568ff51e68eba890f27387190b9daf61edebc598/app/services/mcp/event_webhook.rb",
                    "https://raw.githubusercontent.com/antiwork/gumroad/568ff51e68eba890f27387190b9daf61edebc598/app/services/mcp/event_signature.rb",
                    "https://raw.githubusercontent.com/antiwork/gumroad/568ff51e68eba890f27387190b9daf61edebc598/app/models/mcp_event_subscription.rb"
                ],
                "quote": "OpenSSL::HMAC.digest(\"SHA256\", key, \"#{message_id}.#{timestamp}.#{body}\")"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.gumroad_owner_profile_token",
                "detail": "Anonymous GET /v2/user returned 401 with a Doorkeeper Bearer challenge. Gumroad's positive controller test asserts success, user.id, and email with view_profile. The reference sample omits user.id and shows the alternate user.user_id. The official CLI tests that GET /user sends the Bearer header. Its narrower view_public test excludes email, but new dashboard-registered apps omit view_public from their allowed scopes. Confirm owner consent, header delivery, and revocation using a view_profile-only token. The help guide calls for a header and shows a form example; this route uses the Bearer header. Gumroad's REST reference is a rendered page. A first-party OpenAPI document remains unverified."
            },
            {
                "surface": "events",
                "needs": "events.gumroad_seller_ping_owner_delivery",
                "detail": "Optional signing for the seller's Settings > Advanced Ping URL uses X-Gumroad-Signature, t=<seconds>,v1=<hex>, over the raw body prefixed by the timestamp and a period, with a five-minute allowance. The public Ping page discusses sale and refund deliveries, while the vendor's delivery router adds the seller's own URL for sale only. Confirm event coverage, signed test and live deliveries, replay identity, and rotation with an owner before enabling inbound setup."
            },
            {
                "surface": "events",
                "needs": "events.gumroad_resource_subscription_proof",
                "detail": "REST resource subscriptions are a separate view_sales lifecycle. The create response returns a registration ID for delete and test. Deliveries to the application's callback have no per-subscription signing secret, so this definition has no verified receiver for them."
            },
            {
                "surface": "mcp",
                "needs": "mcp.gumroad_registration_and_owner_consent",
                "detail": "The documented Muse, Claude, and Cursor endpoints each returned a 401 with exact path-scoped metadata on gumroad.com. The issuer advertises dynamic registration, public clients, and S256. Users authorize a creator account. Verify registration and callback compatibility, a narrow consent grant, and protected tool listing before enabling setup."
            },
            {
                "surface": "mcp",
                "needs": "mcp.gumroad_chatgpt_events_lifecycle",
                "detail": "Gumroad's vendor source gates the draft MCP event extension on its ChatGPT endpoint, a seller feature flag, and an OAuth application. A view_sales grant can subscribe to sale.created over HTTPS with a client-supplied Standard Webhooks secret. The signed challenge, 5-minute to 24-hour leases, stable event ID, and null replay cursor are source-backed. An enabled seller and a register, verify, deliver, renew, and revoke journey remain pending."
            }
        ]
    }
};
