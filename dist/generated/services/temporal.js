export default {
    "format": 1,
    "id": "temporal",
    "name": "Temporal",
    "reference": {
        "domain": "temporal.io",
        "categories": [
            "infrastructure"
        ],
        "settings": [
            {
                "id": "namespace",
                "label": "Temporal Cloud namespace ID",
                "placeholder": "example.account",
                "pattern": "^[a-z0-9][a-z0-9-]{0,62}\\.[a-z0-9][a-z0-9-]{0,62}$",
                "help": "Copy the full namespace ID including the account suffix from Temporal Cloud."
            }
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Temporal Cloud API key",
                "permissions": "Use a user or service account key with read access to the selected namespace.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Cloud API key",
                        "secret": true
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://docs.temporal.io/cloud/namespaces",
                "base_url": "https://saas-api.tmprl.cloud",
                "headers": {
                    "Accept": "application/json",
                    "temporal-cloud-api-version": "v0.27.0"
                },
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "examples": [
                        {
                            "credential": "api_key",
                            "settings": {
                                "namespace": "example.account"
                            },
                            "credential_values": {
                                "token": "fixture"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://saas-api.tmprl.cloud/cloud/namespaces/example.account",
                                "headers": {
                                    "temporal-cloud-api-version": "v0.27.0"
                                }
                            },
                            "auth_headers": {
                                "Authorization": "Bearer fixture"
                            },
                            "response": {
                                "body": {
                                    "namespace": {
                                        "namespace": "example.account",
                                        "state": "Active"
                                    }
                                },
                                "account": "example.account"
                            },
                            "action": "get_namespace"
                        }
                    ],
                    "request": "GET /cloud/namespaces/{namespace}",
                    "account": "{namespace.namespace}"
                },
                "actions": [
                    {
                        "name": "get_namespace",
                        "request": "GET /cloud/namespaces/{namespace}",
                        "response_media_type": "application/json",
                        "summary": "Read metadata for the owner-selected Temporal Cloud namespace."
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.temporal.io/ops",
                    "https://docs.temporal.io/cloud/namespaces",
                    "https://github.com/temporalio/cloud-api/blob/v0.27.0/temporal/api/cloud/cloudservice/v1/service.proto",
                    "https://github.com/temporalio/cloud-api/blob/v0.27.0/temporal/api/cloud/cloudservice/v1/request_response.proto",
                    "https://github.com/temporalio/cloud-api/blob/v0.27.0/temporal/api/cloud/namespace/v1/message.proto",
                    "https://github.com/temporalio/cloud-api/releases/tag/v0.27.0"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.temporal_owner_namespace_receipt",
                "detail": "Verify the namespace response using an authorized read-only Cloud credential."
            }
        ]
    }
};
