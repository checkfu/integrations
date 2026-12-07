export default {
    "format": 1,
    "id": "google-translate",
    "name": "Google Translate",
    "reference": {
        "domain": "cloud.google.com",
        "categories": [
            "productivity"
        ],
        "settings": [
            {
                "id": "project_id",
                "label": "Google Cloud project ID"
            }
        ],
        "credentials": {
            "google_oauth": {
                "type": "oauth",
                "label": "Sign in to Google Cloud Translation",
                "authorization_url": "https://accounts.google.com/o/oauth2/v2/auth",
                "token_url": "https://oauth2.googleapis.com/token",
                "client_auth": "client_secret_post",
                "authorization_params": {
                    "access_type": "offline"
                },
                "scopes": [
                    "https://www.googleapis.com/auth/cloud-translation"
                ],
                "permissions": "The language-list request needs cloudtranslate.generalModels.get. For user OAuth, the quota project also requires serviceusage.services.use, included in the Service Usage Consumer role.",
                "client": {
                    "setup": [
                        "Enable Cloud Translation API in the Cloud project and create a web OAuth client.",
                        "Register this authorized redirect URI: {redirect_url}"
                    ]
                }
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://translate.googleapis.com",
                "headers": {
                    "x-goog-user-project": "{project_id}"
                },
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
                    "request": "GET /v3/projects/{project_id}/locations/global/supportedLanguages",
                    "response_fields": [
                        "languages"
                    ]
                },
                "actions": [
                    {
                        "name": "list_supported_languages",
                        "request": "GET /v3/projects/{project_id}/locations/global/supportedLanguages",
                        "summary": "List the languages supported by the default Cloud Translation model."
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.google.com/identity/protocols/oauth2/web-server#callinganapi"
                ],
                "quote": "Authorization: Bearer access_token"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.cloud.google.com/translate/docs/reference/rest/v3/projects.locations/getSupportedLanguages",
                    "https://docs.cloud.google.com/translate/docs/access-control",
                    "https://docs.cloud.google.com/docs/authentication/rest#set-quota-project",
                    "https://docs.cloud.google.com/translate/docs/authentication"
                ],
                "quote": "https://www.googleapis.com/auth/cloud-translation"
            }
        }
    }
};
