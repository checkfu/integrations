export default {
    "format": 1,
    "id": "action-network",
    "name": "Action Network",
    "reference": {
        "domain": "actionnetwork.org",
        "categories": [
            "crm",
            "email"
        ],
        "credentials": {
            "group_api_key": {
                "type": "secret",
                "label": "Action Network group API key",
                "permissions": "Use the intended group's key from a paid Action Network partnership. The API & Sync administrator permission is required to manage keys. A group key can access the group's supporter data and can write to the group through other endpoints. The catalog read requests only the metadata resource and its links.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Group API key",
                        "secret": true,
                        "help": "Open Start Organizing, then API & Sync. Select the intended group and generate or copy its API key."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://actionnetwork.org",
                "url": "https://actionnetwork.org/docs/v2/metadata",
                "headers": {
                    "Accept": "application/hal+json"
                },
                "accepts": [
                    {
                        "credential": "group_api_key",
                        "send": {
                            "header": "OSDI-API-Token",
                            "value": "{token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /api/v2/metadata/",
                    "expect": {
                        "name": "Action Network"
                    },
                    "response_fields": [
                        "_links.self.href"
                    ]
                },
                "actions": [
                    {
                        "name": "get_group_metadata_links",
                        "request": "GET /api/v2/metadata/",
                        "summary": "Read the metadata resource for this group key, including the service name, documentation links, and the link to the group's custom-field definitions."
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://actionnetwork.org/docs/v2/",
                    "https://help.actionnetwork.org/api/v2/help_center/en-us/articles/203853205.json"
                ],
                "quote": "OSDI-API-Token: your_api_key_here"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://actionnetwork.org/docs/v2/metadata",
                    "https://actionnetwork.org/docs/v2/aep",
                    "https://actionnetwork.org/docs",
                    "https://actionnetwork.org/developers"
                ],
                "quote": "Calling the metadata endpoint will reveal the endpoint where custom fields are available."
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://actionnetwork.org/docs/webhooks",
                    "https://help.actionnetwork.org/api/v2/help_center/en-us/articles/360020032791.json"
                ],
                "quote": "Webhook payloads also include an `idempotency_key`"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.action_network_owner_group_metadata_receipt",
                "detail": "The production metadata route returned 404 anonymously with an error requiring a group API key. The separately documented API entry point returned 200 anonymously. The metadata check uses the service name and self link from the documented HAL response. The service name supplies no group identity. A group-issued key and a successful receipt remain unverified."
            },
            {
                "surface": "api",
                "needs": "api.action_network_bounded_hal_projection",
                "detail": "The fixed read uses HAL+JSON and does not follow the response links. The vendor API also exposes supporter records, action data, and write operations. A bounded OpenAPI import remains unverified."
            },
            {
                "surface": "events",
                "needs": "events.action_network_authenticated_delivery",
                "detail": "Partners can configure group HTTPS webhooks in API & Sync. Deliveries can contain batches and supporter data. The payload's idempotency_key identifies a message for deduplication. A vendor signature or other authenticated delivery contract, a signed fixture, and API-based registration remain unverified."
            }
        ]
    }
};
