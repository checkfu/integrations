export default {
    "format": 1,
    "id": "basecamp",
    "name": "Basecamp",
    "reference": {
        "domain": "basecamp.com",
        "categories": [
            "project-management"
        ],
        "surfaces": {
            "api": {
                "type": "openapi",
                "description": "https://raw.githubusercontent.com/basecamp/basecamp-sdk/main/openapi.json",
                "document_operations": [
                    "GetHome"
                ],
                "base_url": "https://3.basecampapi.com",
                "accepts": [
                    {
                        "credential": "sign_in"
                    }
                ],
                "check": {
                    "request": "GET /authorization.json",
                    "account": "{accounts.0.name}"
                }
            }
        },
        "credentials": {
            "sign_in": {
                "type": "oauth",
                "label": "Sign in with Basecamp, using your own Launchpad app",
                "permissions": "Act in Basecamp as the person who signs in: the documentation lists no scopes for this sign-in, so the pass carries that person's access to the Basecamp accounts they can use. Access tokens last 2 weeks and a refresh token renews them.",
                "authorization_url": "https://launchpad.37signals.com/authorization/new",
                "token_url": "https://launchpad.37signals.com/authorization/token",
                "scopes": [],
                "refresh": {
                    "default_lifetime_seconds": 1209600
                },
                "client": {
                    "setup": [
                        "At launchpad.37signals.com/integrations, register an app. You are given a client ID and a client secret.",
                        "Enter this as the redirect URI: {redirect_url}",
                        "Copy the client ID and client secret into the boxes below."
                    ]
                }
            }
        },
        "sources": {
            "brand": {
                "read": "2026-11-29",
                "from": [
                    "https://basecamp.com/",
                    "https://basecamp.com/pricing",
                    "https://raw.githubusercontent.com/basecamp/bc3-api/master/README.md"
                ]
            },
            "credentials": {
                "read": "2026-11-29",
                "from": [
                    "https://raw.githubusercontent.com/basecamp/bc3-api/master/sections/authentication.md"
                ]
            },
            "api": {
                "read": "2026-11-29",
                "from": [
                    "https://raw.githubusercontent.com/basecamp/bc3-api/master/README.md",
                    "https://raw.githubusercontent.com/basecamp/bc3-api/master/sections/authentication.md",
                    "https://raw.githubusercontent.com/basecamp/basecamp-sdk/main/openapi.json"
                ]
            },
            "events": {
                "read": "2026-11-29",
                "from": [
                    "https://raw.githubusercontent.com/basecamp/bc3-api/master/sections/webhooks.md"
                ]
            }
        }
    }
};
