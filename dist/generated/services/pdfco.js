export default {
    "format": 1,
    "id": "pdfco",
    "name": "PDF.co",
    "reference": {
        "domain": "pdf.co",
        "categories": [
            "documents"
        ],
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://api.pdf.co/v1",
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "x-api-key",
                            "value": "{token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /account/credit/balance",
                    "response_fields": [
                        "remainingCredits"
                    ],
                    "examples": [
                        {
                            "credential": "api_key",
                            "credential_values": {
                                "token": "fixture-token"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://api.pdf.co/v1/account/credit/balance"
                            },
                            "auth_headers": {
                                "x-api-key": "fixture-token"
                            },
                            "response": {
                                "body": {
                                    "remainingCredits": 42
                                },
                                "account": null
                            },
                            "action": "get_credit_balance"
                        }
                    ]
                },
                "actions": [
                    {
                        "name": "get_credit_balance",
                        "request": "GET /account/credit/balance",
                        "summary": "Read the remaining credits for the API key."
                    }
                ]
            }
        },
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "API key",
                "permissions": "Use an API key from the PDF.co dashboard.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API key",
                        "secret": true
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://developer.pdf.co/api/account-balance-info"
                ],
                "quote": "remainingCredits"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.owner_read_receipt",
                "detail": "The documented request and response have shared conformance coverage. An owner-issued credential and a live read receipt are pending."
            }
        ]
    }
};
