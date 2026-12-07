declare const _default: {
    readonly format: 1;
    readonly id: "attentive";
    readonly name: "Attentive";
    readonly reference: {
        readonly domain: "attentive.com";
        readonly categories: readonly ["marketing", "messaging"];
        readonly credentials: {
            readonly app_key: {
                readonly type: "secret";
                readonly label: "Attentive private app API key";
                readonly permissions: "Use a private app created for the intended Attentive company and grant the minimum API scopes. The credential check reads installation identity. Its response also contains the app contact email.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Attentive API key";
                    readonly secret: true;
                    readonly help: "Create or open a private custom app under Built by you in the Attentive App Marketplace. Copy the API key from the app.";
                }];
            };
            readonly mcp_login: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to Attentive MCP";
                readonly discover: "https://attentive-ui-mcp.attentivemobile.com/mcp";
                readonly registration: "dynamic";
                readonly permissions: "Uses the vendor's default read-only business-data mode. The signed-in user's company access and enabled features govern the results. The server can switch among companies accessible to that user, and account reads can contain sensitive marketing data.";
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://api.attentivemobile.com/v1";
                readonly url: "https://docs.attentive.com/reference/getme";
                readonly headers: {
                    readonly Accept: "application/json";
                };
                readonly accepts: readonly [{
                    readonly credential: "app_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /me";
                    readonly account: "{companyId}";
                    readonly response_fields: readonly ["companyId", "applicationName"];
                };
            };
            readonly mcp: {
                readonly url: "https://attentive-ui-mcp.attentivemobile.com/mcp";
                readonly registration: "dynamic";
                readonly accepts: readonly [{
                    readonly credential: "mcp_login";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.attentive.com/reference/getme.md", "https://help.attentive.com/hc/en-us/articles/360062103592-Attentive-s-APIs"];
                readonly quote: "The installer company ID";
            };
            readonly authentication: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.attentive.com/docs/authentication.md", "https://docs.attentive.com/docs/create-and-manage-custom-apps", "https://docs.attentive.com/reference/access-token"];
                readonly quote: "https://api.attentivemobile.com/v1/me";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.attentive.com/docs/webhook-authentication", "https://docs.attentive.com/docs/webhook-payloads", "https://docs.attentive.com/docs/create-and-manage-webhooks", "https://docs.attentive.com/reference/createwebhook", "https://docs.attentive.com/reference/deletewebhook"];
                readonly quote: "x-attentive-hmac-sha256";
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.attentive.com/docs/mcp-installation", "https://docs.attentive.com/docs/mcp-about", "https://attentive-ui-mcp.attentivemobile.com/.well-known/oauth-protected-resource/mcp", "https://mcp-auth.attentivemobile.com/.well-known/oauth-authorization-server"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.attentive_owner_key_receipt";
            readonly detail: "The fixed /v1/me request returned 401 anonymously. A private app key and positive company receipt remain unverified. Public apps use a separate authorization-code installation flow. The full OpenAPI also covers messaging and subscriber writes and is not imported by this definition.";
        }, {
            readonly surface: "events";
            readonly needs: "events.attentive_signed_payload_and_subscription";
            readonly detail: "When signing is configured, Attentive signs the unmodified body with a per-webhook HMAC-SHA256 key and sends the hex digest in x-attentive-hmac-sha256. Copy the key from the webhook settings. The subscription endpoints create and remove hooks with POST /v1/webhooks and DELETE /v1/webhooks/{webhookId}. Creation returns the installed hook ID and no signing key. A worked signed delivery and create, verify, and remove receipt remain unqualified.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.attentive_account_consent";
            readonly detail: "The read-only endpoint returned 401 and resource-bound authorization metadata advertises dynamic registration and S256. The write-enabled URL is separate. Account consent, company selection, and authenticated read-only tools remain unverified.";
        }];
    };
};
export default _default;
