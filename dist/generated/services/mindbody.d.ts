declare const _default: {
    readonly format: 1;
    readonly id: "mindbody";
    readonly name: "Mindbody";
    readonly reference: {
        readonly domain: "mindbodyonline.com";
        readonly categories: readonly ["scheduling", "commerce"];
        readonly settings: readonly [{
            readonly id: "subscription_id";
            readonly label: "Webhook subscription ID";
            readonly placeholder: "0b2f2a18-5003-4d4e-a793-d16c95f72496";
            readonly pattern: "^[A-Fa-f0-9]{8}-(?:[A-Fa-f0-9]{4}-){3}[A-Fa-f0-9]{12}$";
            readonly help: "Enter the identifier of a subscription already created by this developer account.";
        }, {
            readonly id: "application_name";
            readonly label: "Application name";
            readonly placeholder: "Example App";
            readonly pattern: "^[A-Za-z0-9][A-Za-z0-9 ._/-]{0,79}$";
            readonly help: "Enter the application name registered in the Mindbody developer portal.";
        }];
        readonly credentials: {
            readonly developer_key: {
                readonly type: "secret";
                readonly label: "Mindbody developer API key";
                readonly permissions: "Live access requires Mindbody approval and activation with an authorized business.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "Copy a key from API Credentials in the Mindbody developer portal.";
                }];
            };
            readonly message_signature_key: {
                readonly type: "secret";
                readonly label: "Webhook message signature key";
                readonly permissions: "Verifies requests sent for the subscription that issued the key.";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "Message signature key";
                    readonly secret: true;
                    readonly help: "Save the messageSignatureKey returned when the subscription is created.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://mb-api.mindbodyonline.com/push/api/v1";
                readonly headers: {
                    readonly "User-Agent": "{application_name}";
                };
                readonly accepts: readonly [{
                    readonly credential: "developer_key";
                    readonly send: {
                        readonly header: "API-Key";
                        readonly value: "{token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /subscriptions/{subscription_id}";
                    readonly response_fields: readonly ["subscriptionId", "status"];
                    readonly examples: readonly [{
                        readonly credential: "developer_key";
                        readonly credential_values: {
                            readonly token: "fixture";
                        };
                        readonly settings: {
                            readonly subscription_id: "0b2f2a18-5003-4d4e-a793-d16c95f72496";
                            readonly application_name: "Example App";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://mb-api.mindbodyonline.com/push/api/v1/subscriptions/0b2f2a18-5003-4d4e-a793-d16c95f72496";
                            readonly headers: {
                                readonly "User-Agent": "Example App";
                            };
                        };
                        readonly auth_headers: {
                            readonly "API-Key": "fixture";
                        };
                        readonly action: "get_subscription";
                        readonly response: {
                            readonly body: {
                                readonly subscriptionId: "0b2f2a18-5003-4d4e-a793-d16c95f72496";
                                readonly status: "PendingActivation";
                            };
                            readonly account: null;
                        };
                        readonly refused_responses: readonly [{
                            readonly errors: readonly [{
                                readonly errorType: "resourceNotFound";
                            }];
                        }];
                        readonly rejected_settings: readonly [{
                            readonly setting: "subscription_id";
                            readonly value: "../subscriptions";
                        }];
                    }];
                };
                readonly actions: readonly [{
                    readonly name: "get_subscription";
                    readonly request: "GET /subscriptions/{subscription_id}";
                    readonly summary: "Read the status and configuration for the selected webhook subscription.";
                }];
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "message_signature_key";
                }];
                readonly requires: "An approved developer account with a business connection and an active subscription.";
                readonly setup: readonly ["Create a subscription targeting {events_url} using the Webhooks API.", "Save the messageSignatureKey from creation, then activate the subscription."];
                readonly handshake: {
                    readonly when: {
                        readonly method: "HEAD";
                    };
                    readonly respond: {
                        readonly status: 200;
                    };
                };
                readonly verify: {
                    readonly type: "hmac_sha256";
                    readonly encoding: "base64";
                    readonly header: "X-Mindbody-Signature";
                    readonly header_format: "sha256={signature}";
                    readonly signed_content: "{body}";
                };
                readonly event_type: "{body.eventId}";
                readonly event_id: "{body.messageId}";
                readonly occurred_at: {
                    readonly value: "{body.eventInstanceOriginationDateTime}";
                    readonly unit: "iso";
                };
                readonly deliveries_repeat: true;
                readonly types: readonly [{
                    readonly type: "site.created";
                    readonly summary: "A business was created.";
                }, {
                    readonly type: "site.updated";
                    readonly summary: "A business changed.";
                }, {
                    readonly type: "location.created";
                    readonly summary: "A business location was added.";
                }, {
                    readonly type: "location.updated";
                    readonly summary: "A business location changed.";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developers.mindbodyonline.com/WebhooksDocumentation"];
            };
            readonly events: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developers.mindbodyonline.com/WebhooksDocumentation"];
                readonly quote: "computedHash = $\"sha256={Convert.ToBase64String(hash)}\";";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.owner_subscription_receipt";
            readonly detail: "Verify the bounded read with an approved developer key for an owner-managed subscription.";
        }, {
            readonly surface: "events";
            readonly needs: "events.owner_activation_and_signed_delivery";
            readonly detail: "Verify the signed delivery and the create, signature key custody, separate activation, and deletion lifecycle against an owner-approved subscription.";
        }];
    };
};
export default _default;
