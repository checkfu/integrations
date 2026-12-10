declare const _default: {
    readonly format: 1;
    readonly id: "workos";
    readonly name: "WorkOS";
    readonly reference: {
        readonly domain: "workos.com";
        readonly categories: readonly ["authentication"];
        readonly credentials: {
            readonly environment_key: {
                readonly type: "secret";
                readonly label: "WorkOS environment API key";
                readonly permissions: "A standard WorkOS secret key can make API requests across its environment, including writes. This poll reads directory user creation and update events and may expose contact details and directory attributes from any organization in that environment.";
                readonly fields: readonly [{
                    readonly id: "api_key";
                    readonly label: "WorkOS environment API key";
                    readonly secret: true;
                    readonly help: "Obtain a dedicated key in the intended environment in the WorkOS Dashboard. Use a staging environment for testing. Give the host a production key only when it should access production data.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://api.workos.com";
                readonly accepts: readonly [{
                    readonly credential: "environment_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {api_key}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /events?events=dsync.user.created,dsync.user.updated&limit=1";
                    readonly expect: {
                        readonly object: "list";
                    };
                    readonly response_fields: readonly ["data", "list_metadata"];
                };
            };
            readonly poll: readonly [{
                readonly id: "directory_user_changes";
                readonly summary: "Read created and updated Directory Sync users in the connected WorkOS environment.";
                readonly credential: "environment_key";
                readonly request: "GET /events";
                readonly query: {
                    readonly events: "dsync.user.created,dsync.user.updated";
                    readonly limit: 10;
                };
                readonly page_size_parameter: "limit";
                readonly items: "data";
                readonly item_id: "id";
                readonly occurred_at: {
                    readonly unit: "iso";
                    readonly value: "created_at";
                };
                readonly cursor: {
                    readonly kind: "opaque";
                    readonly parameter: "after";
                    readonly initial_parameter: "range_start";
                    readonly initial_unit: "iso";
                    readonly initial_range: {
                        readonly end_parameter: "range_end";
                        readonly max_seconds: 2592000;
                        readonly lag_seconds: 5;
                    };
                    readonly token_field: "list_metadata.after";
                    readonly token_from_item_id: true;
                };
                readonly examples: readonly [{
                    readonly source: "https://workos.com/docs/reference/events.md";
                    readonly inputs: {};
                    readonly host: "api.workos.com";
                    readonly request: {
                        readonly url: "https://api.workos.com/events?events=dsync.user.created%2Cdsync.user.updated&limit=10&range_start=2026-12-07T12%3A00%3A00.000Z";
                    };
                    readonly start: "2026-12-07T12:00:00Z";
                    readonly body: {
                        readonly object: "list";
                        readonly data: readonly [{
                            readonly object: "event";
                            readonly id: "event_01EHZNVPK3SFK441A1RGBFSHRT";
                            readonly event: "dsync.user.created";
                            readonly created_at: "2021-06-25T19:07:33.155Z";
                            readonly data: {
                                readonly id: "directory_user_01E1JG7J09H96KYP8HM9B0G5SJ";
                                readonly object: "directory_user";
                            };
                        }];
                        readonly list_metadata: {
                            readonly after: "event_01EHZNVPK3SFK441A1RGBFSHRT";
                        };
                    };
                }];
            }];
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly quote: "API keys can perform any API request to WorkOS.";
                readonly from: readonly ["https://workos.com/docs/reference/api-authentication", "https://workos.com/docs/reference/platform/api-key", "https://workos.com/docs/dashboard"];
            };
            readonly poll: {
                readonly read: "2026-12-07";
                readonly quote: "List events for the current environment. Events are returned oldest first; use `after` to page forward.";
                readonly from: readonly ["https://workos.com/docs/reference/events.md", "https://workos.com/docs/events/data-syncing/events-api.md", "https://workos.com/docs/events", "https://workos.com/blog/failed-authentication-events", "https://workos.github.io/workos-android/workos-android/com.workos.android.resources/-events/list.html", "https://raw.githubusercontent.com/workos/sync-engine/main/packages/sync-engine/src/workos/events.ts", "https://raw.githubusercontent.com/workos/sync-engine/main/packages/sync-engine/test/helpers/fake-workos.ts"];
            };
            readonly poll_range: {
                readonly read: "2026-12-07";
                readonly quote: "You can query for up to 30 days of events per request.";
                readonly from: readonly ["https://workos.com/docs/events/data-syncing/events-api.md"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.workos_events_key_scope";
            readonly detail: "The event read requires an environment key. A separate read-only Events API credential remains unverified, and the list response identifies events rather than the account or environment.";
        }, {
            readonly surface: "poll";
            readonly needs: "poll.workos_owner_replay";
            readonly detail: "The vendor example and sync engine cover oldest-first paging and the empty tail. An authenticated replay in a staging Directory Sync environment remains unverified. Events are retained for 90 days, with up to 30 days of events per range request. After a gap exceeding retention, start a new poll and reconcile any missing history separately.";
        }];
    };
};
export default _default;
