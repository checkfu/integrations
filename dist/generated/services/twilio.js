export default {
    "format": 1,
    "id": "twilio",
    "name": "Twilio",
    "surfaces": {
        "webhook": {
            "setup": "import"
        }
    },
    "reference": {
        "domain": "twilio.com",
        "categories": [
            "communications"
        ],
        "surfaces": {
            "api": {
                "type": "openapi",
                "description": "https://raw.githubusercontent.com/twilio/twilio-oai/main/spec/json/twilio_api_v2010.json",
                "document_operations": [
                    "ListAvailablePhoneNumberCountry"
                ],
                "base_url": "https://api.twilio.com",
                "body": "form",
                "accepts": [
                    {
                        "credential": "basic",
                        "send": {
                            "basic": {
                                "username": "{sid}",
                                "password": "{secret}"
                            }
                        }
                    }
                ],
                "check": {
                    "request": "GET /2010-04-01/Accounts.json"
                }
            },
            "events": {
                "accepts": [
                    {
                        "credential": "auth_token"
                    }
                ],
                "requires": "A Twilio phone number (or Messaging Service) that can receive messages.",
                "setup": [
                    "Use the account's Primary Auth Token from the Twilio Console dashboard to verify the default form signature.",
                    "Register the exact HTTPS callback address ({events_url}) for a form POST and supply that address to the verifier.",
                    "This verifier returns canonical signature proof only. Twilio also documents shared keys and the JSON bodySHA256 variant, which require separate verification."
                ],
                "body": "form",
                "by_hand": true,
                "verify": {
                    "type": "hmac_sha1",
                    "encoding": "base64",
                    "header": "X-Twilio-Signature",
                    "header_format": "{signature}",
                    "signed_content": "{url}{form_sorted}",
                    "reject_url_query_parameter": "bodySHA256"
                }
            },
            "channel": {
                "form_message_lookup": {
                    "transport": {
                        "setup": {
                            "account_label": "Account SID",
                            "secret_label": "Primary Auth Token"
                        },
                        "installation": {
                            "request": "GET /2010-04-01/Accounts/{account}/IncomingPhoneNumbers.json",
                            "recipient_parameter": "PhoneNumber",
                            "items": "incoming_phone_numbers",
                            "next": "next_page_uri",
                            "account": "account_sid",
                            "recipient": "phone_number",
                            "when": {
                                "capabilities.sms": true
                            }
                        },
                        "acknowledge": {
                            "content_type": "text/xml",
                            "body": "<Response></Response>"
                        },
                        "reply_max_characters": 1600
                    },
                    "request": "GET /2010-04-01/Accounts/{account}/Messages/{resource_id}.json",
                    "credential": "basic",
                    "form_id": "MessageSid",
                    "id_pattern": "^(SM|MM)[0-9a-fA-F]{32}$",
                    "account_pattern": "^AC[0-9a-fA-F]{32}$",
                    "address_pattern": "^\\+[1-9][0-9]{1,14}$",
                    "response": {
                        "id": "sid",
                        "account": "account_sid",
                        "recipient": "to",
                        "sender": "from",
                        "text": "body",
                        "occurred_at": "date_created",
                        "timestamp_format": "rfc2822_utc",
                        "when": {
                            "direction": "inbound"
                        }
                    }
                },
                "route": "{body.To}",
                "messages": [
                    {
                        "event": "incoming_message",
                        "kind": "direct",
                        "space": "{body.From}",
                        "id": "{body.MessageSid}",
                        "sender": "{body.From}",
                        "text": "{body.Body}",
                        "respond": {
                            "status": 200,
                            "headers": {
                                "content-type": "text/xml"
                            },
                            "body": "<Response></Response>"
                        }
                    }
                ],
                "reply": {
                    "credential": "basic",
                    "request": "POST /2010-04-01/Accounts/{account}/Messages.json",
                    "body": {
                        "To": "{address.space}",
                        "From": "{address.route}",
                        "Body": "{text}"
                    },
                    "id": "{body.sid}"
                }
            }
        },
        "settings": [
            {
                "id": "account_sid",
                "label": "Account SID",
                "pattern": "^AC[0-9a-fA-F]{32}$",
                "placeholder": "AC00000000000000000000000000000000",
                "help": "Your account's SID, on the Twilio Console dashboard. Replies are sent as messages of this account."
            }
        ],
        "credentials": {
            "basic": {
                "type": "secret",
                "label": "Account SID and Auth Token, or API key SID and secret",
                "permissions": "With the Account SID and Auth Token, everything the account can do, including its sub-accounts and the account's phone numbers, messages and calls. An API key can do what its type allows (Twilio's page names a Main key for account management); Twilio advises API keys for applications and the Auth Token only where a guide asks for it.",
                "fields": [
                    {
                        "id": "sid",
                        "label": "Account SID or API key SID",
                        "placeholder": "AC... or SK...",
                        "help": "Find the Account SID and Auth Token on the Twilio Console dashboard, or create an API key in the Console and use its SID here and its secret below."
                    },
                    {
                        "id": "secret",
                        "label": "Auth Token or API key secret",
                        "secret": true,
                        "help": "The account's Auth Token, or the secret of the API key whose SID is above. Twilio shows an API key's secret only once, when the key is created."
                    }
                ]
            },
            "auth_token": {
                "type": "secret",
                "label": "Primary Auth Token for incoming form webhooks",
                "permissions": "Verifies the default Auth Token signature over the callback URL and canonical form parameters. The same account token can also authorize Twilio API requests.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Auth Token",
                        "secret": true,
                        "help": "The account's Primary Auth Token, from the Twilio Console dashboard."
                    }
                ]
            }
        },
        "sources": {
            "brand": {
                "read": "2026-11-29",
                "from": [
                    "https://www.twilio.com/en-us/legal/trademark",
                    "https://www.twilio.com/docs",
                    "https://www.twilio.com/en-us/pricing",
                    "https://www.twilio.com/en-us/changelog"
                ]
            },
            "credentials": {
                "read": "2026-11-29",
                "from": [
                    "https://www.twilio.com/docs/usage/requests-to-twilio"
                ]
            },
            "api": {
                "read": "2026-12-09",
                "from": [
                    "https://raw.githubusercontent.com/twilio/twilio-oai/main/spec/json/twilio_api_v2010.json",
                    "https://raw.githubusercontent.com/twilio/twilio-oai/main/spec/json/twilio_verify_v2.json",
                    "https://raw.githubusercontent.com/twilio/twilio-oai/main/spec/json/twilio_messaging_v1.json",
                    "https://raw.githubusercontent.com/twilio/twilio-oai/main/spec/json/twilio_conversations_v1.json",
                    "https://www.twilio.com/docs/usage/requests-to-twilio",
                    "https://www.twilio.com/docs/phone-numbers/api/availablephonenumber-resource"
                ]
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://www.twilio.com/docs/usage/webhooks/webhooks-security",
                    "https://www.twilio.com/docs/usage/security#explore-the-algorithm-yourself",
                    "https://www.twilio.com/docs/messaging/guides/webhook-request",
                    "https://raw.githubusercontent.com/twilio/twilio-node/17e899f6229802e04aafcfc0be9426430479abe7/src/webhooks/webhooks.ts",
                    "https://raw.githubusercontent.com/twilio/twilio-python/main/twilio/request_validator.py",
                    "https://raw.githubusercontent.com/twilio/twilio-oai/main/spec/json/twilio_api_v2010.json"
                ],
                "quote": "If you decode or re-encode the URL, signature validation fails."
            },
            "channel": {
                "read": "2026-11-29",
                "from": [
                    "https://www.twilio.com/docs/messaging/guides/webhook-request",
                    "https://www.twilio.com/docs/usage/webhooks/messaging-webhooks",
                    "https://www.twilio.com/docs/messaging/twiml",
                    "https://www.twilio.com/docs/messaging/api/message-resource#fetch-a-message-resource",
                    "https://help.twilio.com/articles/46569585455003",
                    "https://www.twilio.com/docs/phone-numbers/api/incomingphonenumber-resource"
                ]
            }
        },
        "gaps": [
            {
                "surface": "events",
                "needs": "events.twilio_owner_delivery_and_variants",
                "detail": "The published form signature example verifies offline. Form concatenation is ambiguous, so the verifier exposes no payload, event, or delivery ID. Shared keys, JSON bodySHA256, repeated form fields, and an owner-authorized delivery remain unqualified."
            },
            {
                "surface": "channel",
                "needs": "channel.twilio_message_admission",
                "detail": "The checked SMS setup uses an owned receiving number, one configured E.164 sender, and the message API. Production tenant delivery and additional sender formats remain to be qualified."
            }
        ]
    }
};
