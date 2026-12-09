declare const _default: {
    readonly format: 1;
    readonly id: "adobe-acrobat-sign";
    readonly name: "Adobe Acrobat Sign";
    readonly reference: {
        readonly domain: "adobesign.com";
        readonly categories: readonly ["e-signature"];
        readonly credentials: {
            readonly access_token: {
                readonly type: "secret";
                readonly label: "Adobe Acrobat Sign OAuth access token";
                readonly permissions: "Use a current user OAuth access token from an approved Acrobat Sign application. The v6 discovery read accepts any valid Sign scope. For an internal app, request only the scope it needs, such as user_read:self. The action reads the API and web access points for the token's account. These addresses can be shared by accounts on the same shard.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "OAuth access token";
                    readonly secret: true;
                    readonly help: "Supply a current access token from the authorized Acrobat Sign application. That application handles renewal.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://secure.adobesign.com/public/docs/restapi/v6";
                readonly base_url: "https://api.adobesign.com/api/rest/v6";
                readonly headers: {
                    readonly Accept: "application/json";
                };
                readonly accepts: readonly [{
                    readonly credential: "access_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /baseUris";
                    readonly response_fields: readonly ["apiAccessPoint", "webAccessPoint"];
                    readonly examples: readonly [{
                        readonly credential: "access_token";
                        readonly credential_values: {
                            readonly token: "fixture-token";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://api.adobesign.com/api/rest/v6/baseUris";
                            readonly headers: {
                                readonly Accept: "application/json";
                            };
                        };
                        readonly auth_headers: {
                            readonly Authorization: "Bearer fixture-token";
                        };
                        readonly action: "read_access_points";
                        readonly response: {
                            readonly body: {
                                readonly apiAccessPoint: "https://api.na1.adobesign.com/";
                                readonly webAccessPoint: "https://secure.na1.adobesign.com/";
                            };
                            readonly account: null;
                        };
                        readonly refused_responses: readonly [{
                            readonly code: "NO_AUTHORIZATION_HEADER";
                            readonly message: "Authorization header not provided";
                        }];
                    }];
                };
                readonly actions: readonly [{
                    readonly name: "read_access_points";
                    readonly request: "GET /baseUris";
                    readonly summary: "Read the production API and web access point URLs for the OAuth token's Acrobat Sign shard.";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://secure.adobesign.com/restapijson/v6/restapi.json", "https://developer.adobe.com/acrobat-sign/docs/overview/embedpartner/embedapi2", "https://experienceleague.adobe.com/en/docs/acrobat-services-learn/tutorials/acrobatsign/signapi"];
                readonly quote: "Gets the base uri to access other APIs.";
            };
            readonly eligibility: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://helpx.adobe.com/sign/web/developers/rest-apis/api.html"];
                readonly quote: "API access is reserved exclusively for enterprise and developer tier accounts.";
            };
            readonly oauth: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developer.adobe.com/acrobat-sign/docs/overview/developer_guide/gstarted", "https://developer.adobe.com/acrobat-sign/docs/overview/developer_guide/oauth", "https://helpx.adobe.com/sign/web/integrations/integration-keys/integration-key.html"];
                readonly quote: "PARTNER applications";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developer.adobe.com/acrobat-sign/docs/overview/acrobat_sign_events/", "https://developer.adobe.com/acrobat-sign/docs/overview/acrobat_sign_events/webhooks-oauth-2-0"];
                readonly quote: "X-ADOBESIGN-CLIENTID";
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://helpx.adobe.com/sign/web/what-s-new/sign-release-schedule.html", "https://helpx.adobe.com/sign/web/integrations/ai-assistant-integrations/adobe-acrobat-sign-mcp-server/new.html", "https://helpx.adobe.com/sign/web/integrations/ai-assistant-integrations/getting-started-with-the-adobe-acrobat-sign-mcp-server/new.html"];
                readonly quote: "This article contains prerelease information.";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.adobe_acrobat_sign_owner_access_point_receipt";
            readonly detail: "The case-sensitive GET /api/rest/v6/baseUris at the global production host returns apiAccessPoint and webAccessPoint. The OpenAPI reserves homeShard and securedUserId for a lookup with an immutableId. The fixed request sends no query and follows neither returned URL. An anonymous request returned 401 NO_AUTHORIZATION_HEADER. An owner token and positive receipt remain unverified. The complete v6 OpenAPI describes agreement and administrative reads and writes. Its import remains unqualified.";
        }, {
            readonly surface: "sign-in";
            readonly needs: "oauth.adobe_acrobat_sign_shard_aware_token_flow";
            readonly detail: "Register a CUSTOMER app for internal account use. PARTNER apps require Adobe certification for full access to customer accounts. Acrobat Sign requires a registered HTTPS redirect and user consent. Group and account scopes require the respective administrator. The OAuth callback gives the API access point. Adobe documents form POST redemption at /oauth/v2/token and renewal at /oauth/v2/refresh on the returned shard. Enterprise integration keys are a separate enabled feature and inherit the creator's permissions. The action accepts an already-minted user token. No guided credential check, token refresh, or tool import is offered.";
        }, {
            readonly surface: "events";
            readonly needs: "events.adobe_acrobat_sign_authenticated_delivery";
            readonly detail: "Adobe documents POST /webhooks and DELETE /webhooks/{webhookId}. The HTTPS GET verification request and subsequent POST acknowledgments must echo the application's client ID in the response header or JSON. The client ID is an application identifier and supplies no payload signature. Adobe separately supports callback mTLS and account-enabled OAuth 2.0 for delivery. Registration, authenticated delivery, and proof that the host can validate the chosen transport and acknowledge exact events remain unverified.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.adobe_acrobat_sign_supported_client_and_scope";
            readonly detail: "Adobe's prerelease documentation describes an OAuth-authorized Microsoft Copilot application for eligible Acrobat Sign Solutions users in Commercial. Supported actions include draft creation, status, reminders, and library templates under the signed-in account's permissions. A general-client URL, discovery metadata, owner consent, and a bounded authenticated tool list remain unqualified.";
        }];
    };
};
export default _default;
