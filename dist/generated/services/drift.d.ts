declare const _default: {
    readonly format: 1;
    readonly id: "drift";
    readonly name: "Drift";
    readonly reference: {
        readonly domain: "drift.com";
        readonly categories: readonly ["sales", "customer-support"];
        readonly credentials: {
            readonly access_token: {
                readonly type: "secret";
                readonly label: "Installed Drift app access token";
                readonly permissions: "The metadata request reports the organization and grants on this token. Install the app with only the scopes it needs.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Drift access token";
                    readonly secret: true;
                    readonly help: "Use the access token from your installed Drift app. Tokens issued by a regular OAuth exchange may expire.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://driftapi.com";
                readonly url: "https://devdocs.drift.com/docs/get-token-information";
                readonly accepts: readonly [{
                    readonly credential: "access_token";
                }];
                readonly check: {
                    readonly body_credential: {
                        readonly credential: "access_token";
                        readonly field: "access_token";
                    };
                    readonly examples: readonly [{
                        readonly credential: "access_token";
                        readonly credential_values: {
                            readonly token: "fixture-token";
                        };
                        readonly request: {
                            readonly method: "POST";
                            readonly url: "https://driftapi.com/app/token_info";
                            readonly headers: {
                                readonly "Content-Type": "application/json";
                            };
                            readonly body: {
                                readonly access_token: "fixture-token";
                            };
                        };
                        readonly auth_headers: {};
                        readonly response: {
                            readonly body: {
                                readonly authenticated_userid: "orgId:123";
                                readonly access_token: "fixture-token";
                                readonly token_type: "bearer";
                            };
                            readonly account: "orgId:123";
                        };
                    }];
                    readonly request: "POST /app/token_info";
                    readonly expect: {
                        readonly token_type: "bearer";
                    };
                    readonly account: "{authenticated_userid}";
                };
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://devdocs.drift.com/docs/authentication-and-scopes", "https://devdocs.drift.com/docs/get-token-information"];
                readonly quote: "An expires_in time of 0";
            };
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://devdocs.drift.com/docs/get-token-information"];
                readonly quote: "POST https://driftapi.com/app/token_info";
            };
            readonly events: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://devdocs.drift.com/docs/webhook-events-1"];
                readonly quote: "X-Verification-Token";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.drift_installed_app_receipt";
            readonly detail: "The JSON metadata request without a token returned 401 and the documented positive shape includes the organization identifier and echoes the access token. The check returns the organization identifier alone. Leave token metadata out of named tool results. A positive receipt from an installed app remains pending.";
        }, {
            readonly surface: "events";
            readonly needs: "events.drift_app_token_and_claimed_org";
            readonly detail: "The app's static verification token is copied into the body and X-Verification-Token. This is a shared token rather than a payload signature. Before enabling delivery, verify the per-app scope, rotation, and how the host handles the claimed organization and replays.";
        }];
    };
};
export default _default;
