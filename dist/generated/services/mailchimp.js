export default {
    "format": 1,
    "id": "mailchimp",
    "name": "Mailchimp",
    "reference": {
        "domain": "mailchimp.com",
        "categories": [
            "email"
        ],
        "surfaces": {
            "api": {
                "type": "openapi",
                "description": "https://api.mailchimp.com/schema/openapi/Paths/Ping/Namespace.json",
                "more_descriptions": [
                    "https://api.mailchimp.com/schema/openapi/OpenAPI.json"
                ],
                "document_operations": [
                    "getPing"
                ],
                "document_path_item": {
                    "path": "/3.0/ping",
                    "openapi": "3.1.1"
                },
                "document_response_schemas": false,
                "base_url": "https://api.mailchimp.com",
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {key}"
                        }
                    },
                    {
                        "credential": "app",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {access_token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /3.0/",
                    "name": "{account_name}"
                },
                "refused": [
                    {
                        "status": 403
                    }
                ]
            }
        },
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Mailchimp API key",
                "permissions": "An API key acts as the Mailchimp user who generated it and can use every endpoint of the Marketing API for that user's account.",
                "fields": [
                    {
                        "id": "key",
                        "label": "API key",
                        "secret": true,
                        "help": "Generate one in the API Keys section of your Mailchimp account."
                    }
                ]
            },
            "app": {
                "type": "oauth",
                "label": "Sign in with your Mailchimp app",
                "permissions": "The signed-in Mailchimp user's account, through the Marketing API. Mailchimp documents OAuth 2 for integrations that a third party installs, and the access token is sent the same way as an API key.",
                "authorization_url": "https://login.mailchimp.com/oauth2/authorize",
                "token_url": "https://login.mailchimp.com/oauth2/token",
                "client": {
                    "setup": [
                        "Open the Registered Apps page in your Mailchimp account (us1.admin.mailchimp.com/account/oauth2/) and choose Register An App.",
                        "Fill out the form with this redirect URL: {redirect_url}",
                        "Choose Create. The client ID and client secret appear at the bottom of the page; the secret is shown only once.",
                        "Copy the client ID and client secret into the boxes below."
                    ]
                }
            }
        },
        "sources": {
            "brand": {
                "read": "2026-11-29",
                "from": [
                    "https://mailchimp.com",
                    "https://mailchimp.com/about/brand-assets/",
                    "https://mailchimp.com/developer/",
                    "https://mailchimp.com/developer/marketing/api/root/list",
                    "https://status.mailchimp.com/",
                    "https://mailchimp.com/pricing/marketing/",
                    "https://mailchimp.com/help/",
                    "https://mailchimp.com/developer/release-notes/"
                ]
            },
            "credentials": {
                "read": "2026-11-29",
                "from": [
                    "https://mailchimp.com/developer/marketing/api-concepts/authentication.md",
                    "https://mailchimp.com/developer/marketing/build/start-developing/set-up-an-oauth-app",
                    "https://mailchimp.com/developer/marketing/build/get-started/generate-your-api-key"
                ]
            },
            "api": {
                "read": "2026-11-29",
                "from": [
                    "https://mailchimp.com/developer/marketing/api-concepts/errors",
                    "https://mailchimp.com/developer/marketing/api-concepts/api-structure",
                    "https://mailchimp.com/developer/marketing/build/start-developing/send-your-first-api-request.md",
                    "https://mailchimp.com/developer/marketing/api/root/list.md"
                ]
            },
            "events": {
                "read": "2026-11-29",
                "from": [
                    "https://mailchimp.com/developer/marketing/api-concepts/webhooks.md",
                    "https://mailchimp.com/developer/marketing/api/lists/webhooks/create-webhook.md",
                    "https://mailchimp.com/developer/marketing/api/lists/webhooks/delete-webhook.md"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.bounded_openapi_document",
                "detail": "The primary query-free document refers to other documents. The expanded document exceeds the 16 MiB selected-import limit. Use an explicitly bundled operation document to import tools."
            }
        ]
    }
};
