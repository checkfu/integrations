declare const _default: {
    readonly format: 1;
    readonly id: "youtrack";
    readonly name: "YouTrack";
    readonly reference: {
        readonly domain: "jetbrains.com";
        readonly categories: readonly ["issue-tracking"];
        readonly settings: readonly [{
            readonly id: "site_host";
            readonly label: "YouTrack Cloud host";
            readonly placeholder: "example.youtrack.cloud";
            readonly host: {
                readonly suffixes: readonly ["youtrack.cloud"];
            };
            readonly help: "Enter your YouTrack Cloud instance hostname.";
        }];
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://{site_host}";
                readonly accepts: readonly [{
                    readonly credential: "access_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /api/users/me?fields=id%2Clogin";
                    readonly account: "{id}";
                    readonly response_fields: readonly ["id"];
                    readonly examples: readonly [{
                        readonly credential: "access_token";
                        readonly settings: {
                            readonly site_host: "example.youtrack.cloud";
                        };
                        readonly credential_values: {
                            readonly token: "fixture-access-token";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://example.youtrack.cloud/api/users/me?fields=id%2Clogin";
                        };
                        readonly auth_headers: {
                            readonly Authorization: "Bearer fixture-access-token";
                        };
                        readonly response: {
                            readonly body: {
                                readonly id: "1-7";
                                readonly login: "fixture";
                            };
                            readonly account: "1-7";
                        };
                        readonly action: "read_current_user";
                    }];
                };
                readonly actions: readonly [{
                    readonly name: "read_current_user";
                    readonly request: "GET /api/users/me?fields=id%2Clogin";
                    readonly summary: "Read the current YouTrack user's ID and login.";
                }];
            };
        };
        readonly credentials: {
            readonly access_token: {
                readonly type: "secret";
                readonly label: "Access token";
                readonly permissions: "Use a permanent token for the configured YouTrack Cloud instance. Its effective permissions are those of the user.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Access token";
                    readonly secret: true;
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://www.jetbrains.com/help/youtrack/devportal/operations-api-users-me.html", "https://www.jetbrains.com/help/youtrack/devportal/api-log-in-to-youtrack.html"];
                readonly quote: "Permanent Token Authorization";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.self_hosted_base_path";
            readonly detail: "This definition covers YouTrack Cloud. Self-hosted origins and installations under a configurable base path need separate verification.";
        }, {
            readonly surface: "api";
            readonly needs: "api.owner_read_receipt";
            readonly detail: "The published request and response shape pass the shared conformance suite. An owner-issued credential and a live read receipt are pending.";
        }];
    };
};
export default _default;
