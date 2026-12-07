declare const _default: {
    readonly format: 1;
    readonly id: "bannerbear";
    readonly name: "Bannerbear";
    readonly reference: {
        readonly domain: "bannerbear.com";
        readonly categories: readonly ["design", "video"];
        readonly credentials: {
            readonly v5_api_key: {
                readonly type: "secret";
                readonly label: "Bannerbear V5 API key";
                readonly permissions: "A V5 key can be limited to specific resource actions. An unscoped key has full access. The named read returns the account quota and the key's scope and origin settings.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "V5 API key";
                    readonly secret: true;
                    readonly help: "Create a V5 key from the Bannerbear workspace API Keys page. Select only the permissions needed by your workflows.";
                }];
            };
            readonly mcp_sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to Bannerbear";
                readonly permissions: "The default hosted profile includes tools to manage templates, publications, generation, and workflows. Review the requested access before connecting.";
                readonly discover: "https://mcp.bannerbear.com/";
                readonly registration: "dynamic";
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://api.bannerbear.com/v5";
                readonly url: "https://developers.bannerbear.com/v5/";
                readonly accepts: readonly [{
                    readonly credential: "v5_api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /account";
                    readonly account: "{uid}";
                    readonly response_fields: readonly ["quota"];
                };
                readonly actions: readonly [{
                    readonly name: "get_account";
                    readonly request: "GET /account";
                    readonly summary: "Read the connected Bannerbear account's quota and the active V5 key's scope metadata.";
                }];
            };
            readonly mcp: {
                readonly url: "https://mcp.bannerbear.com/";
                readonly registration: "dynamic";
                readonly accepts: readonly [{
                    readonly credential: "mcp_sign_in";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.bannerbear.com/v5/"];
                readonly quote: "V5 API Keys are not compatible with V2 endpoints, and vice versa.";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.bannerbear.com/v5/", "https://api.bannerbear.com/v5/openapi.json"];
                readonly quote: "To check your account status at any time you can use this endpoint.";
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://www.bannerbear.com/v5/help/articles/583-how-to-connect-an-ai-client-to-my-workspace/", "https://mcp.bannerbear.com/.well-known/oauth-protected-resource", "https://app.bannerbear.com/.well-known/oauth-authorization-server"];
                readonly quote: "Your MCP client's connect flow handles the authorization for you";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.bannerbear.com/v5/", "https://www.bannerbear.com/v5/developers/libraries-sdks/", "https://www.bannerbear.com/v5/help/articles/499-how-to-set-webhooks/"];
                readonly quote: "Each webhook has a signing key, and deliveries are signed with it.";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.bannerbear_live_v5_key_and_full_import";
            readonly detail: "The V5 REST specification includes write operations and remains reference evidence. The named account read is available separately. An owner key remains untested.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.bannerbear_profile_scope_and_consent";
            readonly detail: "Public discovery at the default origin returned a resource-bound OAuth challenge and supports dynamic client registration. The workflow and account paths advertised the root resource, so scoped profiles remain unqualified for exact endpoint admission. Browser consent and tool access remain unverified.";
        }, {
            readonly surface: "events";
            readonly needs: "events.bannerbear_v5_signed_fixture";
            readonly detail: "V5 create and delete use the webhook API, with the signing key returned by creation. A complete vendor-signed delivery fixture and automatic registration remain unqualified.";
        }];
    };
};
export default _default;
