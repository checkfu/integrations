export default {
    "format": 1,
    "id": "quickbooks",
    "name": "QuickBooks Online",
    "surfaces": {
        "webhook": {
            "setup": "import"
        }
    },
    "reference": {
        "domain": "intuit.com",
        "categories": [
            "accounting"
        ],
        "surfaces": {
            "events": {
                "accepts": [
                    {
                        "credential": "verifier_token"
                    }
                ],
                "requires": "An app in an Intuit developer account. Notifications arrive only for QuickBooks Online companies connected and authorized to the app through OAuth 2.0.",
                "setup": [
                    "Sign in to your Intuit developer account, choose My Hub, then App dashboard, and open the app.",
                    "In the left navigation pane choose Webhooks, then Production for a live app or Development for sandbox and testing.",
                    "Enter this as the Endpoint URL: {events_url}",
                    "Open the Show webhooks dropdown, review the events and operations, and select the ones you want.",
                    "Choose Save. The first notification can take up to five minutes to arrive.",
                    "Copy the Verifier Token shown on the same page into the box below."
                ],
                "verify": {
                    "type": "hmac_sha256",
                    "encoding": "base64",
                    "header": "intuit-signature",
                    "header_format": "{signature}",
                    "signed_content": "{body}"
                },
                "examples": [
                    {
                        "name": "Two CloudEvents signed using the published signature procedure",
                        "source": "https://developer.intuit.com/app/developer/qbo/docs/develop/webhooks/configure-webhooks",
                        "at": "2026-12-07T00:00:00Z",
                        "secret": "fixture-qbo-webhook-token",
                        "headers": {
                            "intuit-signature": "4xkCJcYSn9vrLAGCnMcJnWyyeIPOwqrwUwuVoEMU8GY="
                        },
                        "body": "[{\"specversion\":\"1.0\",\"id\":\"88cd52aa-33b6-4351-9aa4-47572edbd068\",\"source\":\"intuit.fixture\",\"type\":\"qbo.customer.created.v1\",\"datacontenttype\":\"application/json\",\"time\":\"2025-09-10T21:31:25.179Z\",\"intuitentityid\":\"1234\",\"intuitaccountid\":\"310687\",\"data\":{}},{\"specversion\":\"1.0\",\"id\":\"88cd52aa-33b6-4351-9aa4-47572edbd069\",\"source\":\"intuit.fixture\",\"type\":\"qbo.customer.created.v1\",\"datacontenttype\":\"application/json\",\"time\":\"2025-09-10T21:31:25.179Z\",\"intuitentityid\":\"1235\",\"intuitaccountid\":\"310688\",\"data\":{}}]",
                        "expected": {
                            "proof": "signature",
                            "event": null,
                            "id": null,
                            "account": null,
                            "events": [
                                {
                                    "event": "qbo.customer.created.v1",
                                    "id": "88cd52aa-33b6-4351-9aa4-47572edbd068",
                                    "account": "310687"
                                },
                                {
                                    "event": "qbo.customer.created.v1",
                                    "id": "88cd52aa-33b6-4351-9aa4-47572edbd069",
                                    "account": "310688"
                                }
                            ]
                        }
                    }
                ],
                "batch": "body",
                "event_type": "{event.type}",
                "event_id": "{event.id}",
                "event_account": "{event.intuitaccountid}",
                "occurred_at": {
                    "value": "{event.time}",
                    "unit": "iso"
                },
                "by_hand": true,
                "types": [
                    {
                        "type": "qbo.customer.created.v1",
                        "summary": "A customer record was created in a connected QuickBooks company."
                    }
                ]
            }
        },
        "credentials": {
            "verifier_token": {
                "type": "secret",
                "label": "Webhook verifier token",
                "permissions": "Shows that a notification came from Intuit for your app. Grants no access to QuickBooks. Anyone who holds the token can send notifications that are accepted.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Verifier token",
                        "secret": true,
                        "help": "In the Intuit developer account, open the app, choose Webhooks, then Development or Production, and copy the Verifier Token field. Sandbox and live apps have separate tokens."
                    }
                ]
            }
        },
        "sources": {
            "brand": {
                "read": "2026-11-29",
                "from": [
                    "https://quickbooks.intuit.com/",
                    "https://quickbooks.intuit.com/pricing/",
                    "https://www.intuit.com/company/press-room/logos/",
                    "https://www.intuit.com/legal/trademark",
                    "https://digitalasset.intuit.com/render/content/dam/intuit/sa/en_us/quickbooks/brand-design-guidelines/quickbooks-brand-partners-design-guidelines.pdf",
                    "https://developer.intuit.com/app/developer/qbo/docs/get-started",
                    "https://status.quickbooks.intuit.com"
                ]
            },
            "credentials": {
                "read": "2026-11-29",
                "from": [
                    "https://developer.intuit.com/app/developer/qbo/docs/develop/webhooks/configure-webhooks"
                ]
            },
            "events": {
                "read": "2026-11-29",
                "from": [
                    "https://developer.intuit.com/app/developer/qbo/docs/develop/webhooks/configure-webhooks"
                ]
            },
            "api": {
                "read": "2026-11-29",
                "from": [
                    "https://developer.intuit.com/app/developer/qbo/docs/develop/authentication-and-authorization/oauth-2.0"
                ]
            }
        }
    }
};
