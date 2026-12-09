declare const _default: {
    readonly format: 1;
    readonly id: "twilio";
    readonly name: "Twilio";
    readonly surfaces: {
        readonly webhook: {
            readonly setup: "import";
        };
    };
    readonly reference: {
        readonly domain: "twilio.com";
        readonly categories: readonly ["communications"];
        readonly surfaces: {
            readonly api: {
                readonly type: "openapi";
                readonly description: "https://raw.githubusercontent.com/twilio/twilio-oai/main/spec/json/twilio_api_v2010.json";
                readonly document_operations: readonly ["ListAvailablePhoneNumberCountry"];
                readonly base_url: "https://api.twilio.com";
                readonly body: "form";
                readonly accepts: readonly [{
                    readonly credential: "basic";
                    readonly send: {
                        readonly basic: {
                            readonly username: "{sid}";
                            readonly password: "{secret}";
                        };
                    };
                }];
                readonly check: {
                    readonly request: "GET /2010-04-01/Accounts.json";
                };
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "auth_token";
                }];
                readonly requires: "A Twilio phone number (or Messaging Service) that can receive messages.";
                readonly setup: readonly ["Use the account's Primary Auth Token from the Twilio Console dashboard to verify the default form signature.", "Register the exact HTTPS callback address ({events_url}) for a form POST and supply that address to the verifier.", "This verifier returns canonical signature proof only. Twilio also documents shared keys and the JSON bodySHA256 variant, which require separate verification."];
                readonly body: "form";
                readonly by_hand: true;
                readonly verify: {
                    readonly type: "hmac_sha1";
                    readonly encoding: "base64";
                    readonly header: "X-Twilio-Signature";
                    readonly header_format: "{signature}";
                    readonly signed_content: "{url}{form_sorted}";
                    readonly reject_url_query_parameter: "bodySHA256";
                };
            };
            readonly channel: {
                readonly form_message_lookup: {
                    readonly transport: {
                        readonly setup: {
                            readonly account_label: "Account SID";
                            readonly secret_label: "Primary Auth Token";
                        };
                        readonly installation: {
                            readonly request: "GET /2010-04-01/Accounts/{account}/IncomingPhoneNumbers.json";
                            readonly recipient_parameter: "PhoneNumber";
                            readonly items: "incoming_phone_numbers";
                            readonly next: "next_page_uri";
                            readonly account: "account_sid";
                            readonly recipient: "phone_number";
                            readonly when: {
                                readonly "capabilities.sms": true;
                            };
                        };
                        readonly acknowledge: {
                            readonly content_type: "text/xml";
                            readonly body: "<Response></Response>";
                        };
                        readonly reply_max_characters: 1600;
                    };
                    readonly request: "GET /2010-04-01/Accounts/{account}/Messages/{resource_id}.json";
                    readonly credential: "basic";
                    readonly form_id: "MessageSid";
                    readonly id_pattern: "^(SM|MM)[0-9a-fA-F]{32}$";
                    readonly account_pattern: "^AC[0-9a-fA-F]{32}$";
                    readonly address_pattern: "^\\+[1-9][0-9]{1,14}$";
                    readonly response: {
                        readonly id: "sid";
                        readonly account: "account_sid";
                        readonly recipient: "to";
                        readonly sender: "from";
                        readonly text: "body";
                        readonly occurred_at: "date_created";
                        readonly timestamp_format: "rfc2822_utc";
                        readonly when: {
                            readonly direction: "inbound";
                        };
                    };
                };
                readonly route: "{body.To}";
                readonly messages: readonly [{
                    readonly event: "incoming_message";
                    readonly kind: "direct";
                    readonly space: "{body.From}";
                    readonly id: "{body.MessageSid}";
                    readonly sender: "{body.From}";
                    readonly text: "{body.Body}";
                    readonly respond: {
                        readonly status: 200;
                        readonly headers: {
                            readonly "content-type": "text/xml";
                        };
                        readonly body: "<Response></Response>";
                    };
                }];
                readonly reply: {
                    readonly credential: "basic";
                    readonly request: "POST /2010-04-01/Accounts/{account}/Messages.json";
                    readonly body: {
                        readonly To: "{address.space}";
                        readonly From: "{address.route}";
                        readonly Body: "{text}";
                    };
                    readonly id: "{body.sid}";
                };
            };
        };
        readonly settings: readonly [{
            readonly id: "account_sid";
            readonly label: "Account SID";
            readonly pattern: "^AC[0-9a-fA-F]{32}$";
            readonly placeholder: "AC00000000000000000000000000000000";
            readonly help: "Your account's SID, on the Twilio Console dashboard. Replies are sent as messages of this account.";
        }];
        readonly credentials: {
            readonly basic: {
                readonly type: "secret";
                readonly label: "Account SID and Auth Token, or API key SID and secret";
                readonly permissions: "With the Account SID and Auth Token, everything the account can do, including its sub-accounts and the account's phone numbers, messages and calls. An API key can do what its type allows (Twilio's page names a Main key for account management); Twilio advises API keys for applications and the Auth Token only where a guide asks for it.";
                readonly fields: readonly [{
                    readonly id: "sid";
                    readonly label: "Account SID or API key SID";
                    readonly placeholder: "AC... or SK...";
                    readonly help: "Find the Account SID and Auth Token on the Twilio Console dashboard, or create an API key in the Console and use its SID here and its secret below.";
                }, {
                    readonly id: "secret";
                    readonly label: "Auth Token or API key secret";
                    readonly secret: true;
                    readonly help: "The account's Auth Token, or the secret of the API key whose SID is above. Twilio shows an API key's secret only once, when the key is created.";
                }];
            };
            readonly auth_token: {
                readonly type: "secret";
                readonly label: "Primary Auth Token for incoming form webhooks";
                readonly permissions: "Verifies the default Auth Token signature over the callback URL and canonical form parameters. The same account token can also authorize Twilio API requests.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Auth Token";
                    readonly secret: true;
                    readonly help: "The account's Primary Auth Token, from the Twilio Console dashboard.";
                }];
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://www.twilio.com/en-us/legal/trademark", "https://www.twilio.com/docs", "https://www.twilio.com/en-us/pricing", "https://www.twilio.com/en-us/changelog"];
            };
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://www.twilio.com/docs/usage/requests-to-twilio"];
            };
            readonly api: {
                readonly read: "2026-12-09";
                readonly from: readonly ["https://raw.githubusercontent.com/twilio/twilio-oai/main/spec/json/twilio_api_v2010.json", "https://raw.githubusercontent.com/twilio/twilio-oai/main/spec/json/twilio_verify_v2.json", "https://raw.githubusercontent.com/twilio/twilio-oai/main/spec/json/twilio_messaging_v1.json", "https://raw.githubusercontent.com/twilio/twilio-oai/main/spec/json/twilio_conversations_v1.json", "https://www.twilio.com/docs/usage/requests-to-twilio", "https://www.twilio.com/docs/phone-numbers/api/availablephonenumber-resource"];
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://www.twilio.com/docs/usage/webhooks/webhooks-security", "https://www.twilio.com/docs/usage/security#explore-the-algorithm-yourself", "https://www.twilio.com/docs/messaging/guides/webhook-request", "https://raw.githubusercontent.com/twilio/twilio-node/17e899f6229802e04aafcfc0be9426430479abe7/src/webhooks/webhooks.ts", "https://raw.githubusercontent.com/twilio/twilio-python/main/twilio/request_validator.py", "https://raw.githubusercontent.com/twilio/twilio-oai/main/spec/json/twilio_api_v2010.json"];
                readonly quote: "If you decode or re-encode the URL, signature validation fails.";
            };
            readonly channel: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://www.twilio.com/docs/messaging/guides/webhook-request", "https://www.twilio.com/docs/usage/webhooks/messaging-webhooks", "https://www.twilio.com/docs/messaging/twiml", "https://www.twilio.com/docs/messaging/api/message-resource#fetch-a-message-resource", "https://help.twilio.com/articles/46569585455003", "https://www.twilio.com/docs/phone-numbers/api/incomingphonenumber-resource"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "events";
            readonly needs: "events.twilio_owner_delivery_and_variants";
            readonly detail: "The published form signature example verifies offline. Form concatenation is ambiguous, so the verifier exposes no payload, event, or delivery ID. Shared keys, JSON bodySHA256, repeated form fields, and an owner-authorized delivery remain unqualified.";
        }, {
            readonly surface: "channel";
            readonly needs: "channel.twilio_message_admission";
            readonly detail: "The checked SMS setup uses an owned receiving number, one configured E.164 sender, and the message API. Production tenant delivery and additional sender formats remain to be qualified.";
        }];
    };
};
export default _default;
