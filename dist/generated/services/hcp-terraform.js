export default {
    "format": 1,
    "id": "hcp-terraform",
    "name": "HCP Terraform",
    "reference": {
        "domain": "terraform.io",
        "categories": [
            "infrastructure"
        ],
        "credentials": {
            "api_token": {
                "type": "secret",
                "label": "HCP Terraform API token",
                "permissions": "The API uses the user, team or organization associated with the token. A team or organization token resolves to a synthetic service user and a separate authenticated-resource identity.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API token",
                        "secret": true
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://app.terraform.io",
                "headers": {
                    "Content-Type": "application/vnd.api+json"
                },
                "accepts": [
                    {
                        "credential": "api_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /api/v2/account/details",
                    "expect": {
                        "data.type": "users"
                    },
                    "account": "{data.relationships.authenticated-resource.data.id}"
                },
                "actions": [
                    {
                        "name": "get_account_details",
                        "request": "GET /api/v2/account/details",
                        "summary": "Read the authenticated account record, including its email, permissions and token relationship links."
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://developer.hashicorp.com/terraform/cloud-docs/api-docs/account",
                    "https://developer.hashicorp.com/terraform/cloud-docs/api-docs"
                ],
                "quote": "authenticated-resource"
            },
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://developer.hashicorp.com/terraform/cloud-docs/users-teams-organizations/api-tokens"
                ]
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://developer.hashicorp.com/terraform/cloud-docs/integrations/mcp-server",
                    "https://developer.hashicorp.com/terraform/mcp-server/deploy/remote-mcp"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.terraform_owner_read",
                "detail": "Verify live identity receipts with user, team, and organization tokens."
            },
            {
                "surface": "mcp",
                "needs": "mcp.terraform_remote_beta",
                "detail": "The remote bearer-token server is a US-only beta and needs an authorized tenant test. The vendor advises against production use while it is in beta."
            }
        ]
    }
};
