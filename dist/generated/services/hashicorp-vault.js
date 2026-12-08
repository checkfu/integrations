export default {
    "format": 1,
    "id": "hashicorp-vault",
    "name": "HashiCorp Vault",
    "reference": {
        "domain": "hashicorp.com",
        "categories": [
            "infrastructure"
        ],
        "settings": [
            {
                "id": "host",
                "label": "Vault hostname",
                "placeholder": "vault.example.com",
                "host": {
                    "owner_named": true
                },
                "help": "Enter the dedicated HTTPS hostname of the intended Vault deployment, without a path or port."
            }
        ],
        "credentials": {
            "service_token": {
                "type": "secret",
                "label": "Vault service token",
                "permissions": "Use a short-lived non-root service token allowed to read auth/token/lookup-self. Other access depends on the token's policies.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Service token",
                        "secret": true,
                        "help": "Use the token issued for the dedicated integration by your Vault administrator."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://{host}/v1",
                "accepts": [
                    {
                        "credential": "service_token",
                        "send": {
                            "header": "X-Vault-Token",
                            "value": "{token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /auth/token/lookup-self",
                    "response_fields": [
                        "data.policies"
                    ]
                }
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://developer.hashicorp.com/vault/api-docs",
                    "https://developer.hashicorp.com/vault/api-docs/auth/token#lookup-a-token-self"
                ],
                "quote": "X-Vault-Token"
            },
            "credentials": {
                "read": "2026-12-08",
                "from": [
                    "https://developer.hashicorp.com/vault/docs/commands/token/lookup",
                    "https://developer.hashicorp.com/vault/docs/concepts/tokens"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.hashicorp_vault_owner_token",
                "detail": "Verify a restricted service token on the intended deployment. The lookup can echo the submitted token. The credential check confirms the policy field and leaves token policy enforcement with Vault. HCP Vault Dedicated requires namespace admin or another qualified namespace path, outside this root-address setup."
            }
        ]
    }
};
