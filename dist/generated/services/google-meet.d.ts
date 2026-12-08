declare const _default: {
    readonly format: 1;
    readonly id: "google-meet";
    readonly name: "Google Meet";
    readonly reference: {
        readonly domain: "google.com";
        readonly categories: readonly ["communications"];
        readonly settings: readonly [{
            readonly id: "space_id";
            readonly label: "Meeting space ID";
            readonly pattern: "^[A-Za-z0-9]{1,128}$";
            readonly placeholder: "jQCFfuBOdN5z";
            readonly help: "Enter the case-sensitive resource ID without the spaces prefix.";
        }];
        readonly credentials: {
            readonly api_token: {
                readonly type: "secret";
                readonly label: "Google Meet OAuth access token";
                readonly permissions: "Use a user OAuth access token with the meetings.space.readonly scope and access to the configured meeting space.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "OAuth access token";
                    readonly secret: true;
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://meet.googleapis.com";
                readonly accepts: readonly [{
                    readonly credential: "api_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /v2/spaces/{space_id}";
                    readonly response_fields: readonly ["name"];
                };
                readonly actions: readonly [{
                    readonly name: "get_meeting_space";
                    readonly request: "GET /v2/spaces/{space_id}";
                    readonly summary: "Read the configured meeting space, including its join URL, phone and SIP access when available, settings and any active conference reference.";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.google.com/workspace/meet/api/reference/rest/v2/spaces/get", "https://developers.google.com/workspace/meet/api/reference/rest/v2/spaces", "https://developers.google.com/workspace/meet/api/guides/authenticate-authorize"];
                readonly quote: "https://www.googleapis.com/auth/meetings.space.readonly";
            };
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.google.com/identity/protocols/oauth2/web-server#callinganapi"];
                readonly quote: "Authorization: Bearer access_token";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.google.com/workspace/events/guides/events-meet"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.google_meet_owner_read";
            readonly detail: "Verify the meeting space read with an authorized Workspace user.";
        }, {
            readonly surface: "events";
            readonly needs: "events.google_meet_subscription";
            readonly detail: "Google Workspace Events subscriptions deliver through Cloud Pub/Sub and need an authorized receiver.";
        }];
    };
};
export default _default;
