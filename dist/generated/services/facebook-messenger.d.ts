declare const _default: {
    readonly format: 1;
    readonly id: "facebook-messenger";
    readonly name: "Facebook Messenger";
    readonly surfaces: {
        readonly webhook: {
            readonly setup: "import";
        };
        readonly channel: {
            readonly protocol: "catalog";
            readonly maxReplyCharacters: 2000;
            readonly replyCharacterUnit: "utf16";
        };
    };
    readonly reference: {
        readonly domain: "facebook.com";
        readonly categories: readonly ["messaging"];
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://graph.facebook.com";
                readonly accepts: readonly [{
                    readonly credential: "page_access_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly actions: readonly [{
                    readonly name: "send_message";
                    readonly request: "POST /v27.0/me/messages";
                    readonly summary: "Sends a message from the Page to a person, by the Page-scoped ID they wrote from.";
                    readonly input: {
                        readonly recipient: {
                            readonly type: "object";
                            readonly required: true;
                            readonly description: "Who the message is for: {\"id\": \"<PSID>\"}, the Page-scoped ID of the person.";
                        };
                        readonly messaging_type: {
                            readonly type: "string";
                            readonly required: true;
                            readonly description: "RESPONSE for a response to a received message; the page also names updates and tagged messages.";
                        };
                        readonly message: {
                            readonly type: "object";
                            readonly required: true;
                            readonly description: "The message, such as {\"text\": \"Hello, world!\"}.";
                        };
                    };
                }];
                readonly check: {
                    readonly request: "GET /v27.0/me?fields=id,name";
                    readonly account: "{name}";
                };
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "app_secret";
                }];
                readonly requires: "A Meta app with the Messenger product, subscribed to the Page's messages field (a POST to the Page's subscribed_apps edge with the Page access token), and set to Live to receive notifications for people other than the app's own roles.";
                readonly setup: readonly ["Copy the App Secret of your Meta app from the Meta App Dashboard into the box below and connect.", "In the App Dashboard, go to Products, Messenger, Settings, and enter this address in the Callback URL field: {events_url}", "Enter the same verification token configured on the receiver, then choose Verify and save. The verification token is separate from the App Secret.", "Subscribe the Page to the messages field."];
                readonly handshake: {
                    readonly when: {
                        readonly method: "GET";
                        readonly query: "hub.challenge";
                        readonly token_query: "hub.verify_token";
                        readonly values: {
                            readonly "{query.hub.mode}": "subscribe";
                        };
                    };
                    readonly respond: {
                        readonly status: 200;
                        readonly headers: {
                            readonly "Content-Type": "text/plain";
                        };
                        readonly body: "{query.hub.challenge}";
                    };
                };
                readonly verify: {
                    readonly type: "hmac_sha256";
                    readonly encoding: "hex";
                    readonly header: "X-Hub-Signature-256";
                    readonly header_format: "sha256={signature}";
                    readonly signed_content: "{body}";
                };
                readonly batch: "body.entry.*.messaging";
                readonly type_from_key: {
                    readonly in: "event";
                    readonly keys: readonly ["message", "delivery"];
                };
                readonly event_account: "{event.recipient.id}";
                readonly event_id: "{event.message.mid}";
                readonly occurred_at: {
                    readonly value: "{event.timestamp}";
                    readonly unit: "ms";
                };
                readonly examples: readonly [{
                    readonly name: "Page text message using the Meta sample's signing algorithm";
                    readonly source: "https://github.com/fbsamples/messenger-platform-samples/blob/733430cadefec43d4c402a89821831a59fc26665/messenger-api/messenger-api-and-webhooks/tests/test_webhook_security.py";
                    readonly at: "2026-12-07T00:00:00Z";
                    readonly secret: "fixture-messenger-signing-key";
                    readonly headers: {
                        readonly "X-Hub-Signature-256": "sha256=caef7eda713d2574e7d409614d41bddaf99f2d4a08e5bfefb28412cc7e94a711";
                    };
                    readonly body: "{\"object\":\"page\",\"entry\":[{\"id\":\"13335557779\",\"time\":1796688000000,\"messaging\":[{\"sender\":{\"id\":\"12446668880\"},\"recipient\":{\"id\":\"13335557779\"},\"timestamp\":1796688000000,\"message\":{\"mid\":\"m_fixture_message\",\"text\":\"Hello from the fixture\"}}]}]}";
                    readonly expected: {
                        readonly proof: "signature";
                        readonly event: null;
                        readonly id: null;
                        readonly account: null;
                        readonly events: readonly [{
                            readonly event: "message";
                            readonly id: "m_fixture_message";
                            readonly account: "13335557779";
                        }];
                    };
                }];
                readonly types: readonly [{
                    readonly type: "message";
                    readonly summary: "A person sent the Page a message.";
                }];
                readonly by_hand: true;
            };
            readonly channel: {
                readonly private_conversation_check: {
                    readonly proof: "signature";
                    readonly identity: {
                        readonly id: "id";
                        readonly when: {};
                    };
                    readonly conversation: {
                        readonly path: "/v27.0";
                        readonly append_address: true;
                        readonly query: {
                            readonly fields: "id";
                        };
                        readonly id: "id";
                        readonly when: {};
                    };
                };
                readonly route: "{body.recipient.id}";
                readonly messages: readonly [{
                    readonly event: "message";
                    readonly kind: "direct";
                    readonly space: "{body.sender.id}";
                    readonly id: "{body.message.mid}";
                    readonly sender: "{body.sender.id}";
                    readonly text: "{body.message.text}";
                    readonly skip_if: readonly ["{body.message.is_echo}"];
                }];
                readonly reply: {
                    readonly credential: "page_access_token";
                    readonly request: "POST /v27.0/me/messages";
                    readonly body: {
                        readonly recipient: {
                            readonly id: "{address.space}";
                        };
                        readonly messaging_type: "RESPONSE";
                        readonly message: {
                            readonly text: "{text}";
                        };
                    };
                    readonly id: "{body.message_id}";
                };
            };
        };
        readonly credentials: {
            readonly page_access_token: {
                readonly type: "secret";
                readonly label: "Page access token";
                readonly permissions: "Sends replies as one Facebook Page with pages_messaging. Checking an opted-in person's Page-scoped ID requires Advanced Access to Business Asset User Profile Access. The profile check only requests their ID.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Page access token";
                    readonly secret: true;
                    readonly help: "A Page access token requested from the Page sending the messages, for an app with the pages_messaging permission. Meta's Pages API gets one from /me/accounts once the Page's admin has given your app access. Page access tokens have an expiration time.";
                }];
            };
            readonly app_secret: {
                readonly type: "secret";
                readonly label: "App secret";
                readonly permissions: "Proves a webhook came from Meta. Grants no access to the Page.";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "App secret";
                    readonly secret: true;
                    readonly help: "The App Secret of your Meta app, from the Meta App Dashboard. Meta signs every webhook notification with it.";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developers.facebook.com/documentation/business-messaging/messenger-platform/send-messages", "https://developers.facebook.com/documentation/pages-api/overview", "https://developers.facebook.com/documentation/business-messaging/messenger-platform/webhooks"];
            };
            readonly api: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developers.facebook.com/documentation/business-messaging/messenger-platform/send-messages", "https://developers.facebook.com/docs/graph-api/overview/", "https://developers.facebook.com/docs/graph-api/reference/page/", "https://developers.facebook.com/documentation/facebook-login/guides/access-tokens"];
            };
            readonly events: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developers.facebook.com/documentation/business-messaging/messenger-platform/webhooks", "https://developers.facebook.com/docs/messenger-platform/getting-started/quick-start"];
            };
            readonly channel: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.facebook.com/documentation/business-messaging/messenger-platform/identity/user-profile", "https://ec.europa.eu/competition/mergers/cases1/202242/M_10262_8559915_3054_3.pdf#page=199", "https://developers.facebook.com/documentation/business-messaging/messenger-platform/webhooks", "https://developers.facebook.com/docs/graph-api/webhooks/reference/page/", "https://developers.facebook.com/documentation/business-messaging/messenger-platform/send-messages"];
            };
        };
    };
};
export default _default;
