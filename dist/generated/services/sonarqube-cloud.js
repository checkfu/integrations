export default {
    "format": 1,
    "id": "sonarqube-cloud",
    "name": "SonarQube Cloud",
    "reference": {
        "domain": "sonarcloud.io",
        "categories": [
            "ci-cd"
        ],
        "settings": [
            {
                "id": "region",
                "label": "SonarQube Cloud region",
                "default": "eu",
                "choices": [
                    {
                        "value": "eu",
                        "label": "EU",
                        "hosts": {
                            "api": "sonarcloud.io"
                        },
                        "surfaces": [
                            "api"
                        ]
                    },
                    {
                        "value": "us",
                        "label": "US",
                        "hosts": {
                            "api": "sonarqube.us"
                        },
                        "surfaces": [
                            "api"
                        ]
                    },
                    {
                        "value": "au",
                        "label": "Australia",
                        "hosts": {
                            "api": "sonarqube.au"
                        },
                        "surfaces": [
                            "api"
                        ]
                    }
                ]
            }
        ],
        "credentials": {
            "personal_token": {
                "type": "secret",
                "label": "SonarQube Cloud personal access token",
                "permissions": "Use a personal access token from the intended region. The check reads token metadata for its own user.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Personal access token",
                        "secret": true,
                        "help": "In your SonarQube Cloud region, sign in with GitHub and open My account, Access Tokens, then Personal Tokens."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://{region.api}",
                "url": "https://docs.sonarsource.com/sonarqube-cloud/appendices/web-api",
                "accepts": [
                    {
                        "credential": "personal_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /api/user_tokens/search",
                    "response_fields": [
                        "login",
                        "userTokens"
                    ]
                }
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.sonarsource.com/sonarqube-cloud/managing-your-account/managing-tokens",
                    "https://docs.sonarsource.com/sonarqube-cloud/appendices/web-api.md"
                ],
                "quote": "bearer authentication scheme"
            },
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://sonarcloud.io/api/webservices/list",
                    "https://sonarcloud.io/api/webservices/response_example?controller=api%2Fuser_tokens&action=search"
                ],
                "quote": "List the access tokens of the authenticated user."
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.sonarqube_cloud_personal_token_owner_receipt",
                "detail": "Token search returned 401 anonymously in all three vendor regions. The documented example contains the login and token names, types and creation dates, with no token values. The check returns only whether the credential works. A positive receipt with a real personal access token is pending. The separate validate method returns valid true anonymously."
            }
        ]
    }
};
