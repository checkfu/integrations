declare const _default: {
    readonly format: 1;
    readonly id: "surveymonkey";
    readonly name: "SurveyMonkey";
    readonly reference: {
        readonly domain: "surveymonkey.com";
        readonly categories: readonly ["forms", "analytics"];
        readonly settings: readonly [{
            readonly id: "api_host";
            readonly label: "SurveyMonkey API hostname";
            readonly default: "api.surveymonkey.com";
            readonly help: "Use your account's API hostname. The default is for US accounts.";
            readonly host: {
                readonly suffixes: readonly ["api.surveymonkey.com", "api.eu.surveymonkey.com", "api.surveymonkey.ca"];
            };
            readonly pattern: "^api\\.(?:surveymonkey\\.(?:com|ca)|eu\\.surveymonkey\\.com)$";
        }];
        readonly credentials: {
            readonly access_token: {
                readonly type: "secret";
                readonly label: "SurveyMonkey access token";
                readonly permissions: "Public app tokens need users_read for the credential check and surveys_read for the list action.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Access token";
                    readonly secret: true;
                    readonly help: "For a private app, copy the token from the app's Settings in My Apps.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://{api_host}";
                readonly accepts: readonly [{
                    readonly credential: "access_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly headers: {
                    readonly Accept: "application/json";
                };
                readonly check: {
                    readonly request: "GET /v3/users/me";
                    readonly account: "{id}";
                };
                readonly actions: readonly [{
                    readonly name: "list_surveys";
                    readonly request: "GET /v3/surveys?page=1&per_page=5";
                    readonly summary: "List the first five surveys available to the signed-in account.";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://api.surveymonkey.com/v3/docs#authentication", "https://api.surveymonkey.com/v3/docs#access-url"];
                readonly quote: "Authorization: Bearer {access-token}";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://api.surveymonkey.com/v3/docs#api-endpoints-get-users-me", "https://api.surveymonkey.com/v3/docs#api-endpoints-get-surveys"];
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://www.surveymonkey.com/apps/BKcduxPnkCN4NFCRokUYCw_3D_3D/details/", "https://mcp.surveymonkey.com/.well-known/oauth-protected-resource"];
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://api.surveymonkey.com/v3/docs#api-endpoints--webhook-callbacks"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "mcp";
            readonly needs: "mcp.resource_metadata_scope";
            readonly detail: "Protected-resource metadata names the origin, while the documented endpoint ends in /mcp. The vendor also requires an approved client callback.";
        }, {
            readonly surface: "events";
            readonly needs: "events.vendor_signed_fixture";
            readonly detail: "Qualification needs a vendor signature and fixture key and a HEAD response for callback validation.";
        }];
    };
};
export default _default;
