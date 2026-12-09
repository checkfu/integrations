declare const _default: {
    readonly format: 1;
    readonly id: "postmark";
    readonly name: "Postmark";
    readonly reference: {
        readonly domain: "postmarkapp.com";
        readonly categories: readonly ["email"];
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://api.postmarkapp.com";
                readonly headers: {
                    readonly Accept: "application/json";
                };
                readonly accepts: readonly [{
                    readonly credential: "server_token";
                    readonly send: {
                        readonly header: "X-Postmark-Server-Token";
                        readonly value: "{token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /server";
                    readonly account: "{Name}";
                };
                readonly actions: readonly [{
                    readonly name: "get_server";
                    readonly request: "GET /server";
                    readonly summary: "Get the server the token belongs to, including its name.";
                }, {
                    readonly name: "list_webhooks";
                    readonly request: "GET /webhooks";
                    readonly summary: "List the webhooks on the server.";
                }, {
                    readonly name: "get_webhook";
                    readonly request: "GET /webhooks/{Id}";
                    readonly summary: "Get one webhook by its ID.";
                }, {
                    readonly name: "create_webhook";
                    readonly request: "POST /webhooks";
                    readonly summary: "Create a webhook with a Url, optional MessageStream, HttpAuth, HttpHeaders and Triggers.";
                    readonly input: {
                        readonly Url: {
                            readonly type: "string";
                            readonly required: true;
                            readonly description: "Your webhook URL.";
                        };
                        readonly MessageStream: {
                            readonly type: "string";
                            readonly description: "The message stream the webhook is tied to; defaults to outbound if omitted.";
                        };
                        readonly HttpAuth: {
                            readonly type: "object";
                            readonly description: "Custom HTTP Auth username and password pair, as Username and Password.";
                        };
                        readonly HttpHeaders: {
                            readonly type: "array";
                            readonly description: "Custom HTTP header name and value pairs, each an object with Name and Value.";
                        };
                        readonly Triggers: {
                            readonly type: "object";
                            readonly description: "The events to enable. Open (Enabled, PostFirstOpenOnly), Click (Enabled), Delivery (Enabled), Bounce (Enabled, IncludeContent), SpamComplaint (Enabled, IncludeContent) and SubscriptionChange (Enabled).";
                        };
                        readonly Verify: {
                            readonly type: "boolean";
                            readonly description: "Defaults to true. If true, the endpoint is tested against each enabled event before saving; if false, the webhook is saved unverified and receives no events until verified.";
                        };
                    };
                }, {
                    readonly name: "edit_webhook";
                    readonly request: "PUT /webhooks/{Id}";
                    readonly summary: "Edit a webhook.";
                    readonly input: {
                        readonly Url: {
                            readonly type: "string";
                            readonly description: "Your webhook URL.";
                        };
                        readonly HttpAuth: {
                            readonly type: "object";
                            readonly description: "Custom HTTP Auth username and password pair to add, as Username and Password.";
                        };
                        readonly HttpHeaders: {
                            readonly type: "array";
                            readonly description: "Custom HTTP header name and value pairs to add, each an object with Name and Value.";
                        };
                        readonly Triggers: {
                            readonly type: "object";
                            readonly description: "The events to change, using the same sub-objects as on create; triggers not given stay unchanged.";
                        };
                        readonly Verify: {
                            readonly type: "boolean";
                            readonly description: "Defaults to true. If true, the endpoint is tested against each enabled event before saving.";
                        };
                    };
                }, {
                    readonly name: "delete_webhook";
                    readonly request: "DELETE /webhooks/{Id}";
                    readonly summary: "Delete a webhook.";
                    readonly input: {};
                }];
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "webhook_token";
                }];
                readonly requires: "A webhook on a Postmark server, created with a custom header (the API takes HttpHeaders).";
                readonly setup: readonly ["Choose a long random value to be the shared token and paste it into the box below.", "Create the webhook with POST /webhooks (or edit one with PUT /webhooks/ plus the webhook ID) using your server API token. Set Url to {events_url}, turn on the triggers you want, and add one custom header in HttpHeaders whose Name is X-Webhook-Token and whose Value is your shared token.", "Postmark checks the address when the webhook is saved (Verify defaults to true). Save the shared token here before creating the webhook so that check is accepted."];
                readonly verify: {
                    readonly type: "token";
                    readonly header: "X-Webhook-Token";
                };
                readonly event_type: "{body.RecordType}";
                readonly subscribe: {
                    readonly credential: "server_token";
                    readonly request: "POST /webhooks";
                    readonly types_as: "flags";
                    readonly require_events: true;
                    readonly body: {
                        readonly Url: "{events_url}";
                        readonly Verify: false;
                        readonly HttpHeaders: readonly [{
                            readonly Name: "X-Webhook-Token";
                            readonly Value: "{secret}";
                        }];
                    };
                    readonly secret: {
                        readonly generate: true;
                    };
                    readonly id: "{ID}";
                    readonly response_callback_url: "Url";
                    readonly activate: {
                        readonly request: "POST /webhooks/{subscription_id}/verify";
                        readonly create_expect: {
                            readonly Status: "unverified";
                        };
                        readonly expect: {
                            readonly Success: true;
                        };
                        readonly response_id: "Id";
                        readonly response_callback_url: "Url";
                    };
                    readonly unsubscribe: "DELETE /webhooks/{subscription_id}";
                    readonly unsubscribe_expect: {
                        readonly ErrorCode: 0;
                    };
                    readonly response_example: {
                        readonly source: "https://postmarkapp.com/developer/api/webhooks-api#create-a-webhook";
                        readonly request_url: "https://example.com/incoming";
                        readonly request_events: readonly ["Delivery"];
                        readonly request: {
                            readonly method: "POST";
                            readonly url: "https://api.postmarkapp.com/webhooks";
                            readonly secret: "fixture-webhook-token";
                            readonly body: {
                                readonly Url: "https://example.com/incoming";
                                readonly Verify: false;
                                readonly HttpHeaders: readonly [{
                                    readonly Name: "X-Webhook-Token";
                                    readonly Value: "fixture-webhook-token";
                                }];
                                readonly Triggers: {
                                    readonly Delivery: {
                                        readonly Enabled: true;
                                    };
                                };
                            };
                        };
                        readonly activation: {
                            readonly source: "https://postmarkapp.com/developer/api/webhooks-api#verify-a-webhook";
                            readonly request: {
                                readonly method: "POST";
                                readonly url: "https://api.postmarkapp.com/webhooks/1234567/verify";
                            };
                            readonly body: {
                                readonly Id: 1234567;
                                readonly Url: "https://example.com/incoming";
                                readonly Success: true;
                                readonly Results: readonly [{
                                    readonly TriggerType: "Delivery";
                                    readonly Success: true;
                                    readonly StatusCode: 200;
                                }];
                            };
                        };
                        readonly cleanup_request: {
                            readonly method: "DELETE";
                            readonly url: "https://api.postmarkapp.com/webhooks/1234567";
                        };
                        readonly cleanup_response: {
                            readonly source: "https://postmarkapp.com/developer/api/webhooks-api#delete-a-webhook";
                            readonly status: 200;
                            readonly body: {
                                readonly ErrorCode: 0;
                            };
                        };
                        readonly body: {
                            readonly ID: 1234567;
                            readonly Url: "https://example.com/incoming";
                            readonly Status: "unverified";
                            readonly Triggers: {
                                readonly Delivery: {
                                    readonly Enabled: true;
                                };
                            };
                        };
                    };
                };
                readonly types: readonly [{
                    readonly type: "Delivery";
                    readonly summary: "A message was delivered to the recipient's mail server.";
                    readonly subscribe_as: "Triggers.Delivery.Enabled";
                }, {
                    readonly type: "Bounce";
                    readonly summary: "A message bounced.";
                    readonly subscribe_as: "Triggers.Bounce.Enabled";
                }, {
                    readonly type: "SpamComplaint";
                    readonly summary: "A recipient marked a message as spam.";
                    readonly subscribe_as: "Triggers.SpamComplaint.Enabled";
                }, {
                    readonly type: "Open";
                    readonly summary: "A recipient opened a message.";
                    readonly subscribe_as: "Triggers.Open.Enabled";
                }, {
                    readonly type: "Click";
                    readonly summary: "A recipient clicked a link in a message.";
                    readonly subscribe_as: "Triggers.Click.Enabled";
                }, {
                    readonly type: "SubscriptionChange";
                    readonly summary: "A recipient's subscription to a message stream changed.";
                    readonly subscribe_as: "Triggers.SubscriptionChange.Enabled";
                }];
            };
        };
        readonly credentials: {
            readonly server_token: {
                readonly type: "secret";
                readonly label: "Postmark server API token";
                readonly permissions: "Sends email and manages the one Postmark server it belongs to (templates, message streams, bounces, suppressions, statistics and webhooks). It does not reach other servers or the account's own settings.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Server API token";
                    readonly secret: true;
                    readonly help: "Find it on the API Tokens tab under your Postmark server. Account Owners, Account Admins and users with Server Admin privileges on that server can see it.";
                }];
            };
            readonly webhook_token: {
                readonly type: "secret";
                readonly label: "Webhook shared token";
                readonly permissions: "Proves an event came from a webhook you set up. Grants no access to Postmark.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Shared token";
                    readonly secret: true;
                    readonly help: "A long random value you choose. Postmark does not make one; you put it in a custom header on the webhook (see the setup steps) and paste the same value here.";
                }];
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://postmarkapp.com/", "https://postmarkapp.com/developer", "https://postmarkapp.com/pricing.txt", "https://postmarkapp.com/support", "https://postmarkapp.com/updates", "https://postmarkapp.com/terms-of-service", "https://status.postmarkapp.com"];
            };
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://postmarkapp.com/developer/api/overview", "https://postmarkapp.com/developer/webhooks/webhooks-overview"];
            };
            readonly api: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://postmarkapp.com/developer/api/overview", "https://postmarkapp.com/developer/api/server-api", "https://postmarkapp.com/developer/api/webhooks-api"];
            };
            readonly events: {
                readonly read: "2026-12-09";
                readonly from: readonly ["https://postmarkapp.com/developer/webhooks/webhooks-overview", "https://postmarkapp.com/developer/api/webhooks-api", "https://postmarkapp.com/developer/webhooks/delivery-webhook", "https://postmarkapp.com/developer/webhooks/bounce-webhook", "https://postmarkapp.com/developer/webhooks/spam-complaint-webhook", "https://postmarkapp.com/developer/webhooks/open-tracking-webhook", "https://postmarkapp.com/developer/webhooks/click-webhook", "https://postmarkapp.com/developer/webhooks/subscription-change-webhook", "https://postmarkapp.com/developer/webhooks/inbound-webhook"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "events";
            readonly needs: "webhook.activation_delivery";
            readonly detail: "Managed delivery needs an authorized verification probe with no Automation effects, followed by a live delivery and cleanup receipt.";
        }];
    };
};
export default _default;
