export default {
    "format": 1,
    "id": "mailchimp-transactional",
    "name": "Mailchimp Transactional",
    "reference": {
        "domain": "mandrillapp.com",
        "categories": [
            "email"
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Mailchimp Transactional API key",
                "permissions": "Use a Transactional API key that can validate itself through the ping endpoint.",
                "fields": [
                    {
                        "id": "key",
                        "label": "API key",
                        "secret": true,
                        "help": "Create a key in the Transactional app under Settings, then SMTP & API Info."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://mailchimp.com/developer/transactional/api/users/ping-2/",
                "base_url": "https://mandrillapp.com/api/1.4",
                "accepts": [
                    {
                        "credential": "api_key"
                    }
                ],
                "check": {
                    "body_credential": {
                        "credential": "api_key",
                        "field": "key"
                    },
                    "examples": [
                        {
                            "credential": "api_key",
                            "credential_values": {
                                "key": "fixture-token"
                            },
                            "request": {
                                "method": "POST",
                                "url": "https://mandrillapp.com/api/1.4/users/ping2",
                                "headers": {
                                    "Content-Type": "application/json"
                                },
                                "body": {
                                    "key": "fixture-token"
                                }
                            },
                            "auth_headers": {},
                            "response": {
                                "body": {
                                    "PING": "PONG!"
                                },
                                "account": null
                            }
                        }
                    ],
                    "request": "POST /users/ping2",
                    "expect": {
                        "PING": "PONG!"
                    }
                }
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://mailchimp.com/developer/transactional/docs/fundamentals/",
                    "https://mailchimp.com/developer/transactional/api/users/ping-2"
                ],
                "quote": "Validate an API key and respond to a ping"
            },
            "credentials": {
                "read": "2026-12-08",
                "from": [
                    "https://mailchimp.com/developer/transactional/docs/fundamentals/",
                    "https://mailchimp.com/developer/transactional/guides/quick-start"
                ],
                "quote": "include a key parameter in the JSON body"
            },
            "events": {
                "read": "2026-12-08",
                "from": [
                    "https://mailchimp.com/developer/transactional/docs/webhooks/",
                    "https://mailchimp.com/developer/transactional/docs/authentication-delivery/",
                    "https://mailchimp.com/developer/transactional/api/webhooks/add/",
                    "https://mailchimp.com/developer/transactional/api/webhooks/delete/"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.mailchimp_transactional_owner_key_receipt",
                "detail": "POST /api/1.4/users/ping2 on mandrillapp.com returns the fixed PING:PONG! JSON receipt for a valid API key. The key is sent inside the JSON body. A receipt with an owner-issued key remains to be verified."
            },
            {
                "surface": "events",
                "needs": "events.mailchimp_transactional_signed_form_and_lifecycle",
                "detail": "The transactional sender includes X-Mandrill-Signature, a base64 HMAC-SHA1 of the exact registered URL followed by sorted POST field names and their values. Qualify the callback-URL and encoded form semantics with a signed vendor fixture before enabling deliveries. Managed registration and deletion use the same body credential as the REST API, and a create receipt returns the signing key."
            }
        ]
    }
};
