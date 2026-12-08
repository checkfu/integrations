declare const _default: {
    readonly format: 1;
    readonly id: "hotjar";
    readonly name: "Hotjar";
    readonly reference: {
        readonly domain: "hotjar.com";
        readonly categories: readonly ["analytics", "forms"];
        readonly settings: readonly [{
            readonly id: "site_id";
            readonly label: "Hotjar site ID";
            readonly placeholder: "12345";
            readonly pattern: "^[1-9][0-9]{0,19}$";
            readonly help: "Copy the numeric ID from the Surveys page of the intended Hotjar site.";
        }];
        readonly credentials: {
            readonly client: {
                readonly type: "client_credentials";
                readonly label: "Hotjar Responses API client";
                readonly token_url: "https://api.hotjar.io/v1/oauth/token";
                readonly client_auth: "client_secret_post";
                readonly permissions: "Uses the Responses API permissions of the selected organization. The check reads one page of survey metadata for a configured site.";
                readonly client: {
                    readonly setup: readonly ["In the intended Hotjar organization, open the Responses API settings and provision an API key if the organization has access.", "Copy the client ID and secret supplied for that key."];
                };
            };
            readonly access_token: {
                readonly type: "secret";
                readonly label: "Short-lived Hotjar Responses API token";
                readonly permissions: "Reads surveys the Responses API key and organization can access.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "OAuth access token";
                    readonly secret: true;
                    readonly help: "Exchange the Responses API client ID and secret for a token using the documented client credentials flow.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://api.hotjar.io/v1";
                readonly accepts: readonly [{
                    readonly credential: "client";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {access_token}";
                    };
                }, {
                    readonly credential: "access_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /sites/{site_id}/surveys?limit=1&with_questions=false";
                    readonly response_fields: readonly ["results"];
                };
                readonly actions: readonly [{
                    readonly name: "list_site_surveys";
                    readonly request: "GET /sites/{site_id}/surveys?limit=20&with_questions=false";
                    readonly summary: "Read one page of survey metadata, including names, status, type, dates, API links, and the next cursor. Questions are omitted and survey responses are outside the operation.";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://support.contentsquare.com/hc/en-us/articles/37271834923665-Responses-API-reference-for-surveys"];
                readonly quote: "GET /v1/sites/:site_id/surveys";
            };
            readonly credentials: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://support.contentsquare.com/hc/en-us/articles/37271834923665-Responses-API-reference-for-surveys"];
                readonly quote: "grant_type=client_credentials";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.hotjar_owner_responses_application";
            readonly detail: "Guided checks accept a manually exchanged access token. Verify hosted client-credentials exchange and a one-item read on a site in an eligible organization. Survey response contents are outside the offered reads.";
        }];
    };
};
export default _default;
