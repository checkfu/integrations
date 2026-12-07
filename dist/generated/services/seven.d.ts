declare const _default: {
    readonly format: 1;
    readonly id: "seven";
    readonly name: "seven";
    readonly reference: {
        readonly domain: "seven.io";
        readonly categories: readonly ["communications"];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "seven balance API key";
                readonly permissions: "Create a live API key with only the balance permission to read the account balance.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "Create the key in Developer → API Access and select the balance permission.";
                }];
            };
            readonly mcp_sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to seven MCP";
                readonly permissions: "The hosted MCP can use the seven account scopes approved during sign-in.";
                readonly discover: "https://mcp.seven.io/mcp";
                readonly registration: "dynamic";
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "openapi";
                readonly description: "https://raw.githubusercontent.com/seven-io/api-schemes/master/json/openapi.json";
                readonly base_url: "https://gateway.seven.io/api";
                readonly headers: {
                    readonly Accept: "application/json";
                };
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "X-Api-Key";
                        readonly value: "{token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /balance";
                    readonly response_fields: readonly ["amount", "currency"];
                };
                readonly actions: readonly [{
                    readonly name: "get_balance";
                    readonly request: "GET /balance";
                    readonly summary: "Read the amount and currency of the current account balance.";
                    readonly response_media_type: "application/json";
                }];
            };
            readonly mcp: {
                readonly url: "https://mcp.seven.io/mcp";
                readonly registration: "dynamic";
                readonly accepts: readonly [{
                    readonly credential: "mcp_sign_in";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.seven.io/en/rest-api/authentication"];
                readonly quote: "Send your API request with your API key in the X-Api-Key header";
            };
            readonly permissions: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://help.seven.io/en/developer/where-do-i-find-my-api-key"];
                readonly quote: "Permissions: scopes you can toggle individually (sms, contacts, balance, etc.)";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.seven.io/en/rest-api/endpoints/account"];
                readonly quote: "Accept: application/json";
            };
            readonly openapi: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://raw.githubusercontent.com/seven-io/api-schemes/master/json/openapi.json"];
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.seven.io/en/mcp", "https://mcp.seven.io/.well-known/oauth-protected-resource/mcp", "https://mcp.seven.io/.well-known/oauth-authorization-server"];
                readonly quote: "https://mcp.seven.io/token";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.seven.io/en/rest-api/webhooks", "https://docs.seven.io/en/rest-api/endpoints/webhooks"];
                readonly quote: "All webhooks to your server are signed with the signing key of your account.";
            };
            readonly signing_algorithm: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.seven.io/en/rest-api/signing"];
                readonly quote: "SHA256 HMAC algorithm";
            };
            readonly signing_input: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.seven.io/en/rest-api/signing"];
                readonly quote: "the full URL of your endpoint and the MD5 hash of the unmodified request body";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "events";
            readonly needs: "events.canonical_signature";
            readonly detail: "POST /api/hooks registers events such as sms_mo and dlr. DELETE /api/hooks removes a registration. Delivery verification needs the timestamp, nonce, method, full URL, and MD5 of the raw body for X-Signature. The receiver must enforce a 30-second timestamp window and reject reused nonces. The catalog verifier cannot reproduce this scheme.";
        }];
    };
};
export default _default;
