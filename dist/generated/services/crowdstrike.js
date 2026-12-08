export default {
    "format": 1,
    "id": "crowdstrike",
    "name": "CrowdStrike",
    "reference": {
        "domain": "crowdstrike.com",
        "categories": [
            "infrastructure"
        ],
        "settings": [
            {
                "id": "host",
                "label": "Falcon API cloud host",
                "placeholder": "api.crowdstrike.com",
                "pattern": "^api\\.(?:(?:us-2|eu-1)\\.)?crowdstrike\\.com$",
                "host": {
                    "suffixes": [
                        "crowdstrike.com"
                    ]
                },
                "help": "Enter api.crowdstrike.com, api.us-2.crowdstrike.com, or api.eu-1.crowdstrike.com for the tenant's commercial cloud."
            }
        ],
        "credentials": {
            "client": {
                "type": "client_credentials",
                "label": "Falcon API client",
                "token_url": "https://{host}/oauth2/token",
                "client_auth": "client_secret_post",
                "scopes": [],
                "permissions": "Grants the Falcon API client permissions assigned in the selected cloud. Enable Hosts read for the bounded ID query.",
                "client": {
                    "setup": [
                        "In the Falcon console, create a client under API clients and keys and enable Hosts read access.",
                        "Enter the client ID and secret and select the tenant's API cloud."
                    ]
                }
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://{host}",
                "accepts": [
                    {
                        "credential": "client",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {access_token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /devices/queries/devices/v1?limit=1",
                    "response_fields": [
                        "resources"
                    ]
                },
                "actions": [
                    {
                        "name": "list_host_ids",
                        "request": "GET /devices/queries/devices/v1?limit=20",
                        "summary": "Read one bounded page of device identifiers permitted by the Falcon client."
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://developer.crowdstrike.com/api-reference/collections/hosts/#querydevicesbyfilter",
                    "https://raw.githubusercontent.com/CrowdStrike/gofalcon/main/falcon/models/msa_query_response.go"
                ],
                "quote": "/devices/queries/devices/v1"
            },
            "credentials": {
                "read": "2026-12-08",
                "from": [
                    "https://developer.crowdstrike.com/api-reference/collections/oauth2/",
                    "https://developer.crowdstrike.com/sdks/python/"
                ],
                "quote": "/oauth2/token"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.falcon_scoped_owner_check",
                "detail": "Confirm a successful Hosts read using a least-privilege client in its own commercial cloud. Government clouds and parent-managed child CID delegation need separate scope verification."
            }
        ]
    }
};
