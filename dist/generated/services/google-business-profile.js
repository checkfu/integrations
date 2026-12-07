export default {
    "format": 1,
    "id": "google-business-profile",
    "name": "Google Business Profile",
    "reference": {
        "domain": "business.google.com",
        "categories": [
            "marketing"
        ],
        "credentials": {
            "google_oauth": {
                "type": "oauth",
                "label": "Sign in with your Google OAuth client",
                "permissions": "Use a Google account with access to the intended Business Profile and an approved Google Cloud project. The business.manage scope can also edit managed profiles. The catalog only reads account metadata.",
                "authorization_url": "https://accounts.google.com/o/oauth2/v2/auth",
                "token_url": "https://oauth2.googleapis.com/token",
                "client_auth": "client_secret_post",
                "authorization_params": {
                    "access_type": "offline"
                },
                "scopes": [
                    "https://www.googleapis.com/auth/business.manage"
                ],
                "client": {
                    "setup": [
                        "Request Business Profile API access for your Google Cloud project. Google requires applicants to manage a verified profile active for at least 60 days and have a website for that business.",
                        "Enable My Business Account Management API in the approved project and create a web OAuth client.",
                        "Register this callback in the OAuth client redirect URIs: {redirect_url}"
                    ]
                }
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://developers.google.com/my-business/reference/accountmanagement/rest/v1/accounts/list",
                "base_url": "https://mybusinessaccountmanagement.googleapis.com/v1",
                "accepts": [
                    {
                        "credential": "google_oauth",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /accounts?pageSize=1&fields=accounts(name,type)",
                    "expect": {
                        "accounts.0.type": "PERSONAL"
                    },
                    "account": "{accounts.0.name}"
                },
                "actions": [
                    {
                        "name": "get_personal_account",
                        "request": "GET /accounts?pageSize=1&fields=accounts(name,type)",
                        "summary": "Read the resource name and type of the current user's personal Business Profile account."
                    }
                ]
            }
        },
        "sources": {
            "setup": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.google.com/my-business/content/prereqs",
                    "https://developers.google.com/my-business/content/basic-setup",
                    "https://developers.google.com/my-business/content/implement-oauth",
                    "https://developers.google.com/identity/protocols/oauth2/web-server"
                ],
                "quote": "Manage a Google Business Profile that is verified and active for 60+ days."
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.google.com/my-business/reference/accountmanagement/rest/v1/accounts/list",
                    "https://developers.google.com/my-business/content/manage-locations",
                    "https://developers.google.com/my-business/content/faq",
                    "https://mybusinessaccountmanagement.googleapis.com/$discovery/rest?version=v1",
                    "https://docs.cloud.google.com/apis/docs/system-parameters"
                ],
                "quote": "The personal account of the user doing the query will always be the first item of the result"
            },
            "authorization": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.google.com/my-business/reference/accountmanagement/rest/v1/accounts/list",
                    "https://developers.google.com/my-business/content/account-data"
                ],
                "quote": "https://www.googleapis.com/auth/business.manage"
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.google.com/my-business/reference/notifications/rest",
                    "https://developers.google.com/my-business/content/notification-setup",
                    "https://developers.google.com/my-business/content/latest-updates",
                    "https://docs.cloud.google.com/pubsub/docs/authenticate-push-subscriptions"
                ],
                "quote": "notifications are published in the Cloud Pub/Sub service"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.google_business_profile_owner_oauth",
                "detail": "The account list rejected anonymous access with 401. The catalog reads one personal account's resource name and type. A consent and authorized request with an approved Cloud project and eligible account remain owner checks."
            },
            {
                "surface": "api",
                "needs": "api.google_business_profile_openapi_scope",
                "detail": "Google's Account Management REST Discovery document is public and includes account creation and updates. The named catalog action exposes the single account list read with a fixed field projection."
            },
            {
                "surface": "events",
                "needs": "events.google_business_profile_pubsub",
                "detail": "Notification setup links a Business Profile account to a Google Cloud Pub/Sub topic via the Notifications API. Google announced a project-ownership recheck due December 15, 2026 for existing topics. A correctly scoped topic registration and a verified push or pull delivery need Cloud and Business Profile owners."
            },
            {
                "surface": "mcp",
                "needs": "mcp.google_business_profile_first_party_endpoint",
                "detail": "Google's Business Profile reference describes OAuth REST APIs and client libraries. A first-party hosted MCP endpoint for Business Profile remains unverified."
            }
        ]
    }
};
