export default {
    "format": 1,
    "id": "twilio",
    "name": "Twilio",
    "reference": {
        "domain": "twilio.com",
        "categories": [
            "communications"
        ],
        "surfaces": {
            "api": {
                "type": "openapi",
                "description": "https://raw.githubusercontent.com/twilio/twilio-oai/main/spec/json/twilio_api_v2010.json",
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
                    "Copy the account's Auth Token from the Twilio Console dashboard into the box below and connect.",
                    "Set this address, with HTTP POST, as the webhook Twilio calls when a message comes in to your number: {events_url}",
                    "Twilio's page says \"Shared keys are the preferred way to sign webhooks in production\", but only webhooks signed with the Auth Token are checked here. A webhook Twilio signs with a shared key is refused, so leave the number's webhooks on the default signing."
                ],
                "body": "form",
                "by_hand": true,
                "verify": {
                    "type": "hmac_sha1",
                    "encoding": "base64",
                    "header": "X-Twilio-Signature",
                    "header_format": "{signature}",
                    "signed_content": "{url}{form_sorted}"
                },
                "event_type": "incoming_message",
                "event_id": "{body.MessageSid}",
                "types": [
                    {
                        "type": "incoming_message",
                        "summary": "A message sent to one of the account's numbers."
                    }
                ]
            },
            "channel": {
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
                    "request": "POST /2010-04-01/Accounts/{settings.account_sid}/Messages.json",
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
                "label": "Auth Token, for incoming webhooks",
                "permissions": "Proves a webhook came from Twilio, which signs each one with the account's Auth Token. Held only to check those signatures; requests to Twilio use the credential above.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Auth Token",
                        "secret": true,
                        "help": "The account's Auth Token, from the Twilio Console dashboard."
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
                "read": "2026-11-29",
                "from": [
                    "https://raw.githubusercontent.com/twilio/twilio-oai/main/spec/json/twilio_api_v2010.json",
                    "https://raw.githubusercontent.com/twilio/twilio-oai/main/spec/json/twilio_verify_v2.json",
                    "https://raw.githubusercontent.com/twilio/twilio-oai/main/spec/json/twilio_messaging_v1.json",
                    "https://raw.githubusercontent.com/twilio/twilio-oai/main/spec/json/twilio_conversations_v1.json",
                    "https://www.twilio.com/docs/usage/requests-to-twilio"
                ]
            },
            "events": {
                "read": "2026-11-29",
                "from": [
                    "https://www.twilio.com/docs/usage/webhooks/webhooks-security",
                    "https://www.twilio.com/docs/messaging/guides/webhook-request",
                    "https://raw.githubusercontent.com/twilio/twilio-python/main/twilio/request_validator.py",
                    "https://raw.githubusercontent.com/twilio/twilio-oai/main/spec/json/twilio_api_v2010.json"
                ]
            },
            "channel": {
                "read": "2026-11-29",
                "from": [
                    "https://www.twilio.com/docs/messaging/guides/webhook-request",
                    "https://www.twilio.com/docs/usage/webhooks/messaging-webhooks",
                    "https://www.twilio.com/docs/messaging/twiml",
                    "https://www.twilio.com/docs/messaging/api/message-resource"
                ]
            }
        }
    }
};
