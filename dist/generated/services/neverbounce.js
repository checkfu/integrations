export default {
    "format": 1,
    "id": "neverbounce",
    "name": "NeverBounce",
    "reference": {
        "domain": "neverbounce.com",
        "categories": [
            "email"
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "NeverBounce Custom Integration API key",
                "permissions": "A Custom Integration API key can access account data and submit email verifications. The V4 API uses app-specific keys created in the account dashboard.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API key",
                        "secret": true,
                        "help": "Create a Custom Integration App in NeverBounce and copy its API key from the app overview."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://developers.neverbounce.com/reference/account-info"
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.neverbounce.com/reference/authentication.md"
                ],
                "quote": "API keys are sensitive and give access to the data in your account as well as access to verify emails."
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.neverbounce.com/reference/account-info.md",
                    "https://developers.neverbounce.com/reference/error-handling.md"
                ],
                "quote": "All `2xx` level responses will contain a `status` property."
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.neverbounce.com/reference/job-callbacks.md",
                    "https://developers.neverbounce.com/reference/jobs-create.md",
                    "https://developers.neverbounce.com/reference/single-webhooks.md"
                ],
                "quote": "The callbacks will be sent as a `POST` request with a JSON payload that contains an `event` and `job_id`."
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.neverbounce_protected_key_placement",
                "detail": "GET https://api.neverbounce.com/v4.2/account/info reads remaining and used credits and job counts. The response uses status, credits_info, job_counts, and execution_time. The published OpenAPI declares a query key. The authentication guide also shows a form or JSON body key for POST /v4/account/info. Protected credential placement for those forms is unavailable. The anonymous V4.2 read returned HTTP 200 with status auth_failure, so any future check must require status success. A valid account receipt remains unverified."
            },
            {
                "surface": "events",
                "needs": "events.neverbounce_job_callback_verification",
                "detail": "Job creation can set callback_url and callback_headers for job status POSTs with event and job_id. The guides document an optional caller-supplied authorization header and provide no vendor signature scheme or distinct delivery ID. A trusted delivery fixture remains unverified. The separately named Webhooks feature accepts inbound single-address verification at /v4.2/single/check with the key and email in the URL."
            }
        ]
    }
};
