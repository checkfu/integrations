export default {
    "format": 1,
    "id": "jamf",
    "name": "Jamf Pro",
    "reference": {
        "domain": "jamf.com",
        "categories": [
            "it-service-management"
        ],
        "settings": [
            {
                "id": "tenant",
                "label": "Jamf Pro Cloud tenant",
                "placeholder": "my-company",
                "pattern": "^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?$",
                "help": "Use the tenant name from your Jamf Pro Cloud hostname, without the .jamfcloud.com suffix."
            },
            {
                "id": "building_id",
                "label": "Jamf Pro building ID",
                "placeholder": "42",
                "pattern": "^[1-9][0-9]*$",
                "help": "Use the ID of one existing Building record on this tenant."
            }
        ],
        "credentials": {
            "client": {
                "type": "client_credentials",
                "label": "Jamf Pro API client",
                "token_url": "https://{tenant}.jamfcloud.com/api/v1/oauth/token",
                "client_auth": "client_secret_post",
                "permissions": "Give the API client a role with Read Buildings for the targeted Jamf Pro tenant.",
                "client": {
                    "setup": [
                        "In Jamf Pro, create an API role with Read Buildings. Assign that role to a dedicated API client.",
                        "Copy the client ID and generate a client secret for the selected tenant."
                    ]
                }
            },
            "access_token": {
                "type": "secret",
                "label": "Short-lived Jamf Pro API access token",
                "permissions": "The token carries the API client or user role. Read Buildings is required for the check.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Bearer access token",
                        "secret": true,
                        "help": "Exchange the client ID and secret on this tenant's OAuth token endpoint and copy the resulting access token."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://{tenant}.jamfcloud.com/api/v1",
                "accepts": [
                    {
                        "credential": "client",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {access_token}"
                        }
                    },
                    {
                        "credential": "access_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /buildings/{building_id}",
                    "response_fields": [
                        "name"
                    ]
                },
                "actions": [
                    {
                        "name": "get_building",
                        "request": "GET /buildings/{building_id}",
                        "summary": "Read the name and address fields of the selected Jamf Pro building."
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://developer.jamf.com/jamf-pro/reference/get_v1-buildings-id.md"
                ],
                "quote": "Read Buildings"
            },
            "credentials": {
                "read": "2026-12-08",
                "from": [
                    "https://developer.jamf.com/jamf-pro/docs/client-credentials",
                    "https://developer.jamf.com/jamf-pro/reference/postoauthtoken",
                    "https://developer.jamf.com/platform-api/reference/move-an-existing-integration-to-the-platform-api-gateway"
                ],
                "quote": "/api/v1/oauth/token"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.jamf_owner_building",
                "detail": "Verify a token and Building read in an owner tenant with Read Buildings. Guided checks accept the manually exchanged token. Hosted exchange, self-hosted addresses and the separate Platform API gateway remain open."
            }
        ]
    }
};
