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
                "help": "Use the exact repository name inside the namespace."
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
                "read": "2026-12-08",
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
                "needs": "api.docker_hub_authenticated_check",
                "detail": "The metadata API also serves public repositories anonymously. Verify a credential through a confirmed private repository or a narrower protected metadata endpoint."
            },
            {
                "surface": "sign-in",
                "needs": "oauth.docker_hub_token_exchange",
                "detail": "A managed refresh needs Docker's JSON token exchange before a long-lived personal or organization credential can be held."
            }
        ]
    }
};
