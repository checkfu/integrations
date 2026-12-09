export default {
    "format": 1,
    "id": "npm",
    "name": "npm",
    "reference": {
        "domain": "npmjs.com",
        "categories": [
            "infrastructure"
        ],
        "credentials": {
            "token": {
                "type": "secret",
                "label": "npm granular access token",
                "permissions": "Use a read-only granular token with the least access appropriate to its use.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Granular access token",
                        "secret": true,
                        "help": "Create a granular access token in the npm account's access token settings."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://registry.npmjs.org",
                "accepts": [
                    {
                        "credential": "token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /-/whoami",
                    "account": "{username}",
                    "response_fields": [
                        "username"
                    ],
                    "examples": [
                        {
                            "credential": "token",
                            "credential_values": {
                                "token": "fixture"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://registry.npmjs.org/-/whoami"
                            },
                            "auth_headers": {
                                "Authorization": "Bearer fixture"
                            },
                            "action": "get_token_owner",
                            "response": {
                                "body": {
                                    "username": "fixture-user"
                                },
                                "account": "fixture-user"
                            }
                        }
                    ]
                },
                "actions": [
                    {
                        "name": "get_token_owner",
                        "request": "GET /-/whoami",
                        "summary": "Read the npm username associated with the supplied token."
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.npmjs.com/cli/v11/commands/npm-whoami/",
                    "https://raw.githubusercontent.com/npm/cli/latest/lib/utils/get-identity.js"
                ]
            },
            "credentials": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.npmjs.com/about-access-tokens/",
                    "https://raw.githubusercontent.com/npm/npm-registry-fetch/main/lib/index.js"
                ],
                "quote": "Bearer ${auth.token}"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.npm_owner_granular_token",
                "detail": "Verify a read-only granular token returns its owner on the public npm registry."
            }
        ]
    }
};
