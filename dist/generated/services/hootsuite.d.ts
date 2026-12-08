declare const _default: {
    readonly format: 1;
    readonly id: "hootsuite";
    readonly name: "Hootsuite";
    readonly reference: {
        readonly domain: "hootsuite.com";
        readonly categories: readonly ["marketing", "social"];
        readonly credentials: {
            readonly access_token: {
                readonly type: "secret";
                readonly label: "Hootsuite access token";
                readonly permissions: "Use the token issued for a member of the intended Hootsuite account. Access follows that member's permissions.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "OAuth access token";
                    readonly secret: true;
                    readonly help: "Use a current access token from a Hootsuite app authorized by the intended member.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://platform.hootsuite.com/v1";
                readonly accepts: readonly [{
                    readonly credential: "access_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /me";
                    readonly response_fields: readonly ["data.fullName"];
                };
                readonly actions: readonly [{
                    readonly name: "get_current_member";
                    readonly request: "GET /me";
                    readonly summary: "Read the current Hootsuite member's name, email, and account status.";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developer.hootsuite.com/api-reference/", "https://developer.hootsuite.com/api-reference/rest-api/retrieve-me/"];
                readonly quote: "Retrieves authenticated member.";
            };
            readonly credentials: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developer.hootsuite.com/docs/api-authentication/", "https://developer.hootsuite.com/analytics/guides/pull-data-into-bi/"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.hootsuite_owner_member";
            readonly detail: "Verify a positive member response with an owner-approved app and confirm token renewal. Guided setup accepts an access token.";
        }];
    };
};
export default _default;
