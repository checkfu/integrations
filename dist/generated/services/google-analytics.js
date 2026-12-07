export default {
    "format": 1,
    "id": "google-analytics",
    "name": "Google Analytics",
    "reference": {
        "domain": "google.com",
        "categories": [
            "analytics"
        ],
        "surfaces": {
            "api": {
                "type": "discovery",
                "description": "https://analyticsadmin.googleapis.com/$discovery/rest?version=v1beta",
                "more_descriptions": [
                    "https://analyticsadmin.googleapis.com/$discovery/rest?version=v1alpha"
                ],
                "base_url": "https://analyticsadmin.googleapis.com",
                "accepts": [
                    {
                        "credential": "api_sign_in"
                    }
                ],
                "check": {
                    "request": "GET /v1beta/accountSummaries",
                    "account": "{accountSummaries.0.displayName}"
                }
            }
        },
        "credentials": {
            "api_sign_in": {
                "type": "oauth",
                "label": "Sign in with your Google Cloud OAuth app",
                "permissions": "Acts as the Google account that signs in, within the scopes granted: see and download Google Analytics data (analytics.readonly) and edit Google Analytics management entities (analytics.edit).",
                "authorization_url": "https://accounts.google.com/o/oauth2/v2/auth",
                "token_url": "https://oauth2.googleapis.com/token",
                "authorization_params": {
                    "access_type": "offline"
                },
                "scopes": [
                    "https://www.googleapis.com/auth/analytics.readonly",
                    "https://www.googleapis.com/auth/analytics.edit"
                ],
                "client": {
                    "setup": [
                        "Open the Google Auth Platform Clients page (https://console.developers.google.com/auth/clients) and choose Create Client.",
                        "Select the Web application application type.",
                        "Fill in the form, add this authorized redirect URI: {redirect_url}, and choose Create.",
                        "Enable the Google Analytics Admin API in the same Google Cloud project.",
                        "Copy the client ID and client secret into the boxes below."
                    ]
                }
            }
        },
        "sources": {
            "brand": {
                "read": "2026-11-29",
                "from": [
                    "https://marketingplatform.google.com/about/analytics/",
                    "https://developers.google.com/analytics",
                    "https://support.google.com/analytics",
                    "https://about.google/brand-resource-center/products-and-services/",
                    "https://partnermarketinghub.withgoogle.com/brands/google/branding-guidelines/how-to-show-googles-brand/"
                ]
            },
            "mcp": {
                "read": "2026-11-29",
                "from": [
                    "https://developers.google.com/analytics/devguides/MCP"
                ]
            },
            "api": {
                "read": "2026-11-29",
                "from": [
                    "https://analyticsadmin.googleapis.com/$discovery/rest?version=v1beta",
                    "https://analyticsadmin.googleapis.com/$discovery/rest?version=v1alpha",
                    "https://analyticsdata.googleapis.com/$discovery/rest?version=v1beta",
                    "https://www.googleapis.com/discovery/v1/apis?preferred=true",
                    "https://www.googleapis.com/discovery/v1/apis"
                ]
            },
            "credentials": {
                "read": "2026-11-29",
                "from": [
                    "https://developers.google.com/identity/protocols/oauth2/web-server",
                    "https://analyticsadmin.googleapis.com/$discovery/rest?version=v1beta"
                ]
            }
        }
    }
};
