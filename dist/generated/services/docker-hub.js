export default {
    "format": 1,
    "id": "docker-hub",
    "name": "Docker Hub",
    "reference": {
        "domain": "docker.com",
        "categories": [
            "infrastructure"
        ],
        "settings": [
            {
                "id": "namespace",
                "label": "Docker Hub namespace",
                "pattern": "^[a-z0-9][a-z0-9_-]{0,127}$",
                "placeholder": "library",
                "help": "Use the exact account or organization namespace that owns the selected repository."
            },
            {
                "id": "repository",
                "label": "Docker Hub repository",
                "pattern": "^[a-z0-9_-]{2,255}$",
                "placeholder": "alpine",
                "help": "Use the exact repository name inside the namespace. The credential check requires a private repository."
            }
        ],
        "credentials": {
            "access_token": {
                "type": "secret",
                "label": "Short-lived Docker Hub bearer token",
                "permissions": "Use the narrowest Docker Hub token permissions for the selected repository, such as read access only.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Bearer access token",
                        "secret": true,
                        "help": "Obtain the access token by exchanging a personal or organization token in Docker Hub's Create access token API."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://hub.docker.com",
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
                    "request": "GET /v2/namespaces/{namespace}/repositories/{repository}",
                    "require_anonymous_denial": "include_not_found",
                    "response_type": "object",
                    "expect": {
                        "is_private": true,
                        "permissions.read": true
                    },
                    "account": "{namespace}/{name}",
                    "examples": [
                        {
                            "credential": "access_token",
                            "settings": {
                                "namespace": "example-team",
                                "repository": "private-image"
                            },
                            "credential_values": {
                                "token": "fixture-token"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://hub.docker.com/v2/namespaces/example-team/repositories/private-image"
                            },
                            "auth_headers": {
                                "Authorization": "Bearer fixture-token"
                            },
                            "response": {
                                "body": {
                                    "namespace": "example-team",
                                    "name": "private-image",
                                    "is_private": true,
                                    "permissions": {
                                        "read": true
                                    }
                                },
                                "account": "example-team/private-image"
                            },
                            "refused_responses": [
                                {
                                    "namespace": "example-team",
                                    "name": "private-image",
                                    "is_private": false,
                                    "permissions": {
                                        "read": true
                                    }
                                },
                                {
                                    "namespace": "example-team",
                                    "name": "private-image",
                                    "is_private": true,
                                    "permissions": {
                                        "read": false
                                    }
                                }
                            ],
                            "action": "get_repository"
                        }
                    ]
                },
                "actions": [
                    {
                        "name": "get_repository",
                        "request": "GET /v2/namespaces/{namespace}/repositories/{repository}",
                        "summary": "Read the selected repository's metadata. Private repositories require explicit access."
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-10",
                "from": [
                    "https://docs.docker.com/reference/api/hub/latest/operations/GetRepository/",
                    "https://docs.docker.com/docker-hub/repos/create/"
                ],
                "quote": "/v2/namespaces/{namespace}/repositories/{repository}"
            },
            "credentials": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.docker.com/reference/api/hub/latest/operations/AuthCreateAccessToken/",
                    "https://docs.docker.com/security/access-tokens/reference/"
                ],
                "quote": "short-lived access token"
            },
            "mcp": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.docker.com/docker-hub/mcp-server/"
                ]
            }
        },
        "gaps": [
            {
                "surface": "mcp",
                "needs": "mcp.docker_hub_remote_endpoint",
                "detail": "Docker provides a local stdio server and an MCP Toolkit deployment. The published setup does not provide a hosted remote endpoint."
            },
            {
                "surface": "api",
                "needs": "api.owner_read_receipt",
                "detail": "A live protected read remains pending with an owner-provided read token and private repository. Public repository metadata does not qualify."
            },
            {
                "surface": "sign-in",
                "needs": "oauth.docker_hub_token_exchange",
                "detail": "A managed refresh needs Docker's JSON token exchange before a long-lived personal or organization credential can be held."
            }
        ]
    }
};
