export declare const webhooks: {
    readonly checkr: {
        readonly name: "Checkr";
        readonly setup: "import";
        readonly verify: readonly [{
            readonly type: "hmac_sha256";
            readonly encoding: "hex";
            readonly header: "X-Checkr-Signature";
            readonly header_format: "{signature}";
            readonly signed_content: "{body}";
        }];
        readonly fields: {
            readonly event: "{body.type}";
            readonly id: "{body.id}";
        };
    };
    readonly clerk: {
        readonly name: "Clerk";
        readonly protocol: "svix-hmac";
        readonly setup: "import";
        readonly secretPrefixes: readonly ["whsec_"];
        readonly verify: readonly [{
            readonly type: "hmac_sha256";
            readonly encoding: "base64";
            readonly header: "svix-signature";
            readonly header_format: "v1,{signature}";
            readonly header_separator: " ";
            readonly signed_content: "{header.svix-id}.{header.svix-timestamp}.{body}";
            readonly secret: {
                readonly strip_prefix: "whsec_";
                readonly decode: "base64";
            };
            readonly timestamp: {
                readonly value: "{header.svix-timestamp}";
                readonly unit: "s";
                readonly tolerance_seconds: 300;
            };
        }];
        readonly fields: {
            readonly event: "{body.type}";
            readonly id: "{header.svix-id}";
        };
        readonly fieldFormats: {
            readonly id: "opaque_id";
        };
    };
    readonly github: {
        readonly name: "GitHub";
        readonly protocol: "github-hmac";
        readonly setup: "generate";
        readonly verify: readonly [{
            readonly type: "hmac_sha256";
            readonly encoding: "hex";
            readonly header: "X-Hub-Signature-256";
            readonly header_format: "sha256={signature}";
            readonly signed_content: "{body}";
        }];
        readonly fields: {
            readonly claimedEvent: "{header.X-GitHub-Event}";
            readonly claimedId: "{header.X-GitHub-Delivery}";
        };
    };
    readonly linear: {
        readonly name: "Linear";
        readonly protocol: "linear-hmac";
        readonly setup: "import";
        readonly verify: readonly [{
            readonly type: "hmac_sha256";
            readonly encoding: "hex";
            readonly header: "Linear-Signature";
            readonly header_format: "{signature}";
            readonly signed_content: "{body}";
            readonly timestamp: {
                readonly value: "{body.webhookTimestamp}";
                readonly unit: "ms";
                readonly tolerance_seconds: 60;
            };
        }];
        readonly fields: {
            readonly claimedEvent: "{header.Linear-Event}.{body.action}";
            readonly claimedId: "{header.Linear-Delivery}";
        };
    };
    readonly notion: {
        readonly name: "Notion";
        readonly protocol: "notion-hmac";
        readonly setup: "challenge";
        readonly verify: readonly [{
            readonly type: "hmac_sha256";
            readonly encoding: "hex";
            readonly header: "X-Notion-Signature";
            readonly header_format: "sha256={signature}";
            readonly signed_content: "{body}";
        }];
        readonly fields: {
            readonly event: "{body.type}";
            readonly id: "{body.id}";
            readonly account: "{body.workspace_id}";
        };
        readonly fieldFormats: {
            readonly id: "uuid";
            readonly account: "uuid";
        };
    };
    readonly paddle: {
        readonly name: "Paddle";
        readonly protocol: "paddle-hmac";
        readonly setup: "import";
        readonly secretPrefixes: readonly ["pdl_ntfset_"];
        readonly verify: readonly [{
            readonly type: "hmac_sha256";
            readonly encoding: "hex";
            readonly header: "Paddle-Signature";
            readonly header_format: "ts={timestamp};h1={signature}";
            readonly header_separator: ";";
            readonly signed_content: "{timestamp}:{body}";
            readonly timestamp: {
                readonly unit: "s";
                readonly tolerance_seconds: 5;
            };
        }];
        readonly fields: {
            readonly event: "{body.event_type}";
            readonly id: "{body.event_id}";
        };
        readonly fieldFormats: {
            readonly id: "opaque_id";
        };
    };
    readonly polar: {
        readonly name: "Polar";
        readonly protocol: "polar-hmac";
        readonly setup: "import";
        readonly secretPrefixes: readonly ["whsec_", "polar_whs_"];
        readonly verify: readonly [{
            readonly name: "standard";
            readonly type: "standard_webhooks";
            readonly tolerance_seconds: 300;
        }, {
            readonly name: "original";
            readonly credential: "signing_secret";
            readonly type: "hmac_sha256";
            readonly encoding: "base64";
            readonly header: "webhook-signature";
            readonly header_format: "v1,{signature}";
            readonly header_separator: " ";
            readonly signed_content: "{header.webhook-id}.{header.webhook-timestamp}.{body}";
            readonly timestamp: {
                readonly value: "{header.webhook-timestamp}";
                readonly unit: "s";
                readonly tolerance_seconds: 300;
            };
        }];
        readonly fields: {
            readonly event: "{body.type}";
            readonly id: "{header.webhook-id}";
        };
        readonly fieldFormats: {
            readonly id: "opaque_id";
        };
    };
    readonly resend: {
        readonly name: "Resend";
        readonly protocol: "svix-hmac";
        readonly setup: "import";
        readonly secretPrefixes: readonly ["whsec_"];
        readonly verify: readonly [{
            readonly type: "hmac_sha256";
            readonly encoding: "base64";
            readonly header: "svix-signature";
            readonly header_format: "v1,{signature}";
            readonly header_separator: " ";
            readonly signed_content: "{header.svix-id}.{header.svix-timestamp}.{body}";
            readonly secret: {
                readonly strip_prefix: "whsec_";
                readonly decode: "base64";
            };
            readonly timestamp: {
                readonly value: "{header.svix-timestamp}";
                readonly unit: "s";
                readonly tolerance_seconds: 300;
            };
        }];
        readonly fields: {
            readonly event: "{body.type}";
            readonly id: "{header.svix-id}";
        };
        readonly fieldFormats: {
            readonly id: "opaque_id";
        };
    };
    readonly shopify: {
        readonly name: "Shopify";
        readonly setup: "import";
        readonly verify: readonly [{
            readonly type: "hmac_sha256";
            readonly encoding: "base64";
            readonly header: "X-Shopify-Hmac-Sha256";
            readonly header_format: "{signature}";
            readonly signed_content: "{body}";
        }];
        readonly fields: {
            readonly claimedEvent: "{header.X-Shopify-Topic}";
            readonly claimedId: "{header.X-Shopify-Webhook-Id}";
        };
    };
    readonly slack: {
        readonly name: "Slack";
        readonly setup: "import";
        readonly verify: readonly [{
            readonly type: "hmac_sha256";
            readonly encoding: "hex";
            readonly header: "X-Slack-Signature";
            readonly header_format: "v0={signature}";
            readonly signed_content: "v0:{timestamp}:{body}";
            readonly timestamp: {
                readonly value: "{header.X-Slack-Request-Timestamp}";
                readonly unit: "s";
                readonly tolerance_seconds: 300;
            };
        }];
        readonly fields: {
            readonly event: "{body.event.type}";
            readonly id: "{body.event_id}";
        };
        readonly bodyFormats: readonly ["json", "form"];
    };
    readonly stripe: {
        readonly name: "Stripe";
        readonly protocol: "stripe-hmac";
        readonly setup: "import";
        readonly secretPrefixes: readonly ["whsec_"];
        readonly verify: readonly [{
            readonly type: "hmac_sha256";
            readonly encoding: "hex";
            readonly header: "Stripe-Signature";
            readonly header_format: "t={timestamp},v1={signature}";
            readonly signed_content: "{timestamp}.{body}";
            readonly timestamp: {
                readonly unit: "s";
                readonly tolerance_seconds: 300;
            };
        }];
        readonly fields: {
            readonly event: "{body.type}";
            readonly id: "{body.id}";
        };
        readonly fieldFormats: {
            readonly id: "opaque_id";
        };
    };
};
