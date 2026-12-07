declare const _default: {
    readonly format: 1;
    readonly id: "discourse";
    readonly name: "Discourse";
    readonly surfaces: {
        readonly webhook: {
            readonly setup: "import";
        };
    };
    readonly reference: {
        readonly domain: "discourse.org";
        readonly categories: readonly ["social", "customer-support"];
        readonly settings: readonly [{
            readonly id: "host";
            readonly label: "Discourse forum hostname";
            readonly placeholder: "forum.example.com";
            readonly help: "Enter the hostname of your forum. Your administrator can enable MCP and control which OAuth clients may connect to that forum.";
            readonly host: {
                readonly owner_named: true;
            };
        }];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Discourse API key and username";
                readonly permissions: "Use a Single User key with Read-only scope. It can send GET requests that the selected user can access, including reads of posts visible to that user.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "Ask a forum administrator to create a Single User API key with Read-only scope in the forum administration panel.";
                }, {
                    readonly id: "username";
                    readonly label: "API username";
                    readonly help: "Enter the Discourse user authorized for this key.";
                }];
            };
            readonly webhook_secret: {
                readonly type: "secret";
                readonly label: "Discourse webhook secret";
                readonly permissions: "Proves the bytes came from a sender that knows the shared webhook secret.";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "Signing secret";
                    readonly secret: true;
                    readonly help: "Set a shared secret on the webhook in the forum administration panel and copy it to the receiver.";
                }];
            };
            readonly mcp_sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to Discourse MCP";
                readonly permissions: "MCP tools operate with the signed-in Discourse user's forum permissions and the forum's enabled MCP policies.";
                readonly discover: "https://{host}/mcp";
                readonly registration: "client_id_document";
                readonly client: {
                    readonly setup: readonly ["Ask your forum administrator to enable MCP and allow your OAuth client before signing in."];
                };
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://docs.discourse.org/";
                readonly base_url: "https://{host}";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Api-Key";
                        readonly value: "{token}";
                        readonly headers: {
                            readonly "Api-Username": "{username}";
                        };
                    };
                }];
                readonly check: {
                    readonly request: "GET /session/current.json";
                    readonly account: "{current_user.id}";
                };
                readonly actions: readonly [{
                    readonly name: "get_post";
                    readonly request: "GET /posts/{id}.json";
                    readonly summary: "Read one post visible to the configured API user.";
                    readonly input: {
                        readonly id: {
                            readonly type: "integer";
                            readonly in: "path";
                            readonly required: true;
                            readonly description: "The numeric post ID.";
                        };
                    };
                }];
            };
            readonly mcp: {
                readonly url: "https://{host}/mcp";
                readonly registration: "client_id_document";
                readonly accepts: readonly [{
                    readonly credential: "mcp_sign_in";
                }];
            };
            readonly events: {
                readonly by_hand: true;
                readonly accepts: readonly [{
                    readonly credential: "webhook_secret";
                }];
                readonly requires: "Forum administrator access to webhook settings and an endpoint that can receive HTTPS deliveries.";
                readonly setup: readonly ["Open the forum administration webhooks page and add this receiver URL: {events_url}", "Choose JSON and the specific events and categories you need. The system user may expose staff-only content in a payload.", "Configure a signing secret and send a test to confirm delivery."];
                readonly verify: {
                    readonly type: "hmac_sha256";
                    readonly encoding: "hex";
                    readonly header: "X-Discourse-Event-Signature";
                    readonly header_format: "sha256={signature}";
                    readonly signed_content: "{body}";
                };
                readonly event_type: "{header.X-Discourse-Event}";
                readonly event_id: "{header.X-Discourse-Event-Id}";
                readonly deliveries_repeat: true;
                readonly examples: readonly [{
                    readonly name: "Discourse Ruby sender with a synthetic post";
                    readonly source: "https://raw.githubusercontent.com/discourse/discourse/32ca07f25ff7f6453f3e9153ecb0810fc5b31fee/app/jobs/regular/emit_web_hook_event.rb";
                    readonly at: "2026-12-07T00:00:00Z";
                    readonly secret: "fixture-discourse-signing-secret";
                    readonly headers: {
                        readonly "Content-Type": "application/json";
                        readonly "X-Discourse-Event": "post_created";
                        readonly "X-Discourse-Event-Id": "42";
                        readonly "X-Discourse-Event-Signature": "sha256=3ded97c2906d1d518e6772ef82b386ff6533afc92c2704feea0302c519e69cbc";
                    };
                    readonly body: "{\"post\":{\"id\":17,\"topic_id\":4,\"cooked\":\"<p>Café from a fixture</p>\"}}";
                    readonly expected: {
                        readonly proof: "signature";
                        readonly event: null;
                        readonly id: null;
                        readonly account: null;
                    };
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://meta.discourse.org/t/create-and-configure-an-api-key/230124", "https://raw.githubusercontent.com/discourse/discourse/main/app/models/api_key_scope.rb", "https://docs.discourse.org/", "https://raw.githubusercontent.com/discourse/discourse_api_docs/main/openapi.yml"];
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.discourse.org/", "https://raw.githubusercontent.com/discourse/discourse_api_docs/main/openapi.yml", "https://raw.githubusercontent.com/discourse/discourse/main/config/routes.rb", "https://raw.githubusercontent.com/discourse/discourse/main/app/controllers/session_controller.rb", "https://raw.githubusercontent.com/discourse/discourse/main/spec/requests/session_controller_spec.rb"];
                readonly quote: "expect(response.parsed_body.dig(\"current_user\", \"id\")).to eq(user.id)";
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://meta.discourse.org/t/connect-your-ai-apps-to-your-community-with-discourse-s-built-in-mcp-server/412755", "https://meta.discourse.org/.well-known/oauth-protected-resource/mcp", "https://meta.discourse.org/.well-known/oauth-authorization-server"];
                readonly quote: "mcp_oauth_client_id_metadata_policy";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://meta.discourse.org/t/configure-webhooks-that-trigger-on-discourse-events-to-integrate-with-external-services/49045", "https://raw.githubusercontent.com/discourse/discourse/32ca07f25ff7f6453f3e9153ecb0810fc5b31fee/app/jobs/regular/emit_web_hook_event.rb"];
                readonly quote: "X-Discourse-Event-Signature consists of sha256= and hmac of raw payload";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.discourse_live_read_only_key_and_full_import";
            readonly detail: "The published OpenAPI YAML and vendor application tests are linked above. Acceptance of the dual-header Single User Read-only key and a complete OpenAPI import remain unqualified in an owner forum.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.discourse_owner_forum_consent";
            readonly detail: "The vendor-operated Meta forum requires OAuth and publishes resource-bound client ID metadata and S256 support. Each forum can restrict clients or disable MCP. Owner forum sign-in and tool access remain unverified.";
        }, {
            readonly surface: "events";
            readonly needs: "events.discourse_live_delivery_routing";
            readonly detail: "The pinned first-party Ruby sender signs the raw body only. The event name and delivery ID are unsigned claims. No signed delivery time or unique replay identifier is available, so guided event routing and managed deduplication remain unavailable. Owner forum delivery and automated registration remain unverified.";
        }];
    };
};
export default _default;
