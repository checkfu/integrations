export default {
    "format": 1,
    "id": "buildkite",
    "name": "Buildkite",
    "reference": {
        "domain": "buildkite.com",
        "categories": [
            "ci-cd"
        ],
        "credentials": {
            "rest_read_token": {
                "type": "secret",
                "label": "Buildkite scoped API access token",
                "permissions": "Select the intended organization and only read_user and read_pipelines for the catalog check and pipeline read. The remote MCP endpoint forwards the token with its full configured scopes.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Buildkite API access token",
                        "secret": true,
                        "help": "In Personal Settings, open API Access Tokens, create a token, select the intended organization and choose Read User and Read Pipelines."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://buildkite.com/docs/apis/rest-api/pipelines#get-a-pipeline",
                "base_url": "https://api.buildkite.com/v2",
                "accepts": [
                    {
                        "credential": "rest_read_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /user",
                    "account": "{id}",
                    "response_fields": [
                        "id"
                    ]
                },
                "actions": [
                    {
                        "name": "get_pipeline",
                        "request": "GET /organizations/{organization}/pipelines/{pipeline}",
                        "summary": "Read the definition and metadata for one pipeline by organization and pipeline slugs.",
                        "input": {
                            "organization": {
                                "type": "string",
                                "description": "Organization slug in the Buildkite URL.",
                                "required": true
                            },
                            "pipeline": {
                                "type": "string",
                                "description": "Pipeline slug in the Buildkite URL.",
                                "required": true
                            }
                        }
                    }
                ]
            },
            "mcp": {
                "url": "https://mcp.buildkite.com/direct",
                "accepts": [
                    {
                        "credential": "rest_read_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://buildkite.com/docs/apis/managing-api-tokens",
                    "https://buildkite.com/docs/apis/rest-api#authentication"
                ],
                "quote": "Buildkite API access tokens are issued to individual Buildkite user accounts, not Buildkite organizations."
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://buildkite.com/docs/apis/rest-api/user",
                    "https://buildkite.com/docs/apis/rest-api/pipelines#get-a-pipeline"
                ]
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://buildkite.com/docs/apis/mcp-server",
                    "https://buildkite.com/docs/platform/security/oauth"
                ],
                "quote": "The token is forwarded to the Buildkite REST API"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.buildkite_owner_pipeline_receipt",
                "detail": "The current user endpoint rejected an anonymous call with 401. The positive user receipt and a pipeline read need an authorized token scoped to the selected organization."
            },
            {
                "surface": "mcp",
                "needs": "mcp.buildkite_owner_token_and_oauth",
                "detail": "The catalog uses the documented direct bearer endpoint. Verifying a tool call needs a scoped token. The separate interactive OAuth endpoint still needs an organization consent and tool receipt."
            }
        ]
    }
};
