declare const _default: {
    readonly format: 1;
    readonly id: "gumroad";
    readonly name: "Gumroad";
    readonly reference: {
        readonly domain: "gumroad.com";
        readonly categories: readonly ["commerce"];
        readonly credentials: {
            readonly profile_access_token: {
                readonly type: "secret";
                readonly label: "Gumroad profile OAuth access token";
                readonly permissions: "Authorize a registered Gumroad app with only view_profile. The token can read the creator's profile and products. The profile response can include the creator's email.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "OAuth access token";
                    readonly secret: true;
                    readonly help: "Request view_profile through the authorization-code flow for a registered app. Copy its access token. The dashboard's Generate access token button grants broader account and write scopes.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://gumroad.com/api#user";
                readonly base_url: "https://api.gumroad.com/v2";
                readonly headers: {
                    readonly Accept: "application/json";
                };
                readonly accepts: readonly [{
                    readonly credential: "profile_access_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /user";
                    readonly expect: {
                        readonly success: true;
                    };
                    readonly account: "{user.id}";
                    readonly name: "{user.name}";
                    readonly examples: readonly [{
                        readonly credential: "profile_access_token";
                        readonly credential_values: {
                            readonly token: "fixture";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://api.gumroad.com/v2/user";
                        };
                        readonly auth_headers: {
                            readonly Authorization: "Bearer fixture";
                        };
                        readonly response: {
                            readonly body: {
                                readonly success: true;
                                readonly user: {
                                    readonly id: "creator";
                                    readonly email: "creator@example.com";
                                };
                            };
                            readonly account: "creator";
                        };
                        readonly refused_responses: readonly [{
                            readonly success: true;
                            readonly user: {
                                readonly user_id: "creator";
                            };
                        }];
                    }];
                };
                readonly actions: readonly [{
                    readonly name: "get_profile";
                    readonly request: "GET /user";
                    readonly summary: "Read the authenticated Gumroad profile, including identifiers, email, profile and store images and URLs, currency, bio, social handle, product links, and storefront search metadata when present.";
                    readonly response_media_type: "application/json";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://gumroad.com/help/article/280-create-application-api", "https://github.com/antiwork/omniauth-gumroad", "https://gumroad.com/help/article/326-teams-and-roles", "https://gumroad.com/pricing"];
                readonly quote: "https://api.gumroad.com/oauth/token";
            };
            readonly bearer_header: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://raw.githubusercontent.com/antiwork/gumroad-cli/ecf4bd4819fc03769141c1db3e52b4953132b029/internal/api/client.go", "https://raw.githubusercontent.com/antiwork/gumroad-cli/ecf4bd4819fc03769141c1db3e52b4953132b029/internal/api/client_test.go"];
                readonly quote: "req.Header.Set(\"Authorization\", \"Bearer \"+c.token)";
            };
            readonly scopes: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://raw.githubusercontent.com/antiwork/gumroad/568ff51e68eba890f27387190b9daf61edebc598/app/javascript/components/ApiDocumentation/Scopes.tsx", "https://raw.githubusercontent.com/antiwork/gumroad/568ff51e68eba890f27387190b9daf61edebc598/app/models/oauth_application.rb", "https://raw.githubusercontent.com/antiwork/gumroad/568ff51e68eba890f27387190b9daf61edebc598/config/initializers/doorkeeper.rb", "https://raw.githubusercontent.com/antiwork/gumroad/568ff51e68eba890f27387190b9daf61edebc598/spec/requests/oauth_applications_pages_spec.rb"];
                readonly quote: "read-only access to the user's public information and products.";
            };
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://gumroad.com/api#user", "https://raw.githubusercontent.com/antiwork/gumroad/568ff51e68eba890f27387190b9daf61edebc598/app/javascript/components/ApiDocumentation/responseFieldDefinitions.ts", "https://raw.githubusercontent.com/antiwork/gumroad/568ff51e68eba890f27387190b9daf61edebc598/app/models/concerns/user/as_json.rb", "https://raw.githubusercontent.com/antiwork/gumroad/568ff51e68eba890f27387190b9daf61edebc598/spec/controllers/api/v2/users_controller_spec.rb", "https://raw.githubusercontent.com/antiwork/gumroad/568ff51e68eba890f27387190b9daf61edebc598/app/javascript/components/ApiDocumentation/Endpoints/User.tsx"];
                readonly quote: "Unique identifier for the user";
            };
            readonly ping: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://gumroad.com/ping#verifying-pings", "https://raw.githubusercontent.com/antiwork/gumroad/568ff51e68eba890f27387190b9daf61edebc598/app/javascript/pages/Public/Ping.tsx", "https://raw.githubusercontent.com/antiwork/gumroad/568ff51e68eba890f27387190b9daf61edebc598/app/modules/user/ping_notification.rb", "https://raw.githubusercontent.com/antiwork/gumroad/568ff51e68eba890f27387190b9daf61edebc598/spec/services/ping_signature_spec.rb"];
                readonly quote: "X-Gumroad-Signature";
            };
            readonly ping_signed_input: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://raw.githubusercontent.com/antiwork/gumroad/568ff51e68eba890f27387190b9daf61edebc598/app/services/ping_signature.rb"];
                readonly quote: "OpenSSL::HMAC.hexdigest(\"SHA256\", secret, \"#{timestamp}.#{body}\")";
            };
            readonly resource_subscriptions: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://gumroad.com/api#resource-subscriptions", "https://raw.githubusercontent.com/antiwork/gumroad/568ff51e68eba890f27387190b9daf61edebc598/app/sidekiq/post_to_individual_ping_endpoint_worker.rb"];
                readonly quote: "an application's resource subscription holds no seller secret to verify against.";
            };
            readonly mcp: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://gumroad.com/muse", "https://gumroad.com/cursor", "https://gumroad.com/help/article/355-connect-ai-assistants-to-gumroad", "https://gumroad.com/.well-known/mcp.json", "https://gumroad.com/.well-known/oauth-protected-resource/muse/v1/mcp", "https://gumroad.com/.well-known/oauth-authorization-server"];
                readonly quote: "https://gumroad.com/muse/v1/oauth2/register";
            };
            readonly mcp_events: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://raw.githubusercontent.com/antiwork/gumroad/568ff51e68eba890f27387190b9daf61edebc598/app/services/mcp/server.rb", "https://raw.githubusercontent.com/antiwork/gumroad/568ff51e68eba890f27387190b9daf61edebc598/app/services/mcp/events.rb", "https://raw.githubusercontent.com/antiwork/gumroad/568ff51e68eba890f27387190b9daf61edebc598/app/services/mcp/event_webhook.rb", "https://raw.githubusercontent.com/antiwork/gumroad/568ff51e68eba890f27387190b9daf61edebc598/app/services/mcp/event_signature.rb", "https://raw.githubusercontent.com/antiwork/gumroad/568ff51e68eba890f27387190b9daf61edebc598/app/models/mcp_event_subscription.rb"];
                readonly quote: "OpenSSL::HMAC.digest(\"SHA256\", key, \"#{message_id}.#{timestamp}.#{body}\")";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.gumroad_owner_profile_token";
            readonly detail: "Anonymous GET /v2/user returned 401 with a Doorkeeper Bearer challenge. Gumroad's positive controller test asserts success, user.id, and email with view_profile. The reference sample omits user.id and shows the alternate user.user_id. The official CLI tests that GET /user sends the Bearer header. Its narrower view_public test excludes email, but new dashboard-registered apps omit view_public from their allowed scopes. Confirm owner consent, header delivery, and revocation using a view_profile-only token. The help guide calls for a header and shows a form example; this route uses the Bearer header. Gumroad's REST reference is a rendered page. A first-party OpenAPI document remains unverified.";
        }, {
            readonly surface: "events";
            readonly needs: "events.gumroad_seller_ping_owner_delivery";
            readonly detail: "Optional signing for the seller's Settings > Advanced Ping URL uses X-Gumroad-Signature, t=<seconds>,v1=<hex>, over the raw body prefixed by the timestamp and a period, with a five-minute allowance. The public Ping page discusses sale and refund deliveries, while the vendor's delivery router adds the seller's own URL for sale only. Confirm event coverage, signed test and live deliveries, replay identity, and rotation with an owner before enabling inbound setup.";
        }, {
            readonly surface: "events";
            readonly needs: "events.gumroad_resource_subscription_proof";
            readonly detail: "REST resource subscriptions are a separate view_sales lifecycle. The create response returns a registration ID for delete and test. Deliveries to the application's callback have no per-subscription signing secret, so this definition has no verified receiver for them.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.gumroad_registration_and_owner_consent";
            readonly detail: "The documented Muse, Claude, and Cursor endpoints each returned a 401 with exact path-scoped metadata on gumroad.com. The issuer advertises dynamic registration, public clients, and S256. Users authorize a creator account. Verify registration and callback compatibility, a narrow consent grant, and protected tool listing before enabling setup.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.gumroad_chatgpt_events_lifecycle";
            readonly detail: "Gumroad's vendor source gates the draft MCP event extension on its ChatGPT endpoint, a seller feature flag, and an OAuth application. A view_sales grant can subscribe to sale.created over HTTPS with a client-supplied Standard Webhooks secret. The signed challenge, 5-minute to 24-hour leases, stable event ID, and null replay cursor are source-backed. An enabled seller and a register, verify, deliver, renew, and revoke journey remain pending.";
        }];
    };
};
export default _default;
