declare const _default: {
    readonly format: 1;
    readonly id: "snyk";
    readonly name: "Snyk";
    readonly reference: {
        readonly domain: "snyk.io";
        readonly categories: readonly ["ci-cd", "monitoring"];
        readonly settings: readonly [{
            readonly id: "region";
            readonly label: "Snyk data region";
            readonly default: "us-01";
            readonly choices: readonly [{
                readonly value: "us-01";
                readonly label: "SNYK-US-01";
                readonly hosts: {
                    readonly api: "api.snyk.io";
                };
                readonly surfaces: readonly ["api"];
            }, {
                readonly value: "us-02";
                readonly label: "SNYK-US-02";
                readonly hosts: {
                    readonly api: "api.us.snyk.io";
                };
                readonly surfaces: readonly ["api"];
            }, {
                readonly value: "eu-01";
                readonly label: "SNYK-EU-01";
                readonly hosts: {
                    readonly api: "api.eu.snyk.io";
                };
                readonly surfaces: readonly ["api"];
            }, {
                readonly value: "au-01";
                readonly label: "SNYK-AU-01";
                readonly hosts: {
                    readonly api: "api.au.snyk.io";
                };
                readonly surfaces: readonly ["api"];
            }];
        }];
        readonly credentials: {
            readonly api_token: {
                readonly type: "secret";
                readonly label: "Snyk personal API token";
                readonly permissions: "Acts as the Snyk user that issued the token, within their existing permissions.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API token";
                    readonly secret: true;
                    readonly help: "Copy the API token from your Snyk Account settings. Select the region hosting that account.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://docs.snyk.io/developer-tools/snyk-api/reference/users";
                readonly base_url: "https://{region.api}/rest";
                readonly headers: {
                    readonly Accept: "application/vnd.api+json";
                };
                readonly accepts: readonly [{
                    readonly credential: "api_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "token {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /self?version=2024-06-10";
                    readonly account: "{data.id}";
                    readonly expect: {
                        readonly "data.type": "user";
                    };
                };
                readonly actions: readonly [{
                    readonly name: "get_current_user";
                    readonly request: "GET /self?version=2024-06-10";
                    readonly summary: "Read the currently authenticated user in the selected region.";
                    readonly response_media_type: "application/vnd.api+json";
                }];
            };
        };
        readonly sources: {
            readonly key: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://github.com/snyk/user-docs/blob/main/developer-tools/snyk-api/authentication-for-api/README.md", "https://docs.snyk.io/snyk-data-and-governance/regional-hosting-and-data-residency"];
            };
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://docs.snyk.io/developer-tools/snyk-api/reference/users.md"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.snyk_regional_owner_receipt";
            readonly detail: "Verify a successful identity receipt with a permitted token in its configured region. Private or government instance addresses need their own documented API base.";
        }];
    };
};
export default _default;
