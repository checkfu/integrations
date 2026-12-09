declare const _default: {
    readonly format: 1;
    readonly id: "mailgun";
    readonly name: "Mailgun";
    readonly reference: {
        readonly domain: "mailgun.com";
        readonly categories: readonly ["email"];
        readonly surfaces: {
            readonly api: {
                readonly type: "openapi";
                readonly description: "https://documentation.mailgun.com/_bundle/docs/mailgun/api-reference/send/mailgun.yaml";
                readonly document_operations: readonly ["GET_v3_domains_name_tracking"];
                readonly base_url: "https://{region.api}";
                readonly body: "form";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly basic: {
                            readonly username: "api";
                            readonly password: "{key}";
                        };
                    };
                }];
                readonly check: {
                    readonly request: "GET /v4/domains";
                };
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "signing_key";
                }];
                readonly setup: readonly ["In Mailgun, open the webhook settings of your sending domain, or of the account, and add the following URL for each event type you want to receive.", "Enter this as the webhook URL: {events_url}", "The URL must use a trusted, CA-signed SSL certificate, not a self-signed one. US and EU regions are isolated, so create the webhook in the region your domain is in.", "Copy the HTTP webhook signing key (Control Panel, Settings, API Security) into the box below."];
                readonly by_hand: true;
                readonly verify: {
                    readonly type: "hmac_sha256";
                    readonly encoding: "hex";
                    readonly body_field: "signature.signature";
                    readonly signed_content: "{body.signature.timestamp}{body.signature.token}";
                    readonly timestamp: {
                        readonly value: "{body.signature.timestamp}";
                        readonly unit: "s";
                        readonly tolerance_seconds: "host";
                    };
                };
                readonly event_type: "{body.event-data.event}";
                readonly event_id: "{body.signature.token}";
                readonly types: readonly [{
                    readonly type: "accepted";
                    readonly summary: "Mailgun accepted the request to send/forward the email and the message has been placed in queue.";
                }, {
                    readonly type: "delivered";
                    readonly summary: "Mailgun sent the email, and it was accepted by the recipient email server.";
                }, {
                    readonly type: "failed";
                    readonly summary: "Mailgun could not deliver the email to the recipient email server. The severity field says whether it was temporary (Mailgun will retry) or permanent (the message is dropped).";
                }, {
                    readonly type: "opened";
                    readonly summary: "The email recipient opened the email and enabled image viewing. Open tracking must be enabled in the Mailgun control panel.";
                }, {
                    readonly type: "clicked";
                    readonly summary: "The email recipient clicked on a link in the email. Click tracking must be enabled in the Mailgun control panel.";
                }, {
                    readonly type: "unsubscribed";
                    readonly summary: "The email recipient clicked on the unsubscribe link. Unsubscribe tracking must be enabled in the Mailgun control panel.";
                }, {
                    readonly type: "complained";
                    readonly summary: "The email recipient clicked on the spam complaint button within their email client.";
                }];
            };
        };
        readonly settings: readonly [{
            readonly id: "region";
            readonly label: "Mailgun region";
            readonly choices: readonly [{
                readonly value: "us";
                readonly label: "US";
                readonly hosts: {
                    readonly api: "api.mailgun.net";
                };
            }, {
                readonly value: "eu";
                readonly label: "EU";
                readonly hosts: {
                    readonly api: "api.eu.mailgun.net";
                };
            }, {
                readonly value: "au";
                readonly label: "AU (Contract only)";
                readonly hosts: {
                    readonly api: "api.au.mailgun.net";
                };
            }];
        }];
        readonly credentials: {
            readonly signing_key: {
                readonly type: "secret";
                readonly label: "Webhook signing key";
                readonly permissions: "Proves an event came from Mailgun. Grants no access to Mailgun.";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "Webhook signing key";
                    readonly secret: true;
                    readonly help: "In the Mailgun Control Panel under Settings, API Security, in the HTTP webhook signing key section. The key is account-wide and separate from your API key.";
                }];
            };
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Mailgun API key";
                readonly permissions: "The primary account API key can perform all create, read, update and delete operations on the API, for any of your sending domains. A Domain Sending Key is limited to sending messages through POST requests to /messages and /messages.mime for the domain it was created for.";
                readonly fields: readonly [{
                    readonly id: "key";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "Use the primary account API key. A Domain Sending Key can only send messages, so the connection check, which lists domains, fails with it.";
                }];
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://www.mailgun.com", "https://www.mailgun.com/about/", "https://www.mailgun.com/legal/terms/", "https://documentation.mailgun.com/llms.txt", "https://status.mailgun.com/", "https://www.mailgun.com/pricing.md", "https://www.mailgun.com/contact/support/", "https://www.mailgun.com/releases/"];
            };
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://documentation.mailgun.com/docs/mailgun/api-reference/mg-auth.md", "https://documentation.mailgun.com/docs/mailgun/user-manual/webhooks/securing-webhooks"];
            };
            readonly api: {
                readonly read: "2026-12-09";
                readonly from: readonly ["https://documentation.mailgun.com/docs/mailgun/api-reference/mg-auth.md", "https://documentation.mailgun.com/docs/mailgun/api-reference/api-overview.md", "https://documentation.mailgun.com/docs/mailgun/api-reference/send/mailgun", "https://documentation.mailgun.com/_bundle/docs/mailgun/api-reference/send/mailgun.yaml", "https://documentation.mailgun.com/docs/mailgun/api-reference/send/mailgun/domains/get-v4-domains.md", "https://documentation.mailgun.com/docs/mailgun/api-reference/send/mailgun/domain-tracking"];
            };
            readonly settings: {
                readonly read: "2026-11-30";
                readonly from: readonly ["https://documentation.mailgun.com/docs/mailgun/api-reference/api-overview.md"];
            };
            readonly mcp: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://documentation.mailgun.com/docs/mailgun/mcp"];
            };
            readonly events: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://documentation.mailgun.com/docs/mailgun/user-manual/webhooks/securing-webhooks", "https://documentation.mailgun.com/docs/mailgun/user-manual/webhooks/webhooks", "https://documentation.mailgun.com/docs/mailgun/user-manual/webhooks/webhook-payloads.md", "https://documentation.mailgun.com/docs/mailgun/user-manual/webhooks/configuring-webhooks", "https://documentation.mailgun.com/docs/mailgun/user-manual/events/events.md", "https://documentation.mailgun.com/_bundle/docs/mailgun/api-reference/send/mailgun.yaml?download", "https://www.mailgun.com/blog/product/same-api-new-tricks-get-event-notifications-just-in-time-with-webhooks/"];
            };
        };
    };
};
export default _default;
