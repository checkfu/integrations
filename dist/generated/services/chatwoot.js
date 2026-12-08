export default {
    "format": 1,
    "id": "chatwoot",
    "name": "Chatwoot",
    "reference": {
        "domain": "chatwoot.com",
        "categories": [
            "customer-support"
        ],
        "settings": [
            {
                "id": "account_id",
                "label": "Chatwoot account ID",
                "placeholder": "123",
                "pattern": "^[1-9][0-9]{0,15}$",
                "help": "Copy the numeric account ID from the Chatwoot Cloud workspace URL."
            }
        ],
        "credentials": {
            "user_token": {
                "type": "secret",
                "label": "Chatwoot account user's personal access token",
                "permissions": "The token acts as its Chatwoot user. These calls read label metadata for the configured account.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Personal access token",
                        "secret": true,
                        "help": "Copy the Personal Access Token from your Chatwoot Profile Settings in an account with API access."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://github.com/chatwoot/chatwoot/blob/develop/swagger/paths/application/labels/show.yml",
                "base_url": "https://app.chatwoot.com/api/v1",
                "accepts": [
                    {
                        "credential": "user_token",
                        "send": {
                            "header": "api_access_token",
                            "value": "{token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /accounts/{account_id}/labels",
                    "response_fields": [
                        "payload"
                    ]
                },
                "actions": [
                    {
                        "name": "get_label",
                        "request": "GET /accounts/{account_id}/labels/{label_id}",
                        "summary": "Read one label's metadata from the configured Chatwoot Cloud account.",
                        "input": {
                            "label_id": {
                                "type": "integer",
                                "description": "Numeric ID of the label in the selected account.",
                                "required": true
                            }
                        }
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://app.chatwoot.com/hc/user-guide/articles/1757445004-how-to-find-your-personal-access-token-in-chatwoot",
                    "https://chatwoot.help/hc/user-guide/articles/1677839703-how-to-create-an-api-channel-inbox"
                ],
                "quote": "api_access_token"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://github.com/chatwoot/chatwoot/blob/develop/swagger/paths/index.yml",
                    "https://github.com/chatwoot/chatwoot/blob/develop/swagger/paths/application/labels/index.yml",
                    "https://github.com/chatwoot/chatwoot/blob/develop/swagger/paths/application/labels/show.yml"
                ],
                "quote": "Get the details of a label in the account"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.chatwoot_owner_labels_receipt",
                "detail": "The check qualifies the user's access to labels in the configured account. An owner-issued token, a positive label response and self-hosted domains remain pending. The profile endpoint can return the user's access token, so this definition uses label responses."
            }
        ]
    }
};
