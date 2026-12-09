declare const _default: {
    readonly format: 1;
    readonly id: "wrike";
    readonly name: "Wrike";
    readonly reference: {
        readonly domain: "wrike.com";
        readonly categories: readonly ["project-management"];
        readonly credentials: {
            readonly permanent_token: {
                readonly type: "secret";
                readonly label: "Wrike Permanent Access Token";
                readonly permissions: "The token inherits the permissions of the user who creates it. The REST credential check and account action use read endpoints.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Permanent Access Token";
                    readonly secret: true;
                    readonly help: "Create the token in the API tab under Apps & Integrations in your Wrike profile.";
                }];
            };
        };
        readonly settings: readonly [{
            readonly id: "api_host";
            readonly label: "Wrike account hostname";
            readonly help: "Copy the hostname from your Wrike account URL. Use the hostname where the token's account is hosted.";
            readonly placeholder: "www.wrike.com";
            readonly pattern: "^(?:www|app-(?:eu|us2|ap))\\.wrike\\.com$";
            readonly host: {
                readonly suffixes: readonly ["wrike.com"];
            };
        }];
        readonly surfaces: {
            readonly api: {
                readonly type: "openapi";
                readonly description: "https://developers.wrike.com/openapi/wrike_api_v4_ver154.yaml";
                readonly document_operations: readonly ["GET_account_empty"];
                readonly base_url: "https://{api_host}/api/v4";
                readonly headers: {
                    readonly Accept: "application/json";
                };
                readonly accepts: readonly [{
                    readonly credential: "permanent_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /contacts?me=true";
                    readonly expect: {
                        readonly kind: "contacts";
                        readonly "data.0.me": true;
                    };
                    readonly account: "{data.0.id}";
                };
                readonly actions: readonly [{
                    readonly name: "get_current_account";
                    readonly request: "GET /account";
                    readonly summary: "Read the current Wrike account.";
                }];
            };
            readonly mcp: {
                readonly url: "https://mcp.wrike.com/v2";
                readonly accepts: readonly [{
                    readonly credential: "permanent_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.wrike.com/docs/oauth-20-authorization.md", "https://developers.wrike.com/docs/mcp-legacy-authentication-pat.md"];
                readonly quote: "A Permanent Access Token belongs to an individual Wrike user and inherits that user's permissions.";
            };
            readonly settings: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.wrike.com/docs/faq.md", "https://developers.wrike.com/reference/getaccountempty.md"];
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.wrike.com/reference/getcontactsempty.md", "https://developers.wrike.com/reference/getaccountempty.md", "https://developers.wrike.com/docs/oauth-20-authorization.md"];
            };
            readonly openapi: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.wrike.com/changelog/thursday-july-03-2025.md", "https://developers.wrike.com/openapi/wrike_api_v4_ver154.yaml"];
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.wrike.com/docs/webhooks.md"];
                readonly quote: "hmacSha256(key: secret, value: request body)";
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.wrike.com/docs/setup-other-mcp-clients-with-wrike-mcp.md", "https://developers.wrike.com/docs/connect-wrike-mcp-as-a-custom-connector.md"];
                readonly quote: "Authorization: Bearer YOUR_ACCESS_TOKEN";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.oauth_refresh_host";
            readonly detail: "Both read methods support the wsReadOnly OAuth scope. The vendor's refresh instructions specify the returned regional host in prose and use the central login host in request examples.";
        }, {
            readonly surface: "events";
            readonly needs: "events.signed_challenge";
            readonly detail: "Wrike signs the request body with HMAC-SHA256 in X-Hook-Signature. Registration requires verifying that signature and returning a second HMAC over the X-Hook-Secret challenge. The cited guide leaves the signature encoding unspecified.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.wrike_preregistered_oauth";
            readonly detail: "The same MCP address also supports interactive OAuth after an administrator registers an app with the client callback. This entry uses the documented bearer token setup.";
        }];
    };
};
export default _default;
