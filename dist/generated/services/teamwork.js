export default {
    "format": 1,
    "id": "teamwork",
    "name": "Teamwork",
    "reference": {
        "domain": "teamwork.com",
        "categories": [
            "project-management",
            "productivity"
        ],
        "settings": [
            {
                "id": "host",
                "label": "Teamwork site hostname",
                "placeholder": "example.teamwork.com",
                "host": {
                    "suffixes": [
                        "teamwork.com"
                    ]
                },
                "help": "Use the Teamwork hostname of the site that authorized the REST token."
            }
        ],
        "credentials": {
            "access_token": {
                "type": "secret",
                "label": "Teamwork API OAuth access token",
                "permissions": "Uses the API token's authorization on the selected site.",
                "fields": [
                    {
                        "id": "token",
                        "label": "OAuth access token",
                        "secret": true
                    }
                ]
            },
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in to Teamwork Project Manager",
                "permissions": "Acts as the signed-in user on Projects. Review the requested permissions before connecting.",
                "discover": "https://mcp.ai.teamwork.com/project-manager",
                "registration": "dynamic"
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://apidocs.teamwork.com/docs/teamwork/v3/people/get-projects-api-v3-me-json",
                "base_url": "https://{host}/projects/api/v3",
                "headers": {
                    "Accept": "application/json"
                },
                "accepts": [
                    {
                        "credential": "access_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "examples": [
                        {
                            "credential": "access_token",
                            "settings": {
                                "host": "example.teamwork.com"
                            },
                            "credential_values": {
                                "token": "fixture"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://example.teamwork.com/projects/api/v3/me.json"
                            },
                            "auth_headers": {
                                "Authorization": "Bearer fixture"
                            },
                            "response": {
                                "body": {
                                    "person": {
                                        "id": 807,
                                        "firstName": "Example"
                                    }
                                },
                                "account": "807"
                            },
                            "action": "get_current_person"
                        }
                    ],
                    "request": "GET /me.json",
                    "account": "{person.id}"
                },
                "actions": [
                    {
                        "name": "get_current_person",
                        "request": "GET /me.json",
                        "response_media_type": "application/json",
                        "summary": "Read the authenticated Teamwork user's profile and site settings."
                    }
                ]
            },
            "mcp": {
                "url": "https://mcp.ai.teamwork.com/project-manager",
                "registration": "dynamic",
                "accepts": [
                    {
                        "credential": "sign_in"
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://apidocs.teamwork.com/docs/teamwork/v3/people/get-projects-api-v3-me-json",
                    "https://apidocs.teamwork.com/guides/teamwork/authentication"
                ]
            },
            "mcp": {
                "read": "2026-12-08",
                "from": [
                    "https://teamwork.github.io/mcp/",
                    "https://mcp.ai.teamwork.com/.well-known/oauth-protected-resource/project-manager",
                    "https://teamwork.com/.well-known/oauth-authorization-server"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.teamwork_owner_profile_receipt",
                "detail": "Verify the site hostname and signed-in identity with a token authorized by the owner."
            },
            {
                "surface": "mcp",
                "needs": "mcp.teamwork_owner_consent",
                "detail": "Complete browser consent and read a Project Manager tool list using authorized access."
            }
        ]
    }
};
