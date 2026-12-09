declare const _default: {
    readonly format: 1;
    readonly id: "sonarqube-cloud";
    readonly name: "SonarQube Cloud";
    readonly reference: {
        readonly domain: "sonarcloud.io";
        readonly categories: readonly ["ci-cd"];
        readonly settings: readonly [{
            readonly id: "region";
            readonly label: "SonarQube Cloud region";
            readonly default: "eu";
            readonly choices: readonly [{
                readonly value: "eu";
                readonly label: "EU";
                readonly hosts: {
                    readonly api: "sonarcloud.io";
                };
                readonly surfaces: readonly ["api"];
            }, {
                readonly value: "us";
                readonly label: "US";
                readonly hosts: {
                    readonly api: "sonarqube.us";
                };
                readonly surfaces: readonly ["api"];
            }, {
                readonly value: "au";
                readonly label: "Australia";
                readonly hosts: {
                    readonly api: "sonarqube.au";
                };
                readonly surfaces: readonly ["api"];
            }];
        }];
        readonly credentials: {
            readonly personal_token: {
                readonly type: "secret";
                readonly label: "SonarQube Cloud personal access token";
                readonly permissions: "Use a personal access token from the intended region. The check reads token metadata for its own user.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Personal access token";
                    readonly secret: true;
                    readonly help: "In your SonarQube Cloud region, sign in with GitHub and open My account, Access Tokens, then Personal Tokens.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://{region.api}";
                readonly url: "https://docs.sonarsource.com/sonarqube-cloud/appendices/web-api";
                readonly accepts: readonly [{
                    readonly credential: "personal_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /api/user_tokens/search";
                    readonly response_fields: readonly ["login", "userTokens"];
                };
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://docs.sonarsource.com/sonarqube-cloud/managing-your-account/managing-tokens", "https://docs.sonarsource.com/sonarqube-cloud/appendices/web-api.md"];
                readonly quote: "bearer authentication scheme";
            };
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://sonarcloud.io/api/webservices/list", "https://sonarcloud.io/api/webservices/response_example?controller=api%2Fuser_tokens&action=search"];
                readonly quote: "List the access tokens of the authenticated user.";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.sonarqube_cloud_personal_token_owner_receipt";
            readonly detail: "Token search returned 401 anonymously in all three vendor regions. The documented example contains the login and token names, types and creation dates, with no token values. The check returns only whether the credential works. A positive receipt with a real personal access token is pending. The separate validate method returns valid true anonymously.";
        }];
    };
};
export default _default;
