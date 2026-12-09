export default {
    "format": 1,
    "id": "plaid",
    "name": "Plaid",
    "reference": {
        "domain": "plaid.com",
        "categories": [
            "payments"
        ],
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://production.plaid.com",
                "accepts": [
                    {
                        "credential": "client",
                        "send": {
                            "header": "PLAID-SECRET",
                            "value": "{secret}",
                            "headers": {
                                "PLAID-CLIENT-ID": "{client_id}"
                            }
                        }
                    }
                ],
                "check": {
                    "request": "POST /institutions/get",
                    "body": {
                        "count": 1,
                        "offset": 0,
                        "country_codes": [
                            "US"
                        ]
                    },
                    "response_fields": [
                        "institutions",
                        "request_id",
                        "total"
                    ],
                    "examples": [
                        {
                            "credential": "client",
                            "setup_credentials": [],
                            "credential_values": {
                                "client_id": "fixture-client-id",
                                "secret": "fixture-secret"
                            },
                            "request": {
                                "method": "POST",
                                "url": "https://production.plaid.com/institutions/get",
                                "headers": {
                                    "Content-Type": "application/json"
                                },
                                "body": {
                                    "count": 1,
                                    "offset": 0,
                                    "country_codes": [
                                        "US"
                                    ]
                                }
                            },
                            "auth_headers": {
                                "PLAID-CLIENT-ID": "fixture-client-id",
                                "PLAID-SECRET": "fixture-secret"
                            },
                            "response": {
                                "body": {
                                    "institutions": [],
                                    "request_id": "fixture-receipt",
                                    "total": 0
                                },
                                "account": null
                            },
                            "denied_status": 400,
                            "refused_responses": [
                                {
                                    "error_type": "INVALID_INPUT",
                                    "error_code": "INVALID_API_KEYS",
                                    "request_id": "fixture-error"
                                }
                            ]
                        }
                    ]
                }
            }
        },
        "credentials": {
            "client": {
                "type": "secret",
                "label": "Plaid Production credentials",
                "permissions": "Use the client ID and secret from the same Plaid Production application.",
                "fields": [
                    {
                        "id": "client_id",
                        "label": "Client ID",
                        "secret": false
                    },
                    {
                        "id": "secret",
                        "label": "Client secret",
                        "secret": true
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://plaid.com/docs/api/institutions/#institutionsget",
                    "https://plaid.com/docs/errors/invalid-input/#invalid_api_keys"
                ],
                "quote": "PLAID-CLIENT-ID"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.multi_field_setup",
                "detail": "The shared package builds the credential headers. Guided setup for the ID and secret pair is pending."
            },
            {
                "surface": "api",
                "needs": "api.owner_read_receipt",
                "detail": "The shared fixture verifies the documented request and response. A live receipt requires an owner-issued credential."
            }
        ]
    }
};
