export default {
    "format": 1,
    "id": "millionverifier",
    "name": "MillionVerifier",
    "reference": {
        "domain": "millionverifier.com",
        "categories": [
            "email"
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "MillionVerifier API key",
                "permissions": "Identifies the MillionVerifier account. The same key can authorize email verification, which can transmit email addresses and consume credits. The documented balance endpoint only reads credit and plan metadata.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API key",
                        "secret": true,
                        "help": "Open your MillionVerifier profile, select Workspace settings, then API Keys, and create or copy a key."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://developer.millionverifier.com/#operation/api-credits"
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://developer.millionverifier.com/",
                    "https://help.millionverifier.com/email-verification-api/manage-your-api-keys"
                ],
                "quote": "Use your API key to identify your account when making an API call."
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://developer.millionverifier.com/#operation/api-credits",
                    "https://help.millionverifier.com/email-verification-api/real-time-api",
                    "https://help.millionverifier.com/payments-credits/credit-information"
                ],
                "quote": "Check the amount of available credits"
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://help.millionverifier.com/millionverifier/webhook"
                ],
                "quote": "Here are the possible notifications you can get in case of using a Webhook URL"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.millionverifier_protected_query_key",
                "detail": "GET https://api.millionverifier.com/api/v3/credits requires the API key in the api query parameter. The documented success response contains credits, bulk_credits, renewing_credits, and plan. A request without a key returned HTTP 200 with result error and a missing-key message. A credential check would need to require the documented credit fields and reject error receipts. The balance read remains listed pending protected query credential placement and an owner-key receipt. Single-email and bulk verification are outside the catalog's callable surface."
            },
            {
                "surface": "events",
                "needs": "events.millionverifier_authenticated_notifications",
                "detail": "MillionVerifier documents delivery to a dashboard-configured webhook URL for low credit, no credit, file ready, and file delete notifications. File notifications can include filenames, file IDs, and verification counts. An authenticated delivery contract, a signed fixture, and API-based registration remain unverified."
            }
        ]
    }
};
