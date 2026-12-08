export default {
    "format": 1,
    "id": "meilisearch",
    "name": "Meilisearch",
    "reference": {
        "domain": "meilisearch.com",
        "categories": [
            "infrastructure"
        ],
        "settings": [
            {
                "id": "host",
                "label": "Meilisearch hostname",
                "placeholder": "search.example.com",
                "host": {
                    "owner_named": true
                },
                "pattern": "^(?:[A-Za-z0-9-]+\\.)+[A-Za-z][A-Za-z0-9-]*$",
                "help": "Enter the HTTPS hostname of the intended deployment, without a path or port. Require API key authentication on the deployment."
            },
            {
                "id": "index_uid",
                "label": "Meilisearch index UID",
                "placeholder": "fixture_index",
                "pattern": "^[A-Za-z0-9_-]+$",
                "help": "Enter the UID of the one index this credential can read."
            }
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Meilisearch index stats key",
                "permissions": "Use a dedicated API key with only the stats.get action and access to the selected index.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API key",
                        "secret": true,
                        "help": "Have the deployment administrator issue a restricted key for the selected index."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://{host}",
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "actions": [
                    {
                        "name": "get_index_stats",
                        "request": "GET /indexes/{index_uid}/stats",
                        "summary": "Read the selected index's document count, indexing status, and field distribution."
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://www.meilisearch.com/docs/reference/api/indexes/get-stats-of-index"
                ]
            },
            "credentials": {
                "read": "2026-12-08",
                "from": [
                    "https://github.com/meilisearch/specifications/blob/main/text/0085-api-keys.md",
                    "https://www.meilisearch.com/docs/resources/self_hosting/security/protected_unprotected"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.meilisearch_owner_index_key",
                "detail": "Verify a key scoped to the selected index on an authenticated deployment. A credential check needs to establish that an unauthenticated request to the same index is denied, because self-hosted instances can permit anonymous stats requests."
            }
        ]
    }
};
