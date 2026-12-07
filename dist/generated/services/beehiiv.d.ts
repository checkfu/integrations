declare const _default: {
    readonly format: 1;
    readonly id: "beehiiv";
    readonly name: "Beehiiv";
    readonly surfaces: {
        readonly webhook: {
            readonly setup: "import";
            readonly secretPrefixes: readonly ["whsec_"];
        };
    };
    readonly reference: {
        readonly domain: "beehiiv.com";
        readonly categories: readonly ["email", "marketing"];
        readonly settings: readonly [{
            readonly id: "publication_id";
            readonly label: "Beehiiv publication ID";
            readonly placeholder: "pub_00000000-0000-4000-8000-000000000000";
            readonly pattern: "^pub_[0-9A-Fa-f-]+$";
            readonly help: "Use the prefixed publication ID for the publication that the key is scoped to.";
        }];
        readonly credentials: {
            readonly publication_key: {
                readonly type: "secret";
                readonly label: "Beehiiv publication-scoped API key";
                readonly permissions: "Create a key restricted to this one publication. That restriction limits which publication a key can reach. Other API operations within the publication may still be authorized. The catalog reads its publication metadata.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Publication API key";
                    readonly secret: true;
                    readonly help: "In Workspace Settings, open API and create a key restricted to the selected publication. Copy it before leaving the page.";
                }];
            };
            readonly docs_oauth: {
                readonly type: "oauth_discovered";
                readonly label: "Connect to Beehiiv developer documentation";
                readonly discover: "https://developers.beehiiv.com/_mcp/server";
                readonly registration: "client_id_document";
                readonly permissions: "The documentation server lists four discovery tools for searching, querying, and fetching developer documentation. Publication API credentials and scopes are separate.";
            };
            readonly signing_secret: {
                readonly type: "secret";
                readonly label: "Beehiiv webhook signing secret";
                readonly permissions: "Verifies deliveries for one webhook endpoint in the selected publication.";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "Webhook signing secret";
                    readonly secret: true;
                    readonly help: "Copy the signing secret from the endpoint details in Settings, then Webhooks.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://developers.beehiiv.com/api-reference/publications/show";
                readonly base_url: "https://api.beehiiv.com/v2";
                readonly accepts: readonly [{
                    readonly credential: "publication_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /publications/{publication_id}";
                    readonly account: "{data.id}";
                    readonly response_fields: readonly ["data.id", "data.name"];
                };
                readonly actions: readonly [{
                    readonly name: "get_publication";
                    readonly request: "GET /publications/{publication_id}";
                    readonly summary: "Read the selected publication's ID, name, organization name, referral-program flag, and creation time. The request omits the optional subscriber and engagement statistics expansion.";
                }];
            };
            readonly mcp: {
                readonly url: "https://developers.beehiiv.com/_mcp/server";
                readonly registration: "client_id_document";
                readonly accepts: readonly [{
                    readonly credential: "docs_oauth";
                }];
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "signing_secret";
                }];
                readonly requires: "Beehiiv Lite or higher, with permission to manage webhooks for the selected publication.";
                readonly setup: readonly ["In the publication, open Settings, then Webhooks, and create an endpoint.", "Use this callback URL: {events_url}", "Select the event and copy the endpoint's signing secret from its details."];
                readonly verify: {
                    readonly type: "hmac_sha256";
                    readonly encoding: "base64";
                    readonly header: "svix-signature";
                    readonly header_format: "v1,{signature}";
                    readonly header_separator: " ";
                    readonly signing_id: "{header.svix-id}";
                    readonly signed_content: "{header.svix-id}.{header.svix-timestamp}.{body}";
                    readonly secret: {
                        readonly strip_prefix: "whsec_";
                        readonly decode: "base64";
                    };
                    readonly timestamp: {
                        readonly value: "{header.svix-timestamp}";
                        readonly unit: "s";
                        readonly tolerance_seconds: 300;
                    };
                };
                readonly event_type: "{body.event_type}";
                readonly event_id: "{body.uid}";
                readonly field_formats: {
                    readonly id: "opaque_id";
                };
                readonly types: readonly [{
                    readonly type: "post.sent";
                    readonly summary: "A publication sends a post.";
                }, {
                    readonly type: "subscription.confirmed";
                    readonly summary: "A subscriber confirms their subscription.";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.beehiiv.com/welcome/create-an-api-key"];
                readonly quote: "The beehiiv API key is used as the Bearer Token for all requests.";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.beehiiv.com/api-reference/publications/show", "https://developers.beehiiv.com/api-reference/publications/show.md"];
                readonly quote: "A unique prefixed id of the publication";
            };
            readonly oauth: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.beehiiv.com/oauth2/"];
                readonly quote: "For more information about registering an OAuth client, contact";
            };
            readonly openapi: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.beehiiv.com/llms.txt", "https://developers.beehiiv.com/openapi.json"];
            };
            readonly docs_mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.beehiiv.com/llms.txt", "https://developers.beehiiv.com/.well-known/oauth-protected-resource/_mcp/server", "https://developers.beehiiv.com/.well-known/oauth-authorization-server/_mcp/oauth"];
                readonly quote: "client_id_metadata_document_supported";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.beehiiv.com/webhooks/", "https://developers.beehiiv.com/webhooks/post/sent", "https://developers.beehiiv.com/webhooks/subscription/confirmed", "https://developers.beehiiv.com/api-reference/webhooks/create", "https://developers.beehiiv.com/api-reference/webhooks/delete"];
                readonly quote: "svix-signature";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.beehiiv_scoped_owner_receipt";
            readonly detail: "An anonymous read for a synthetic publication returned 401 with INVALID_API_KEY. The documented response identifies the selected publication. The key guide documents a 404 for out-of-scope publications, the same response as for a missing publication. Both outcomes await an owner-issued key. The named request pins its publication to the setup setting, which the generated OpenAPI action cannot represent. The full vendor OpenAPI describes broader operations and remains source evidence.";
        }, {
            readonly surface: "sign-in";
            readonly needs: "oauth.beehiiv_client_registration";
            readonly detail: "Beehiiv tells external integration builders to use OAuth2 and contact Support to register a client. Its authorization and token routes are under https://app.beehiiv.com/oauth, and the read requires publications:read. Client approval, configured redirect, token exchange, and owner consent remain unverified.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.beehiiv_documentation_consent";
            readonly detail: "The documentation MCP initialized anonymously and listed searchDocs, keywordSearch, askDocs, and fetchPage. The resource metadata identifies a separate issuer that advertises Client ID Metadata Documents and S256. OAuth consent and tool execution remain unverified.";
        }, {
            readonly surface: "events";
            readonly needs: "events.beehiiv_owner_lifecycle";
            readonly detail: "Beehiiv documents publication-scoped create and remove routes on Lite or higher. The create response does not show the signing secret, which the dashboard exposes. The Svix SDK fixture checks the verification recipe. Owner-authorized registration, delivered headers, and cleanup remain unverified.";
        }];
    };
};
export default _default;
