export default {
    "format": 1,
    "id": "sage-intacct",
    "name": "Sage Intacct",
    "reference": {
        "domain": "sage.com",
        "categories": [
            "accounting"
        ],
        "settings": [
            {
                "id": "sandbox_key",
                "label": "Sandbox key",
                "placeholder": "10",
                "pattern": "^[0-9]{1,32}$",
                "help": "Use the system-assigned key of an existing Intacct sandbox."
            }
        ],
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://api.intacct.com/ia/api/v1",
                "accepts": [
                    {
                        "credential": "access_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /objects/company-config/sandbox/{sandbox_key}",
                    "response_fields": [
                        "ia::result.key",
                        "ia::meta.totalSuccess"
                    ],
                    "expect": {
                        "ia::meta.totalSuccess": 1
                    },
                    "examples": [
                        {
                            "credential": "access_token",
                            "settings": {
                                "sandbox_key": "10"
                            },
                            "credential_values": {
                                "token": "fixture-token"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://api.intacct.com/ia/api/v1/objects/company-config/sandbox/10"
                            },
                            "auth_headers": {
                                "Authorization": "Bearer fixture-token"
                            },
                            "response": {
                                "body": {
                                    "ia::result": {
                                        "key": "10",
                                        "name": "example-sandbox",
                                        "state": "ready"
                                    },
                                    "ia::meta": {
                                        "totalCount": 1,
                                        "totalSuccess": 1,
                                        "totalError": 0
                                    }
                                },
                                "account": null
                            },
                            "action": "get_sandbox"
                        }
                    ]
                },
                "actions": [
                    {
                        "name": "get_sandbox",
                        "request": "GET /objects/company-config/sandbox/{sandbox_key}",
                        "summary": "Read the status and details of the configured Intacct sandbox."
                    }
                ]
            }
        },
        "credentials": {
            "access_token": {
                "type": "secret",
                "label": "Access token",
                "permissions": "Use a Sage Intacct REST access token and a web services developer license with access to the configured sandbox.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Access token",
                        "secret": true
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://developer.sage.com/intacct/apis/intacct/1/intacct-openapi/groups/company-configuration/tags/company_configuration_sandboxes/paths/get-company-config-sandbox-key",
                    "https://developer.sage.com/intacct"
                ],
                "quote": "Get a sandbox"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.owner_read_receipt",
                "detail": "The documented request and response pass shared conformance. A live receipt requires an owner-issued credential."
            }
        ]
    }
};
