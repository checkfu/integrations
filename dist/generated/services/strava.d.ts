declare const _default: {
    readonly format: 1;
    readonly id: "strava";
    readonly name: "Strava";
    readonly reference: {
        readonly domain: "strava.com";
        readonly categories: readonly ["analytics"];
        readonly credentials: {
            readonly athlete_token: {
                readonly type: "secret";
                readonly label: "Strava athlete OAuth access token";
                readonly permissions: "Acts on behalf of one athlete. Use a token with read permission for the athlete profile check.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "OAuth access token";
                    readonly secret: true;
                    readonly help: "Obtain a current access token from the athlete's authorization for your registered app.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://developers.strava.com/docs/reference/#api-Athletes-getLoggedInAthlete";
                readonly base_url: "https://www.strava.com/api/v3";
                readonly headers: {
                    readonly Accept: "application/json";
                };
                readonly accepts: readonly [{
                    readonly credential: "athlete_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly examples: readonly [{
                        readonly credential: "athlete_token";
                        readonly credential_values: {
                            readonly token: "fixture";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://www.strava.com/api/v3/athlete";
                        };
                        readonly auth_headers: {
                            readonly Authorization: "Bearer fixture";
                        };
                        readonly response: {
                            readonly body: {
                                readonly id: 1234;
                                readonly resource_state: 2;
                            };
                            readonly account: "1234";
                        };
                        readonly action: "get_authenticated_athlete";
                    }];
                    readonly request: "GET /athlete";
                    readonly account: "{id}";
                };
                readonly actions: readonly [{
                    readonly name: "get_authenticated_athlete";
                    readonly request: "GET /athlete";
                    readonly summary: "Read the authenticated athlete profile within the granted scopes.";
                    readonly response_media_type: "application/json";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developers.strava.com/docs/authentication/", "https://developers.strava.com/docs/reference/#api-Athletes-getLoggedInAthlete", "https://developers.strava.com/swagger/swagger.json"];
            };
            readonly events: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developers.strava.com/docs/webhooks/"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.strava_athlete_authorization";
            readonly detail: "Confirm the scoped profile read, token refresh and revocation with an owner-approved Strava application and test athlete.";
        }, {
            readonly surface: "events";
            readonly needs: "events.strava_authenticated_event_resolution";
            readonly detail: "The verification token is documented for callback setup. Establish authenticated event resolution and replay behavior before routing ordinary notification POSTs.";
        }];
    };
};
export default _default;
