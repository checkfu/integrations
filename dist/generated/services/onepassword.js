export default {
    "format": 1,
    "id": "onepassword",
    "name": "1Password",
    "reference": {
        "domain": "1password.com",
        "categories": [
            "authentication"
        ],
        "credentials": {
            "connect_token": {
                "type": "secret",
                "label": "1Password Connect access token",
                "permissions": "A Connect token grants access to the vaults and permissions chosen for the deployed Connect server. Read access includes item contents in the allowed vaults. The named vault metadata route is separate from item and file routes.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Connect access token",
                        "secret": true,
                        "help": "Create an access token for the intended Connect server in Secrets Automation."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://www.1password.dev/connect/api-reference"
            },
            "cli": [
                {
                    "name": "1Password CLI",
                    "command": "op"
                }
            ]
        },
        "sources": {
            "connect": {
                "read": "2026-12-07",
                "from": [
                    "https://www.1password.dev/connect",
                    "https://www.1password.dev/connect/get-started",
                    "https://www.1password.dev/connect/api-reference"
                ],
                "quote": "Authorization: Bearer <access_token>"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://www.1password.dev/connect/api-reference/get-vault-by-id",
                    "https://raw.githubusercontent.com/1Password/connect-sdk-go/main/connect/client.go"
                ],
                "quote": "Get Vault details and metadata"
            },
            "cli": {
                "read": "2026-12-07",
                "from": [
                    "https://www.1password.dev/cli/reference/management-commands/vault",
                    "https://www.1password.dev/service-accounts"
                ]
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://marketplace.1password.com/integration/mcp-server-for-codex"
                ]
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://www.1password.dev/events-api/v3",
                    "https://www.1password.dev/events-api/v3/conventions",
                    "https://www.1password.dev/users-api/introspect-access-token"
                ],
                "quote": "Introspect an access token"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.onepassword_connect_metadata_receipt",
                "detail": "GET /v1/vaults/{vaultUUID} returns one vault's metadata on the organization's private Connect server. The catalog lists the route without a callable deployment address. An authorized receipt and the private network and vault scopes remain unverified. The full interface also exposes items and files, so importing it as a toolset needs separate qualification."
            },
            {
                "surface": "cli",
                "needs": "cli.onepassword_owner_metadata_access",
                "detail": "The vendor's op vault get command reads accessible vault metadata. CLI service accounts and Connect tokens are distinct credential workflows. The command remains documented pending a representative client install and access check."
            },
            {
                "surface": "mcp",
                "needs": "mcp.onepassword_local_environments",
                "detail": "1Password Environments provides a local MCP server on macOS. It exposes environment workflows without handing raw values to the model. A hosted remote address and a representative local setup in the host remain unqualified."
            },
            {
                "surface": "events",
                "needs": "events.onepassword_v3_oauth_source",
                "detail": "The current Events API reads regional OAuth-authorized audit events. Token introspection authenticates the OAuth application separately from the token submitted in the form body. No protected body-token handling, vendor cursor fixture, or owner tenant receipt is qualified. The legacy v1 and v2 routes are scheduled for removal on June 30, 2027."
            }
        ]
    }
};
