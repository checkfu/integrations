export default {
    "format": 1,
    "id": "clickhouse",
    "name": "ClickHouse Cloud",
    "reference": {
        "domain": "clickhouse.com",
        "categories": [
            "databases"
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Cloud API key and secret",
                "permissions": "The key inherits its configured ClickHouse Cloud role. The organization list identifies the scope of the key.",
                "two_secrets": {
                    "fields": [
                        "key",
                        "secret"
                    ],
                    "reason": "Each request uses the key ID as the HTTP Basic username and the key secret as the password.",
                    "join": "basic_pair"
                },
                "fields": [
                    {
                        "id": "key",
                        "label": "Key ID",
                        "secret": true,
                        "help": "Create an API key in the ClickHouse Cloud organization and copy its ID and secret."
                    },
                    {
                        "id": "secret",
                        "label": "Key secret",
                        "secret": true,
                        "help": "Paste the secret shown with this API key."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://clickhouse.com/docs/cloud/manage/api/swagger",
                "base_url": "https://api.clickhouse.cloud/v1",
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "basic": {
                                "username": "{key}",
                                "password": "{secret}"
                            }
                        }
                    }
                ],
                "check": {
                    "request": "GET /organizations",
                    "response_fields": [
                        "result"
                    ]
                },
                "actions": [
                    {
                        "name": "list_organizations",
                        "request": "GET /organizations",
                        "summary": "List the organizations accessible to this Cloud API key."
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://clickhouse.com/docs/cloud/manage/api/api-overview",
                    "https://clickhouse.com/docs/cloud/manage/api/swagger"
                ],
                "quote": "Basic <encoded-value>"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://clickhouse.com/docs/cloud/manage/api/swagger"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.clickhouse_owner_read_receipt",
                "detail": "An owner-issued credential and a positive live read receipt remain pending."
            }
        ]
    }
};
