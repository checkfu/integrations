declare const _default: {
    readonly format: 1;
    readonly id: "meta-ads";
    readonly name: "Meta Ads";
    readonly reference: {
        readonly domain: "facebook.com";
        readonly categories: readonly ["marketing", "analytics"];
        readonly settings: readonly [{
            readonly id: "ad_account_id";
            readonly label: "Meta ad account ID";
            readonly placeholder: "123456789";
            readonly pattern: "^[1-9][0-9]{0,28}$";
            readonly help: "Enter the digits of the selected account's ID from Ads Manager. The request adds the act_ prefix.";
        }];
        readonly credentials: {
            readonly ads_token: {
                readonly type: "secret";
                readonly label: "Meta Marketing API access token";
                readonly permissions: "Request ads_read for this metadata read and grant the user or system user access to the selected ad account. Prefer an Analyze assignment for the selected account. Meta also documents Conversions API access under ads_read.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Meta access token";
                    readonly secret: true;
                    readonly help: "For a user token, select your Marketing API app and User Token in Graph API Explorer, then request ads_read. A business admin can issue a system user token for an app and assign that system user to the intended ad account.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://developers.facebook.com/docs/graph-api/reference/ad-account/";
                readonly base_url: "https://graph.facebook.com/v27.0";
                readonly accepts: readonly [{
                    readonly credential: "ads_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /act_{ad_account_id}?fields=id,account_id";
                    readonly account: "{account_id}";
                    readonly response_fields: readonly ["id", "account_id"];
                    readonly examples: readonly [{
                        readonly credential: "ads_token";
                        readonly credential_values: {
                            readonly token: "fixture";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://graph.facebook.com/v27.0/act_123456789?fields=id%2Caccount_id";
                        };
                        readonly auth_headers: {
                            readonly Authorization: "Bearer fixture";
                        };
                        readonly response: {
                            readonly body: {
                                readonly id: "act_123456789";
                                readonly account_id: "123456789";
                            };
                            readonly account: "123456789";
                        };
                        readonly settings: {
                            readonly ad_account_id: "123456789";
                        };
                        readonly refused_responses: readonly [{
                            readonly id: "act_123456789";
                            readonly error: {
                                readonly code: 100;
                            };
                        }];
                    }];
                };
                readonly actions: readonly [{
                    readonly name: "get_ad_account_identity";
                    readonly request: "GET /act_{ad_account_id}?fields=id,account_id";
                    readonly summary: "Read the selected ad account's Graph object ID and its decimal ad account ID.";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developers.facebook.com/docs/graph-api/reference/ad-account/", "https://developers.facebook.com/docs/marketing-api/reference/v27.0/", "https://developers.facebook.com/docs/graph-api/guides/field-expansion"];
                readonly quote: "The ID of the Ad Account.";
            };
            readonly credentials: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developers.facebook.com/documentation/ads-commerce/marketing-api/get-started/authentication", "https://developers.facebook.com/documentation/development/permissions", "https://developers.facebook.com/docs/business-management-apis/business-asset-management/overview", "https://developers.facebook.com/docs/business-management-apis/system-users/install-apps-and-generate-tokens"];
                readonly quote: "Every Marketing API call requires an access token as a parameter.";
            };
            readonly bearer: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://www.postman.com/meta/facebook-marketing-api/documentation/0zr4mes/facebook-marketing-api-mapi?entity=request-31691153-9c033ce2-c955-4e1c-8503-4903d9468089"];
            };
            readonly app_review: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developers.facebook.com/documentation/ads-commerce/marketing-api/get-started/authorization", "https://developers.facebook.com/docs/resp-plat-initiatives/app-review/introduction/"];
                readonly quote: "Permissions that have been approved through App Review can be requested from any app user";
            };
            readonly proof: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developers.facebook.com/docs/graph-api/guides/secure-requests"];
                readonly quote: "You add the result as an appsecret_proof parameter to each call you make";
            };
            readonly events: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developers.facebook.com/docs/graph-api/webhooks/reference/ad-account/", "https://developers.facebook.com/docs/graph-api/webhooks/getting-started/", "https://developers.facebook.com/docs/business-management-apis/2tier-bm-solution/support/"];
                readonly quote: "include the signature in the request's X-Hub-Signature-256 header, preceded with sha256=.";
            };
            readonly mcp: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developers.facebook.com/documentation/ads-commerce/ads-ai-connectors/ads-mcp-server/ads-mcp-server-get-started", "https://developers.facebook.com/documentation/ads-commerce/ads-ai-connectors/ads-mcp-server/ads-mcp-server-overview", "https://secure.facebook.com/business/tools/ads-mcp-server"];
                readonly quote: "https://mcp.facebook.com/ads";
            };
            readonly mcp_discovery: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://mcp.facebook.com/.well-known/oauth-protected-resource/ads", "https://www.facebook.com/.well-known/oauth-authorization-server/ads"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.meta_ads_owner_identity";
            readonly detail: "Confirm the exact bearer-only v27.0 read with ads_read and the Analyze assignment on an eligible owner test account. Both response IDs should identify the selected account. The token's permission set is not established by this receipt. The anonymous synthetic act_0 probe returned HTTP 400 and reported v27.0. Confirm anonymous denial for the same owner fixture. Meta's rendered GetAdAccount request uses Bearer Token authentication.";
        }, {
            readonly surface: "api";
            readonly needs: "api.meta_ads_appsecret_proof";
            readonly detail: "Apps that enable Require App Secret must also supply appsecret_proof, an HMAC-SHA256 of the token keyed by the app secret. The catalog describes the bearer-only flow. The host must support that separate proof before connecting an app that requires it.";
        }, {
            readonly surface: "api";
            readonly needs: "api.meta_ads_openapi";
            readonly detail: "Meta publishes an interactive Graph API reference and an official Postman collection. A vendor OpenAPI document for the exact Ad Account read could not be verified.";
        }, {
            readonly surface: "sign-in";
            readonly needs: "oauth.meta_ads_app_review";
            readonly detail: "Ordinary Graph permissions distinguish Standard and Advanced access. An external app user without an app role needs the relevant permission approved through App Review. Marketing API Access Tier is separate and now calls its tiers Limited and Full. Confirm an approved external-user flow and its asset assignments before offering integrated sign-in.";
        }, {
            readonly surface: "events";
            readonly needs: "events.meta_ads_owner_ad_account";
            readonly detail: "Graph Webhooks documents ad_account fields including ads_async_creation_request, creative_fatigue, ad_recommendations, and in_process_ad_objects. General delivery uses a callback challenge and X-Hub-Signature-256 over the payload with the app secret. Meta documents automatic retry for up to 36 hours and no historical event query. The published generic example lacks signature bytes, and the two-tier Business Manager instructions cover a specific setup. Confirm ordinary app subscription and asset binding, signed deliveries, and stable retry identity before enabling an ad-account trigger.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.meta_ads_client_registration";
            readonly detail: "Anonymous initialize returned HTTP 401 and pointed to the protected-resource document. It and the issuer document agree on https://www.facebook.com/ads. It advertises authorization code with S256, https://www.facebook.com/v27.0/dialog/oauth, the token endpoint https://graph.facebook.com/v27.0/oauth/access_token with client authentication none, and https://mcp.facebook.com/.well-known/register/ads. Meta's general-client guide uses a Meta App ID, the Ads MCP use case and the exact Facebook Login for Business callback. Public discovery does not establish an accepted generic registration or callback.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.meta_ads_owner_tool_access";
            readonly detail: "Verify account eligibility, OAuth consent and a read tool independently. Meta also documents user or Employee-role system user bearer tokens with ads_mcp_management plus ads_read or ads_management. Use ads_read for the least permissive documented Ads MCP token and confirm the tools available under that combination.";
        }];
    };
};
export default _default;
