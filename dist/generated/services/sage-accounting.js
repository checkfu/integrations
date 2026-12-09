export default {
    "format": 1,
    "id": "sage-accounting",
    "name": "Sage Accounting",
    "reference": {
        "domain": "sage.com",
        "categories": [
            "accounting"
        ],
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://api.accounting.sage.com/v3.1",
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
                    "request": "GET /contact_allocations?items_per_page=1",
                    "response_fields": [
                        "$items",
                        "$total"
                    ],
                    "examples": [
                        {
                            "credential": "access_token",
                            "credential_values": {
                                "token": "fixture-token"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://api.accounting.sage.com/v3.1/contact_allocations?items_per_page=1"
                            },
                            "auth_headers": {
                                "Authorization": "Bearer fixture-token"
                            },
                            "response": {
                                "body": {
                                    "$items": [],
                                    "$total": 0,
                                    "$page": 1
                                },
                                "account": null
                            },
                            "action": "read_first_contact_allocation"
                        }
                    ]
                },
                "actions": [
                    {
                        "name": "read_first_contact_allocation",
                        "request": "GET /contact_allocations?items_per_page=1",
                        "summary": "Read one allocation for the lead business of the Sage Accounting user."
                    }
                ]
            }
        },
        "credentials": {
            "access_token": {
                "type": "secret",
                "label": "Access token",
                "permissions": "Use a Sage Accounting access token with full access in an eligible Sales, Purchases, or Contacts area.",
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
                    "https://developer.sage.com/accounting/apis/sagebusinesscloudaccounting/3.1.0/accounting/groups/payments-and-receipts/tags/contact-allocations/paths/getcontactallocations?tab=A",
                    "https://developer.sage.com/accounting/docs/v1.0.0/guides/learning/authenticating/authentication?tab=A"
                ],
                "quote": "Returns all Contact Allocations"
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
