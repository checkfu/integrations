declare const _default: {
    readonly format: 1;
    readonly id: "whatsapp";
    readonly name: "WhatsApp";
    readonly surfaces: {
        readonly webhook: {
            readonly setup: "import";
        };
        readonly channel: {
            readonly protocol: "catalog";
            readonly maxReplyCharacters: 4096;
        };
    };
    readonly reference: {
        readonly domain: "whatsapp.com";
        readonly categories: readonly ["messaging"];
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://graph.facebook.com";
                readonly accepts: readonly [{
                    readonly credential: "access_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly actions: readonly [{
                    readonly name: "get_phone_number";
                    readonly request: "GET /v27.0/{phone_number_id}";
                    readonly summary: "Gets the business phone number's display number, verified name and quality rating.";
                }];
                readonly check: {
                    readonly request: "GET /v27.0/{phone_number_id}";
                    readonly account: "{verified_name} ({display_phone_number})";
                };
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "app_secret";
                }];
                readonly requires: "A Meta app with the WhatsApp product, an HTTPS endpoint with a valid TLS certificate (Meta does not support self-signed ones), and, for the messages field, the whatsapp_business_messaging permission. Each Meta app can have one endpoint.";
                readonly setup: readonly ["Copy the App Secret of your Meta app from the Meta App Dashboard into the box below and connect.", "In the App Dashboard, open WhatsApp, Configuration, and enter this address as the Callback URL: {events_url}", "Enter the same verification token configured on the receiver, then choose Verify and save. The verification token is separate from the App Secret.", "Under Webhook fields, subscribe to messages, which carries incoming messages and the statuses of outgoing ones."];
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
                readonly by_hand: true;
                readonly verify: {
                    readonly type: "hmac_sha256";
                    readonly encoding: "hex";
                    readonly header: "X-Hub-Signature-256";
                    readonly header_format: "sha256={signature}";
                    readonly signed_content: "{body}";
                };
                readonly batch: "body.entry.*.changes";
                readonly event_type: "{event.field}";
                readonly event_account: "{event.value.metadata.phone_number_id}";
                readonly examples: readonly [{
                    readonly name: "Synthetic text payload signed with the documented WhatsApp app-secret formula";
                    readonly source: "https://developers.facebook.com/documentation/business-messaging/whatsapp/webhooks/create-webhook-endpoint#validation";
                    readonly secret: "fixture-whatsapp-app-key";
                    readonly at: "2026-12-07T00:00:00Z";
                    readonly headers: {
                        readonly "X-Hub-Signature-256": "sha256=08d9975081ebcf7095b07dad6f5548cb176bc12045597451d9493f66c2feb2b7";
                    };
                    readonly body: "{\"object\":\"whatsapp_business_account\",\"entry\":[{\"id\":\"100000000000000\",\"changes\":[{\"field\":\"messages\",\"value\":{\"messaging_product\":\"whatsapp\",\"metadata\":{\"phone_number_id\":\"106540352242922\"},\"messages\":[{\"from_user_id\":\"US.13491208655302741918\",\"id\":\"wamid.fixture-text\",\"timestamp\":\"1796688000\",\"type\":\"text\",\"text\":{\"body\":\"Is the sample in stock?\"}}]}}]}]}";
                    readonly expected: {
                        readonly proof: "signature";
                        readonly event: null;
                        readonly id: null;
                        readonly account: null;
                        readonly events: readonly [{
                            readonly event: "messages";
                            readonly id: null;
                            readonly account: "106540352242922";
                        }];
                    };
                }];
                readonly types: readonly [{
                    readonly type: "account_alerts";
                    readonly summary: "Messaging limit, business profile and Official Business Account status changes.";
                }, {
                    readonly type: "account_review_update";
                    readonly summary: "Policy review results for a WhatsApp account.";
                }, {
                    readonly type: "account_update";
                    readonly summary: "Verification, rate eligibility, primary location, policy or terms violations, offboarding, reconnection and deletion changes.";
                }, {
                    readonly type: "automatic_events";
                    readonly summary: "Detected purchase or lead events from Click to WhatsApp ad chats, if opted in.";
                }, {
                    readonly type: "business_capability_update";
                    readonly summary: "Hierarchy or portfolio capability changes such as messaging and phone number limits.";
                }, {
                    readonly type: "calls";
                    readonly summary: "User-initiated and business-initiated call events.";
                }, {
                    readonly type: "history";
                    readonly summary: "Chat history sync for customers onboarded by a solution provider.";
                }, {
                    readonly type: "message_template_components_update";
                    readonly summary: "Changes to template components.";
                }, {
                    readonly type: "message_template_quality_update";
                    readonly summary: "Changes to template quality scores.";
                }, {
                    readonly type: "message_template_status_update";
                    readonly summary: "Changes to template status.";
                }, {
                    readonly type: "messages";
                    readonly summary: "Incoming messages and the statuses of outgoing messages.";
                }, {
                    readonly type: "partner_solutions";
                    readonly summary: "Multi-Partner Solution status changes.";
                }, {
                    readonly type: "payment_configuration_update";
                    readonly summary: "Payment configuration changes for the Payments API in India and Brazil.";
                }, {
                    readonly type: "phone_number_name_update";
                    readonly summary: "Display name verification outcomes.";
                }, {
                    readonly type: "phone_number_quality_update";
                    readonly summary: "Throughput level changes.";
                }, {
                    readonly type: "security";
                    readonly summary: "Security setting changes for a phone number.";
                }, {
                    readonly type: "smb_app_state_sync";
                    readonly summary: "Contact sync for WhatsApp Business app users onboarded through a solution provider.";
                }, {
                    readonly type: "smb_message_echoes";
                    readonly summary: "Messages sent from the WhatsApp Business app or linked devices by onboarded customers.";
                }, {
                    readonly type: "template_category_update";
                    readonly summary: "Template category changes.";
                }, {
                    readonly type: "user_preferences";
                    readonly summary: "Changes to a user's marketing message preferences.";
                }];
            };
            readonly channel: {
                readonly route: "{body.value.metadata.phone_number_id}";
                readonly route_format: "digits";
                readonly signed_conversation: {
                    readonly identity_setting: "phone_number_id";
                    readonly response_id: "id";
                    readonly reply_recipient: "recipient";
                    readonly retry_seconds: 604800;
                };
                readonly messages: readonly [{
                    readonly event: "messages";
                    readonly kind: "direct";
                    readonly each: "body.value.messages";
                    readonly when: {
                        readonly "{body.value.messaging_product}": "whatsapp";
                        readonly "{item.type}": "text";
                    };
                    readonly skip_if: readonly ["{item.group_id}"];
                    readonly space: "{item.from_user_id}";
                    readonly id: "{item.id}";
                    readonly sender: "{item.from_user_id}";
                    readonly text: "{item.text.body}";
                }];
                readonly reply: {
                    readonly credential: "access_token";
                    readonly request: "POST /v27.0/{address.route}/messages";
                    readonly body: {
                        readonly messaging_product: "whatsapp";
                        readonly recipient_type: "individual";
                        readonly recipient: "{address.space}";
                        readonly type: "text";
                        readonly text: {
                            readonly body: "{text}";
                        };
                    };
                    readonly id: "{body.messages.0.id}";
                    readonly error: "{body.error.message}";
                };
            };
        };
        readonly settings: readonly [{
            readonly id: "phone_number_id";
            readonly label: "Phone number ID";
            readonly pattern: "^[0-9]+$";
            readonly placeholder: "106540352242922";
            readonly help: "The business phone number's ID, shown in the Meta App Dashboard under WhatsApp, API Setup. It is not the phone number itself.";
        }];
        readonly credentials: {
            readonly access_token: {
                readonly type: "secret";
                readonly label: "System user access token";
                readonly permissions: "Sends and reads messages, and manages the WhatsApp accounts and phone numbers, that the system user was given access to, with the whatsapp_business_messaging and whatsapp_business_management permissions. It does not act as any person.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Access token";
                    readonly secret: true;
                    readonly help: "In Meta Business Settings, open System Users, create a system user, assign it your app and the WhatsApp account, then choose Generate token with the whatsapp_business_messaging and whatsapp_business_management permissions. A token from the App Dashboard's API Setup page also works, but expires within hours.";
                }];
            };
            readonly app_secret: {
                readonly type: "secret";
                readonly label: "App secret";
                readonly permissions: "Proves a delivery came from Meta. Grants no access to WhatsApp.";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "App secret";
                    readonly secret: true;
                    readonly help: "The App Secret of your Meta app, from the Meta App Dashboard. Meta signs every event notification with it.";
                }];
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://www.whatsapp.com/", "https://www.meta.com/brand/resources/whatsapp/whatsapp-brand/", "https://developers.facebook.com/documentation/business-messaging/whatsapp/about-the-platform"];
            };
            readonly settings: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developers.facebook.com/documentation/business-messaging/whatsapp/business-phone-numbers/phone-numbers", "https://developers.facebook.com/documentation/business-messaging/whatsapp/messages/text-messages"];
            };
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developers.facebook.com/documentation/business-messaging/whatsapp/access-tokens", "https://developers.facebook.com/documentation/business-messaging/whatsapp/webhooks/create-webhook-endpoint"];
            };
            readonly api: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developers.facebook.com/documentation/business-messaging/whatsapp/business-phone-numbers/phone-numbers", "https://developers.facebook.com/documentation/business-messaging/whatsapp/support/error-codes", "https://developers.facebook.com/documentation/development/graph-api/changelog"];
            };
            readonly events: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developers.facebook.com/docs/graph-api/webhooks/getting-started", "https://developers.facebook.com/documentation/business-messaging/whatsapp/webhooks/overview", "https://developers.facebook.com/documentation/business-messaging/whatsapp/webhooks/create-webhook-endpoint", "https://developers.facebook.com/documentation/business-messaging/whatsapp/webhooks/reference/messages"];
            };
            readonly channel: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.facebook.com/documentation/business-messaging/whatsapp/webhooks/reference/messages", "https://developers.facebook.com/documentation/business-messaging/whatsapp/messages/text-messages", "https://developers.facebook.com/documentation/business-messaging/whatsapp/messages/send-messages", "https://developers.facebook.com/documentation/business-messaging/whatsapp/business-scoped-user-ids", "https://developers.facebook.com/documentation/business-messaging/whatsapp/groups/groups-messaging", "https://developers.facebook.com/documentation/business-messaging/whatsapp/reference/whatsapp-business-phone-number/whatsapp-business-account-phone-number-api#get-version-phone-number-id", "https://developers.facebook.com/documentation/business-messaging/whatsapp/webhooks/create-webhook-endpoint#batching"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "channel";
            readonly needs: "channel.whatsapp_conversation_admission";
            readonly detail: "A live account and receipt check are pending. The package maps signed text and prepares replies. Host admission needs a scoped sender binding and a vendor-compatible private recipient check.";
        }, {
            readonly surface: "channel";
            readonly needs: "channel.whatsapp_media";
            readonly detail: "Signed media identifiers need a separately scoped retrieval and content check.";
        }];
    };
};
export default _default;
