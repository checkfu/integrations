declare const _default: {
    readonly format: 1;
    readonly id: "brandfetch";
    readonly name: "Brandfetch";
    readonly surfaces: {
        readonly webhook: {
            readonly setup: "import";
            readonly secretPrefixes: readonly ["whsec_"];
        };
    };
    readonly reference: {
        readonly domain: "brandfetch.com";
        readonly categories: readonly ["marketing"];
        readonly settings: readonly [{
            readonly id: "brand_domain";
            readonly label: "Brand domain";
            readonly placeholder: "brandfetch.com";
            readonly pattern: "^(?=.{1,253}$)(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\\.)+[A-Za-z](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?$";
            readonly help: "Enter one fully qualified domain, such as brandfetch.com. Use the ASCII form for an internationalized domain.";
        }];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Brandfetch API key";
                readonly permissions: "The key identifies its Brandfetch organization and can use the Brand API and shared credit quota. The viewer check and brandfetch.com lookup are free.";
                readonly fields: readonly [{
                    readonly id: "key";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "Copy the secret API key from Keys and MCP in the Brandfetch developer dashboard.";
                }];
            };
            readonly mcp_sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to Brandfetch";
                readonly discover: "https://mcp.brandfetch.io/mcp";
                readonly registration: "dynamic";
                readonly token_url: "https://developers.brandfetch.com/api/oauth/token";
                readonly permissions: "Brandfetch issues the read scope. Some tools consume credits from the selected API key, and send_feedback sends feedback to Brandfetch.";
                readonly client: {
                    readonly setup: readonly ["Create an API key and public client ID in Keys and MCP if the Brandfetch workspace needs them.", "In Brandfetch's consent screen, choose the workspace's existing API key and client ID and approve access."];
                };
            };
            readonly signing_secret: {
                readonly type: "secret";
                readonly label: "Brandfetch webhook signing secret";
                readonly permissions: "This secret verifies deliveries for one webhook.";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "Signing secret";
                    readonly secret: true;
                    readonly help: "Copy the webhook's secret field including its whsec_ prefix.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://docs.brandfetch.com/reference/brand-api-domain.md";
                readonly base_url: "https://api.brandfetch.io/v2";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {key}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /viewer";
                    readonly expect: {
                        readonly type: "api-key";
                    };
                    readonly account: "{organization.id}";
                    readonly response_fields: readonly ["id"];
                };
                readonly actions: readonly [{
                    readonly name: "get_indexed_brand";
                    readonly request: "GET /brands/domain/{brand_domain}?cachedOnly=true";
                    readonly summary: "Read the indexed profile for one configured domain. An unindexed domain returns 204.";
                }];
            };
            readonly mcp: {
                readonly url: "https://mcp.brandfetch.io/mcp";
                readonly registration: "dynamic";
                readonly accepts: readonly [{
                    readonly credential: "mcp_sign_in";
                }];
            };
            readonly events: {
                readonly by_hand: true;
                readonly accepts: readonly [{
                    readonly credential: "signing_secret";
                }];
                readonly requires: "A Brandfetch organization with an active paid subscription.";
                readonly setup: readonly ["Register this public HTTPS URL using the Brandfetch GraphQL createWebhook mutation: {events_url}", "Select the event types and use the returned webhook URN to subscribe it to the brands you want to follow.", "Brandfetch charges one credit when you add a brand and each calendar month while you keep the subscription, even if the webhook is disabled. Subscribing to brandfetch.com uses a subscription slot and costs no credits.", "Copy the returned webhook secret including its whsec_ prefix.", "Branch on the signed test field and skip business actions when it is true."];
                readonly verify: {
                    readonly type: "standard_webhooks";
                    readonly tolerance_seconds: 300;
                };
                readonly deliveries_repeat: true;
                readonly event_id: "{header.webhook-id}";
                readonly event_type: "{body.type}";
                readonly field_formats: {
                    readonly id: "opaque_id";
                };
                readonly occurred_at: {
                    readonly value: "{body.timestamp}";
                    readonly unit: "iso";
                };
                readonly examples: readonly [{
                    readonly name: "Brandfetch update shape signed with the documented Standard Webhooks SDK";
                    readonly source: "https://docs.brandfetch.com/delivery-methods/webhooks/overview.md#example-event-payload";
                    readonly at: "2026-12-07T00:00:00Z";
                    readonly secret: "whsec_Zml4dHVyZS1vbmx5LWJyYW5kZmV0Y2gtc2lnbmluZw==";
                    readonly headers: {
                        readonly "webhook-id": "msg_brandfetch_fixture";
                        readonly "webhook-delivery-id": "attempt_brandfetch_fixture";
                        readonly "webhook-timestamp": "1796601600";
                        readonly "webhook-signature": "v1,I/UVpqDIF/28FQkXjKusUhDCXxQkAilvcJ8eASz8HtE=";
                    };
                    readonly body: "{\"data\":{\"object\":{\"domain\":\"brandfetch.com\"},\"urn\":\"urn:brandfetch:brand:fixture\"},\"delivery\":\"urn:brandfetch:organization:fixture:webhook:fixture:delivery:fixture\",\"timestamp\":\"2026-12-07T00:00:00Z\",\"type\":\"brand.updated\",\"webhook\":\"urn:brandfetch:organization:fixture:webhook:fixture\"}";
                    readonly expected: {
                        readonly proof: "signature";
                        readonly event: "brand.updated";
                        readonly id: "msg_brandfetch_fixture";
                        readonly account: null;
                        readonly claimed: {
                            readonly event: null;
                            readonly id: null;
                        };
                    };
                }];
                readonly types: readonly [{
                    readonly type: "brand.claimed";
                    readonly summary: "The brand owner claims the brand.";
                }, {
                    readonly type: "brand.deleted";
                    readonly summary: "Brandfetch soft-deletes the brand.";
                }, {
                    readonly type: "brand.updated";
                    readonly summary: "Brand data changes.";
                }, {
                    readonly type: "brand.rebranded";
                    readonly summary: "The brand changes its visual identity or name.";
                }, {
                    readonly type: "brand.company.updated";
                    readonly summary: "The brand's company data changes.";
                }, {
                    readonly type: "brand.verified";
                    readonly summary: "Brandfetch's curation team reviews the brand.";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly from: readonly ["https://docs.brandfetch.com/concepts/authentication.md"];
                readonly read: "2026-12-07";
                readonly quote: "Authorization: Bearer {API_KEY}";
            };
            readonly identity: {
                readonly from: readonly ["https://docs.brandfetch.com/reference/viewer-api.md"];
                readonly read: "2026-12-07";
                readonly quote: "Requests to this endpoint are free: they never consume API credits.";
            };
            readonly brand_api: {
                readonly from: readonly ["https://docs.brandfetch.com/brand-api/overview.md", "https://docs.brandfetch.com/reference/brand-api-domain.md"];
                readonly read: "2026-12-07";
                readonly quote: "When `true`, the Brand API answers from its store alone.";
            };
            readonly openapi: {
                readonly from: readonly ["https://docs.brandfetch.com/openapi.json"];
                readonly read: "2026-12-07";
            };
            readonly mcp: {
                readonly from: readonly ["https://docs.brandfetch.com/mcp/overview.md", "https://github.com/Brandfetch/brandfetch-mcp-server"];
                readonly read: "2026-12-07";
            };
            readonly mcp_oauth: {
                readonly from: readonly ["https://brandfetch.com/auth.md", "https://mcp.brandfetch.io/.well-known/oauth-protected-resource/mcp", "https://developers.brandfetch.com/.well-known/oauth-authorization-server"];
                readonly read: "2026-12-07";
                readonly quote: "Public clients only: no client secret is ever issued.";
            };
            readonly mcp_token_endpoint: {
                readonly from: readonly ["https://brandfetch.com/auth.md"];
                readonly read: "2026-12-07";
                readonly quote: "POST https://developers.brandfetch.com/api/oauth/token";
            };
            readonly webhook_signature: {
                readonly from: readonly ["https://docs.brandfetch.com/delivery-methods/webhooks/best-practices.md", "https://github.com/standard-webhooks/standard-webhooks/tree/main/libraries/javascript"];
                readonly read: "2026-12-07";
                readonly quote: "{webhook-id}.{webhook-timestamp}.{body}";
            };
            readonly webhook_algorithm: {
                readonly from: readonly ["https://docs.brandfetch.com/delivery-methods/webhooks/best-practices.md"];
                readonly read: "2026-12-07";
                readonly quote: "Compute the HMAC-SHA256 of the signed content with that key, and base64-encode it.";
            };
            readonly webhook_registration: {
                readonly from: readonly ["https://docs.brandfetch.com/delivery-methods/webhooks/overview.md", "https://docs.brandfetch.com/delivery-methods/webhooks/setup.md", "https://docs.brandfetch.com/delivery-methods/webhooks/event-types.md", "https://docs.brandfetch.com/delivery-methods/graphql.md"];
                readonly read: "2026-12-07";
                readonly quote: "A secret can’t be rotated.";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.brandfetch_owner_validation";
            readonly detail: "The viewer endpoint refused an anonymous request. An organization owner can verify the API-key response and read a cached brand with its key. Brandfetch charges credits for ordinary indexed results outside its free test domain.";
        }, {
            readonly surface: "api";
            readonly needs: "api.brandfetch_openapi_selection";
            readonly detail: "The full OpenAPI document includes standing-access purchases and lookups that can index a new domain. The named action enforces cached-only lookup.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.brandfetch_owner_consent";
            readonly detail: "The hosted endpoint returned a Bearer challenge, path-exact resource metadata, the developers.brandfetch.com issuer, dynamic registration, and S256. Brandfetch documents an opaque access token without an explicit expiration or refresh token. Workspace consent, revocation, and scoped tools require an owner. The separately documented MCP bearer token also needs owner validation.";
        }, {
            readonly surface: "events";
            readonly needs: "events.brandfetch_graphql_registration";
            readonly detail: "The createWebhook, addWebhookSubscriptions, sendWebhookTestEvent, and deleteWebhook mutations use the separate graphql.brandfetch.io endpoint and return mutation success envelopes. Secret replacement requires deleting and recreating the webhook and its subscriptions. Real lifecycle operations and signed deliveries require an eligible owner.";
        }];
    };
};
export default _default;
