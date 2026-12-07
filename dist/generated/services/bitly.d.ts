declare const _default: {
    readonly format: 1;
    readonly id: "bitly";
    readonly name: "Bitly";
    readonly reference: {
        readonly domain: "bitly.com";
        readonly categories: readonly ["marketing"];
        readonly credentials: {
            readonly access_token: {
                readonly type: "secret";
                readonly label: "Bitly access token";
                readonly permissions: "The token acts as the Bitly user who generated it. The credential check and group action use read endpoints.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Access token";
                    readonly secret: true;
                    readonly help: "Generate a generic access token in your Bitly API settings.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://api-ssl.bitly.com/v4";
                readonly accepts: readonly [{
                    readonly credential: "access_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /user";
                    readonly account: "{login}";
                };
                readonly actions: readonly [{
                    readonly name: "get_group";
                    readonly request: "GET /groups/{group_guid}";
                    readonly summary: "Read one Bitly group by its GUID.";
                    readonly input: {
                        readonly group_guid: {
                            readonly type: "string";
                            readonly description: "The Bitly GUID of the group to read.";
                            readonly required: true;
                            readonly in: "path";
                        };
                    };
                }];
            };
            readonly mcp: {
                readonly url: "https://api-ssl.bitly.com/v4/mcp";
                readonly accepts: readonly [{
                    readonly credential: "access_token";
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
                readonly from: readonly ["https://dev.bitly.com/docs/getting-started/authentication/"];
                readonly quote: "Authorization: Bearer {token}";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://dev.bitly.com/api-reference/"];
            };
            readonly openapi: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://dev.bitly.com/v4/v4.json"];
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://dev.bitly.com/docs/tutorials/create-a-webhook/", "https://dev.bitly.com/api-reference/"];
                readonly quote: "Bitly currently supports API Key, HTTP Basic Auth, and OAuth 2.0 client credentials grant for posting webhook events.";
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://dev.bitly.com/bitly-mcp/using-the-bitly-mcp-server/configuration-details/"];
                readonly quote: "Bearer YOUR_BITLY_AUTH_TOKEN";
            };
            readonly mcp_oauth: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://dev.bitly.com/bitly-mcp/overview/mcp-changelog/", "https://dev.bitly.com/bitly-mcp/using-the-bitly-mcp-server/configuration-details/", "https://api-ssl.bitly.com/.well-known/oauth-protected-resource", "https://api-ssl.bitly.com/.well-known/oauth-authorization-server"];
                readonly quote: "https://api-ssl.bitly.com/oauth/access_token";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.openapi_operation_selection";
            readonly detail: "The full Bitly OpenAPI document exceeds the compiled tool limit when imported without an operation selection. Selecting getUser and getGroup imports successfully.";
        }, {
            readonly surface: "events";
            readonly needs: "events.authenticated_delivery_fixture";
            readonly detail: "Bitly registers webhooks through POST /v4/webhooks and can send a verification ping. The vendor describes callback credentials and provides a payload example. An authenticated delivery fixture compatible with the verifier remains unqualified.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.oauth_discovery";
            readonly detail: "Bitly documents dynamic registration. The MCP challenge uses as_uri, and the discovery metadata and setup guide publish different token endpoint paths. This definition uses the documented bearer token mode.";
        }];
    };
};
export default _default;
