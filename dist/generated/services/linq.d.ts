declare const _default: {
    readonly format: 1;
    readonly id: "linq";
    readonly name: "Linq";
    readonly surfaces: {
        readonly webhook: {
            readonly setup: "import";
            readonly secretPrefixes: readonly ["whsec_"];
        };
        readonly channel: {
            readonly protocol: "catalog";
            readonly maxReplyCharacters: 10000;
        };
    };
    readonly reference: {
        readonly domain: "linqapp.com";
        readonly categories: readonly ["messaging"];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Linq Partner API token";
                readonly permissions: "The token grants access to the Linq phone numbers and conversations assigned to it and manages the account's webhook subscriptions.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API token";
                    readonly secret: true;
                    readonly help: "Generate a V3 API token under API Overview in the Linq dashboard.";
                }];
            };
            readonly signing_secret: {
                readonly type: "secret";
                readonly label: "Linq webhook signing secret";
                readonly permissions: "Verifies signed callbacks from one webhook subscription.";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "Signing secret";
                    readonly secret: true;
                    readonly help: "Copy the whsec_ signing secret returned when creating the webhook subscription.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://docs.linqapp.com/channel/imessage/api/resources/chats/methods/list_chats/";
                readonly base_url: "https://api.linqapp.com/api/partner/v3";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /chats?limit=1";
                    readonly response_fields: readonly ["chats"];
                };
                readonly actions: readonly [{
                    readonly name: "list_recent_chats";
                    readonly request: "GET /chats?limit=20";
                    readonly summary: "Read one page of the authenticated partner's chats.";
                }];
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "signing_secret";
                }];
                readonly requires: "A Linq Partner account with an API token to manage subscriptions and an active messaging line to receive messages.";
                readonly setup: readonly ["Use this callback URL when creating the subscription from the Linq dashboard or Partner API: {events_url}", "Subscribe to incoming messages and copy the signing secret returned on creation.", "Bind the receiver to the Linq partner ID in the signed event envelope."];
                readonly verify: {
                    readonly type: "standard_webhooks";
                    readonly tolerance_seconds: 300;
                };
                readonly event_type: "{body.event_type}";
                readonly event_id: "{body.event_id}";
                readonly event_account: "{body.partner_id}";
                readonly occurred_at: {
                    readonly value: "{body.created_at}";
                    readonly unit: "iso";
                };
                readonly examples: readonly [{
                    readonly name: "Incoming message envelope signed with Standard Webhooks";
                    readonly source: "https://docs.linqapp.com/channel/imessage/guides/webhooks/";
                    readonly at: "2026-12-07T00:00:00Z";
                    readonly secret: "whsec_CAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAg=";
                    readonly headers: {
                        readonly "webhook-id": "f8041736-d04f-467a-8217-825dbea28d30";
                        readonly "webhook-timestamp": "1796601600";
                        readonly "webhook-signature": "v1,Ln6EWCGeBlzZsmSX7gmPSIOCb696MyMry/Ylm6NpUHw=";
                    };
                    readonly body: "{\"api_version\":\"v3\",\"webhook_version\":\"2026-02-03\",\"event_type\":\"message.received\",\"event_id\":\"f8041736-d04f-467a-8217-825dbea28d30\",\"created_at\":\"2026-12-07T00:00:00.000Z\",\"partner_id\":\"partner_fixture\",\"data\":{\"id\":\"a5639a22-d04c-48a3-9019-a786340fc427\",\"direction\":\"inbound\",\"chat\":{\"id\":\"15fc5a73-aace-49f4-b303-8ee70851eb7e\",\"is_group\":false},\"sender_handle\":{\"id\":\"d9bd6b0b-010f-4ac4-a9d0-8b29f7f5860a\",\"is_me\":false},\"parts\":[{\"type\":\"text\",\"value\":\"Fixture \"},{\"type\":\"media\",\"id\":\"fixture-media\",\"filename\":\"fixture.png\",\"mime_type\":\"image/png\",\"size_bytes\":50,\"url\":\"https://cdn.linqapp.com/attachments/fixture/fixture.png\"},{\"type\":\"text\",\"value\":\"text\"}]}}";
                    readonly expected: {
                        readonly proof: "signature";
                        readonly event: "message.received";
                        readonly id: "f8041736-d04f-467a-8217-825dbea28d30";
                        readonly account: "partner_fixture";
                    };
                }];
                readonly subscribe: {
                    readonly credential: "api_key";
                    readonly request: "POST /webhook-subscriptions";
                    readonly require_events: true;
                    readonly body: {
                        readonly target_url: "{events_url}";
                        readonly subscribed_events: "{types}";
                    };
                    readonly secret: {
                        readonly from_response: "{signing_secret}";
                    };
                    readonly expect: {
                        readonly is_active: true;
                    };
                    readonly id: "{id}";
                    readonly unsubscribe: "DELETE /webhook-subscriptions/{subscription_id}";
                    readonly response_callback_url: "target_url";
                    readonly response_events: "subscribed_events";
                    readonly response_example: {
                        readonly source: "https://docs.linqapp.com/channel/imessage/api/python/resources/webhook_subscriptions/methods/create/";
                        readonly request_url: "https://receiver.example.test/linq";
                        readonly request_events: readonly ["message.received"];
                        readonly request: {
                            readonly method: "POST";
                            readonly url: "https://api.linqapp.com/api/partner/v3/webhook-subscriptions";
                            readonly body: {
                                readonly target_url: "https://receiver.example.test/linq";
                                readonly subscribed_events: readonly ["message.received"];
                            };
                        };
                        readonly cleanup_request: {
                            readonly method: "DELETE";
                            readonly url: "https://api.linqapp.com/api/partner/v3/webhook-subscriptions/webhook-fixture";
                        };
                        readonly body: {
                            readonly id: "webhook-fixture";
                            readonly is_active: true;
                            readonly target_url: "https://receiver.example.test/linq";
                            readonly signing_secret: "whsec_CAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAg=";
                            readonly created_at: "2026-12-07T00:00:00Z";
                            readonly subscribed_events: readonly ["message.received"];
                        };
                    };
                };
                readonly types: readonly [{
                    readonly type: "message.received";
                    readonly summary: "A participant sent a message to one of the partner's lines.";
                }];
            };
            readonly channel: {
                readonly route: "{body.partner_id}";
                readonly signed_conversation: {
                    readonly request: "GET /chats/{address.space}";
                    readonly response_id: "id";
                    readonly response_when: {
                        readonly is_group: false;
                    };
                    readonly retry_seconds: 1800;
                };
                readonly messages: readonly [{
                    readonly event: "message.received";
                    readonly when: {
                        readonly "{body.webhook_version}": "2026-02-03";
                        readonly "{body.data.direction}": "inbound";
                        readonly "{body.data.chat.is_group}": false;
                    };
                    readonly skip_if: readonly ["{body.data.sender_handle.is_me}"];
                    readonly kind: "direct";
                    readonly space: "{body.data.chat.id}";
                    readonly sender: "{body.data.sender_handle.id}";
                    readonly id: "{body.data.id}";
                    readonly text: {
                        readonly items: "body.data.parts";
                        readonly value: "value";
                        readonly when: {
                            readonly type: "text";
                        };
                    };
                }, {
                    readonly event: "message.received";
                    readonly when: {
                        readonly "{body.webhook_version}": "2026-02-03";
                        readonly "{body.data.direction}": "inbound";
                        readonly "{body.data.chat.is_group}": true;
                    };
                    readonly skip_if: readonly ["{body.data.sender_handle.is_me}"];
                    readonly kind: "shared";
                    readonly space: "{body.data.chat.id}";
                    readonly sender: "{body.data.sender_handle.id}";
                    readonly id: "{body.data.id}";
                    readonly text: {
                        readonly items: "body.data.parts";
                        readonly value: "value";
                        readonly when: {
                            readonly type: "text";
                        };
                    };
                }];
                readonly reply: {
                    readonly credential: "api_key";
                    readonly request: "POST /chats/{address.space}/messages";
                    readonly body: {
                        readonly message: {
                            readonly parts: readonly [{
                                readonly type: "text";
                                readonly value: "{text}";
                            }];
                        };
                    };
                    readonly id: "{body.message.id}";
                    readonly error: "{body.error.message}";
                };
            };
        };
        readonly sources: {
            readonly channel: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://docs.linqapp.com/channel/imessage/guides/webhooks/events/", "https://docs.linqapp.com/channel/imessage/api/resources/chats/methods/retrieve/", "https://docs.linqapp.com/channel/imessage/api/typescript/resources/chats/subresources/messages/methods/send/", "https://docs.linqapp.com/channel/imessage/getting-started/key-concepts/"];
                readonly quote: "A message belongs to a chat and is composed of an ordered";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.linqapp.com/channel/imessage/", "https://docs.linqapp.com/channel/imessage/api/resources/chats/methods/list_chats/"];
            };
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.linqapp.com/channel/imessage/getting-started/authentication/", "https://docs.linqapp.com/channel/imessage/guides/webhooks/"];
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.linqapp.com/channel/imessage/guides/webhooks/", "https://docs.linqapp.com/channel/imessage/guides/webhooks/events/", "https://docs.linqapp.com/channel/imessage/guides/messaging/sender-devices/", "https://docs.linqapp.com/channel/imessage/guides/webhooks/subscriptions/", "https://docs.linqapp.com/channel/imessage/api/python/resources/webhook_subscriptions/methods/create/"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "events";
            readonly needs: "events.live_delivery";
            readonly detail: "A live partner account must qualify creating, delivering, and removing a subscription.";
        }, {
            readonly surface: "channel";
            readonly needs: "channel.replies";
            readonly detail: "The package maps signed 2026-02-03 text messages and prepares chat-scoped replies. The private binding plans a credentialed read of the exact chat and checks the private-chat flag in its receipt. Verify live receipt and send with a scoped partner credential for this channel. Older webhook layouts and media remain pending.";
        }];
    };
};
export default _default;
