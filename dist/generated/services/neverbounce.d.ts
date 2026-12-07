declare const _default: {
    readonly format: 1;
    readonly id: "neverbounce";
    readonly name: "NeverBounce";
    readonly reference: {
        readonly domain: "neverbounce.com";
        readonly categories: readonly ["email"];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "NeverBounce Custom Integration API key";
                readonly permissions: "A Custom Integration API key can access account data and submit email verifications. The V4 API uses app-specific keys created in the account dashboard.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "Create a Custom Integration App in NeverBounce and copy its API key from the app overview.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://developers.neverbounce.com/reference/account-info";
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.neverbounce.com/reference/authentication.md"];
                readonly quote: "API keys are sensitive and give access to the data in your account as well as access to verify emails.";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.neverbounce.com/reference/account-info.md", "https://developers.neverbounce.com/reference/error-handling.md"];
                readonly quote: "All `2xx` level responses will contain a `status` property.";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.neverbounce.com/reference/job-callbacks.md", "https://developers.neverbounce.com/reference/jobs-create.md", "https://developers.neverbounce.com/reference/single-webhooks.md"];
                readonly quote: "The callbacks will be sent as a `POST` request with a JSON payload that contains an `event` and `job_id`.";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.neverbounce_protected_key_placement";
            readonly detail: "GET https://api.neverbounce.com/v4.2/account/info reads remaining and used credits and job counts. The response uses status, credits_info, job_counts, and execution_time. The published OpenAPI declares a query key. The authentication guide also shows a form or JSON body key for POST /v4/account/info. Protected credential placement for those forms is unavailable. The anonymous V4.2 read returned HTTP 200 with status auth_failure, so any future check must require status success. A valid account receipt remains unverified.";
        }, {
            readonly surface: "events";
            readonly needs: "events.neverbounce_job_callback_verification";
            readonly detail: "Job creation can set callback_url and callback_headers for job status POSTs with event and job_id. The guides document an optional caller-supplied authorization header and provide no vendor signature scheme or distinct delivery ID. A trusted delivery fixture remains unverified. The separately named Webhooks feature accepts inbound single-address verification at /v4.2/single/check with the key and email in the URL.";
        }];
    };
};
export default _default;
