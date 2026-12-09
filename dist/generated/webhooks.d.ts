export declare const webhooks: {
    readonly agentmail: {
        readonly name: "AgentMail";
        readonly setup: "import";
        readonly secretPrefixes: readonly ["whsec_"];
        readonly verify: readonly [{
            readonly type: "hmac_sha256";
            readonly encoding: "base64";
            readonly header: "svix-signature";
            readonly header_format: "v1,{signature}";
            readonly header_separator: " ";
            readonly signing_id: "{header.svix-id}";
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
            readonly event: "{body.event_type}";
            readonly id: "{body.event_id}";
        };
        readonly fieldFormats: {
            readonly id: "opaque_id";
        };
        readonly instructions: readonly ["In the AgentMail Console, select the webhook in its organization or inbox.", "Use this callback URL: {events_url}", "Choose the events and copy the webhook signing secret."];
    };
    readonly airtable: {
        readonly name: "Airtable";
        readonly setup: "import";
        readonly verify: readonly [{
            readonly type: "hmac_sha256";
            readonly encoding: "hex";
            readonly header: "X-Airtable-Content-MAC";
            readonly header_format: "hmac-sha256={signature}";
            readonly signed_content: "{body}";
            readonly secret: {
                readonly decode: "base64";
            };
        }];
        readonly fields: {};
        readonly notificationPoll: {
            readonly event: "changes";
            readonly poll: "webhook_payloads";
            readonly inputs: readonly [{
                readonly input: "baseId";
                readonly field: "base.id";
                readonly pattern: "^app[A-Za-z0-9]{14}$";
            }, {
                readonly input: "webhookId";
                readonly field: "webhook.id";
                readonly fromReceipt: true;
                readonly pattern: "^ach[A-Za-z0-9]{14}$";
            }];
        };
        readonly instructions: readonly ["Create a webhook with the Create a webhook request for your base, and send this address as its notificationUrl.", "Notification address: {events_url}", "Copy the macSecretBase64 from the answer into the box below, because it cannot be retrieved later.", "Airtable sends only a ping, so fetch the changes with List webhook payloads and keep the webhook alive by calling it or Refresh webhook within 7 days."];
    };
    readonly ashby: {
        readonly name: "Ashby";
        readonly setup: "import";
        readonly verify: readonly [{
            readonly type: "hmac_sha256";
            readonly encoding: "hex";
            readonly header: "Ashby-Signature";
            readonly header_format: "sha256={signature}";
            readonly signed_content: "{body}";
        }];
        readonly fields: {
            readonly event: "{body.action}";
            readonly id: "{body.webhookActionId}";
        };
        readonly fieldFormats: {
            readonly id: "uuid";
        };
        readonly handshake: {
            readonly kind: "response";
            readonly values: {
                readonly "{body.action}": "ping";
            };
            readonly response: {
                readonly status: 200;
                readonly headers: {};
            };
        };
        readonly instructions: readonly ["In Ashby, go to Admin, Integrations, Webhooks and click New.", "Set the request URL to {events_url} and choose the webhook event type from the dropdown.", "Enter a secret token and paste the same value into the box below. Create one webhook for each event type you want.", "Ashby sends a ping when a webhook is created or edited. If the address does not answer, or answers with an error code above 400, the webhook is created but disabled; fix the address, check the enabled box and click Update."];
    };
    readonly beehiiv: {
        readonly name: "Beehiiv";
        readonly setup: "import";
        readonly secretPrefixes: readonly ["whsec_"];
        readonly verify: readonly [{
            readonly type: "hmac_sha256";
            readonly encoding: "base64";
            readonly header: "svix-signature";
            readonly header_format: "v1,{signature}";
            readonly header_separator: " ";
            readonly signing_id: "{header.svix-id}";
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
            readonly event: "{body.event_type}";
            readonly id: "{body.uid}";
        };
        readonly fieldFormats: {
            readonly id: "opaque_id";
        };
        readonly instructions: readonly ["In the publication, open Settings, then Webhooks, and create an endpoint.", "Use this callback URL: {events_url}", "Select the event and copy the endpoint's signing secret from its details."];
    };
    readonly bigcommerce: {
        readonly name: "BigCommerce";
        readonly setup: "import";
        readonly verify: readonly [{
            readonly type: "hmac_sha256";
            readonly encoding: "base64";
            readonly header: "webhook-signature";
            readonly header_format: "v1,{signature}";
            readonly header_separator: " ";
            readonly signing_id: "{header.webhook-id}";
            readonly signed_content: "{header.webhook-id}.{header.webhook-timestamp}.{body}";
            readonly timestamp: {
                readonly value: "{header.webhook-timestamp}";
                readonly unit: "s";
                readonly tolerance_seconds: 300;
            };
        }];
        readonly fields: {
            readonly event: "{body.scope}";
            readonly id: "{body.hash}";
            readonly account: "{body.producer}";
        };
        readonly fieldFormats: {
            readonly id: "opaque_id";
        };
        readonly instructions: readonly ["Create a webhook with the app's access token through the store's Webhooks API and select the listed scope.", "Set its destination to {events_url}", "Set the expected signed store identity to stores/ followed by the store hash, and enter the app's client secret."];
    };
    readonly bitbucket: {
        readonly name: "Bitbucket Cloud";
        readonly setup: "import";
        readonly verify: readonly [{
            readonly type: "hmac_sha256";
            readonly encoding: "hex";
            readonly header: "X-Hub-Signature";
            readonly header_format: "sha256={signature}";
            readonly signed_content: "{body}";
        }];
        readonly fields: {
            readonly claimedEvent: "{header.X-Event-Key}";
            readonly claimedId: "{header.X-Request-UUID}";
        };
        readonly instructions: readonly ["In the repository, open Repository settings, then Webhooks under Workflow, and choose Add webhook.", "Enter a title.", "URL: {events_url}", "Enter the secret. Bitbucket cannot show it again once the webhook is saved.", "Choose the triggers to send (the default is Repository push) and save."];
    };
    readonly box: {
        readonly name: "Box";
        readonly setup: "import";
        readonly verify: readonly [{
            readonly type: "hmac_sha256";
            readonly encoding: "base64";
            readonly header: "BOX-SIGNATURE-PRIMARY";
            readonly header_format: "{signature}";
            readonly signed_content: "{body}{timestamp}";
            readonly timestamp: {
                readonly value: "{header.BOX-DELIVERY-TIMESTAMP}";
                readonly unit: "iso";
                readonly tolerance_seconds: 600;
            };
        }];
        readonly fields: {
            readonly event: "{body.trigger}";
            readonly id: "{body.id}";
            readonly account: "{body.webhook.id}";
        };
        readonly instructions: readonly ["In the Box Developer Console, open your app, then the Webhooks tab, choose Manage signature keys and generate a key. Copy the primary key into the box below.", "For manual setup, use the ID of an existing Box webhook as the account field. Box includes that ID in its signed delivery body.", "Update that webhook’s address to: {events_url}"];
    };
    readonly brandfetch: {
        readonly name: "Brandfetch";
        readonly setup: "import";
        readonly secretPrefixes: readonly ["whsec_"];
        readonly verify: readonly [{
            readonly type: "standard_webhooks";
            readonly tolerance_seconds: 300;
        }];
        readonly fields: {
            readonly event: "{body.type}";
            readonly id: "{header.webhook-id}";
        };
        readonly fieldFormats: {
            readonly id: "opaque_id";
        };
        readonly instructions: readonly ["Register this public HTTPS URL using the Brandfetch GraphQL createWebhook mutation: {events_url}", "Select the event types and use the returned webhook URN to subscribe it to the brands you want to follow.", "Brandfetch charges one credit when you add a brand and each calendar month while you keep the subscription, even if the webhook is disabled. Subscribing to brandfetch.com uses a subscription slot and costs no credits.", "Copy the returned webhook secret including its whsec_ prefix.", "Branch on the signed test field and skip business actions when it is true."];
    };
    readonly calendly: {
        readonly name: "Calendly";
        readonly setup: "import";
        readonly verify: readonly [{
            readonly type: "hmac_sha256";
            readonly encoding: "hex";
            readonly header: "Calendly-Webhook-Signature";
            readonly header_format: "t={timestamp},v1={signature}";
            readonly signed_content: "{timestamp}.{body}";
            readonly timestamp: {
                readonly unit: "s";
                readonly tolerance_seconds: 180;
            };
        }];
        readonly fields: {
            readonly event: "{body.event}";
        };
        readonly instructions: readonly ["Create the webhook with a POST to /webhook_subscriptions holding url ({events_url}), events, organization, scope (organization, user or group) and, for a personal access token, a signing_key you choose.", "Copy the signing key (the one you sent, or the one shown when the OAuth app was created) into the box below."];
    };
    readonly canny: {
        readonly name: "Canny";
        readonly setup: "import";
        readonly verify: readonly [{
            readonly type: "standard_webhooks";
            readonly tolerance_seconds: 300;
        }];
        readonly fields: {
            readonly event: "{body.type}";
            readonly id: "{header.webhook-id}";
        };
        readonly fieldFormats: {
            readonly id: "opaque_id";
        };
        readonly instructions: readonly ["In Canny, open Settings, then API. Add this webhook URL: {events_url}", "Copy the signing secret displayed on that page."];
    };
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
        readonly instructions: readonly ["In the Checkr Dashboard, open Account Settings, then Developer Settings, and add a webhook URL (up to two are allowed).", "URL: {events_url}", "The URL must be HTTPS and publicly reachable.", "Paste the account's oldest Secret API key into the box below. Checkr has no separate webhook signing secret."];
    };
    readonly circleci: {
        readonly name: "CircleCI";
        readonly setup: "import";
        readonly verify: readonly [{
            readonly type: "hmac_sha256";
            readonly encoding: "hex";
            readonly header: "circleci-signature";
            readonly header_format: "v1={signature}";
            readonly header_separator: ",";
            readonly signed_content: "{body}";
        }];
        readonly fields: {
            readonly event: "{body.type}";
            readonly id: "{body.id}";
        };
        readonly instructions: readonly ["In CircleCI open the project, then Project Settings, then Webhooks, and select Add Webhook.", "Enter a name and this as the receiver URL: {events_url}", "Choose certificate validation and select at least one event.", "Type a secret token and copy the same value into the box below. CircleCI treats the token as optional, but without it nothing is signed."];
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
        readonly instructions: readonly ["In the Clerk Dashboard, open the Webhooks page and choose Add Endpoint.", "Enter this as the endpoint URL: {events_url}", "Under the subscribed events, select the event types to send, then choose Create.", "Copy the Signing Secret from the endpoint's settings page into the box below."];
    };
    readonly clickfunnels: {
        readonly name: "ClickFunnels";
        readonly setup: "import";
        readonly verify: readonly [{
            readonly type: "hmac_sha256";
            readonly encoding: "hex";
            readonly header: "X-Webhook-ClickFunnels-Signature";
            readonly header_format: "{signature}";
            readonly signed_content: "{timestamp}.{body}";
            readonly timestamp: {
                readonly value: "{header.X-Webhook-ClickFunnels-Timestamp}";
                readonly unit: "s";
                readonly tolerance_seconds: 600;
            };
        }];
        readonly fields: {
            readonly event: "{body.event_type}";
            readonly id: "{body.event_id}";
            readonly account: "{body.workspace_id}";
        };
        readonly fieldFormats: {
            readonly id: "opaque_id";
            readonly account: "positive_integer";
        };
        readonly instructions: readonly ["Create a V2 outgoing webhook for the workspace and set its callback to {events_url}.", "Select the event types and copy the signing secret from the endpoint settings or creation receipt.", "Enter the workspace ID that appears in the event envelope."];
    };
    readonly "customer-io": {
        readonly name: "Customer.io";
        readonly setup: "import";
        readonly verify: readonly [{
            readonly type: "hmac_sha256";
            readonly encoding: "hex";
            readonly header: "X-CIO-Signature";
            readonly header_format: "{signature}";
            readonly signed_content: "v0:{timestamp}:{body}";
            readonly timestamp: {
                readonly value: "{header.X-CIO-Timestamp}";
                readonly unit: "s";
                readonly tolerance_seconds: "host";
            };
        }];
        readonly fields: {
            readonly event: "{body.object_type}.{body.metric}";
            readonly id: "{body.event_id}";
        };
        readonly instructions: readonly ["Open Reporting Webhooks in the Integrations settings.", "Enter the reporting webhook URL: {events_url}", "Select the reporting events your receiver should process and copy the signing key."];
    };
    readonly discourse: {
        readonly name: "Discourse";
        readonly setup: "import";
        readonly verify: readonly [{
            readonly type: "hmac_sha256";
            readonly encoding: "hex";
            readonly header: "X-Discourse-Event-Signature";
            readonly header_format: "sha256={signature}";
            readonly signed_content: "{body}";
        }];
        readonly fields: {
            readonly claimedEvent: "{header.X-Discourse-Event}";
            readonly claimedId: "{header.X-Discourse-Event-Id}";
        };
        readonly instructions: readonly ["Open the forum administration webhooks page and add this receiver URL: {events_url}", "Choose JSON and the specific events and categories you need. The system user may expose staff-only content in a payload.", "Configure a signing secret and send a test to confirm delivery."];
    };
    readonly docusign: {
        readonly name: "Docusign eSignature";
        readonly setup: "import";
        readonly verify: readonly [{
            readonly type: "hmac_sha256";
            readonly encoding: "base64";
            readonly header: "X-DocuSign-Signature-1";
            readonly more_headers: readonly ["X-DocuSign-Signature-2", "X-DocuSign-Signature-3", "X-DocuSign-Signature-4", "X-DocuSign-Signature-5", "X-DocuSign-Signature-6", "X-DocuSign-Signature-7", "X-DocuSign-Signature-8", "X-DocuSign-Signature-9", "X-DocuSign-Signature-10", "X-DocuSign-Signature-11", "X-DocuSign-Signature-12", "X-DocuSign-Signature-13", "X-DocuSign-Signature-14", "X-DocuSign-Signature-15", "X-DocuSign-Signature-16", "X-DocuSign-Signature-17", "X-DocuSign-Signature-18", "X-DocuSign-Signature-19", "X-DocuSign-Signature-20", "X-DocuSign-Signature-21", "X-DocuSign-Signature-22", "X-DocuSign-Signature-23", "X-DocuSign-Signature-24", "X-DocuSign-Signature-25", "X-DocuSign-Signature-26", "X-DocuSign-Signature-27", "X-DocuSign-Signature-28", "X-DocuSign-Signature-29", "X-DocuSign-Signature-30", "X-DocuSign-Signature-31", "X-DocuSign-Signature-32", "X-DocuSign-Signature-33", "X-DocuSign-Signature-34", "X-DocuSign-Signature-35", "X-DocuSign-Signature-36", "X-DocuSign-Signature-37", "X-DocuSign-Signature-38", "X-DocuSign-Signature-39", "X-DocuSign-Signature-40", "X-DocuSign-Signature-41", "X-DocuSign-Signature-42", "X-DocuSign-Signature-43", "X-DocuSign-Signature-44", "X-DocuSign-Signature-45", "X-DocuSign-Signature-46", "X-DocuSign-Signature-47", "X-DocuSign-Signature-48", "X-DocuSign-Signature-49", "X-DocuSign-Signature-50", "X-DocuSign-Signature-51", "X-DocuSign-Signature-52", "X-DocuSign-Signature-53", "X-DocuSign-Signature-54", "X-DocuSign-Signature-55", "X-DocuSign-Signature-56", "X-DocuSign-Signature-57", "X-DocuSign-Signature-58", "X-DocuSign-Signature-59", "X-DocuSign-Signature-60", "X-DocuSign-Signature-61", "X-DocuSign-Signature-62", "X-DocuSign-Signature-63", "X-DocuSign-Signature-64", "X-DocuSign-Signature-65", "X-DocuSign-Signature-66", "X-DocuSign-Signature-67", "X-DocuSign-Signature-68", "X-DocuSign-Signature-69", "X-DocuSign-Signature-70", "X-DocuSign-Signature-71", "X-DocuSign-Signature-72", "X-DocuSign-Signature-73", "X-DocuSign-Signature-74", "X-DocuSign-Signature-75", "X-DocuSign-Signature-76", "X-DocuSign-Signature-77", "X-DocuSign-Signature-78", "X-DocuSign-Signature-79", "X-DocuSign-Signature-80", "X-DocuSign-Signature-81", "X-DocuSign-Signature-82", "X-DocuSign-Signature-83", "X-DocuSign-Signature-84", "X-DocuSign-Signature-85", "X-DocuSign-Signature-86", "X-DocuSign-Signature-87", "X-DocuSign-Signature-88", "X-DocuSign-Signature-89", "X-DocuSign-Signature-90", "X-DocuSign-Signature-91", "X-DocuSign-Signature-92", "X-DocuSign-Signature-93", "X-DocuSign-Signature-94", "X-DocuSign-Signature-95", "X-DocuSign-Signature-96", "X-DocuSign-Signature-97", "X-DocuSign-Signature-98", "X-DocuSign-Signature-99", "X-DocuSign-Signature-100"];
            readonly header_format: "{signature}";
            readonly signed_content: "{body}";
        }];
        readonly fields: {
            readonly event: "{body.event}";
        };
        readonly instructions: readonly ["In Docusign, open Admin, then Connect, and on the Connect Keys tab choose Add Secret Key. Copy the key when it is shown.", "On the Configurations tab, open or create a custom configuration.", "Enter this as the URL to publish to: {events_url}", "Choose the JSON SIM event format and the events to send.", "Under Integration and Security Settings select Include HMAC Signature, then save the configuration.", "Copy the key into the box below."];
    };
    readonly elevenlabs: {
        readonly name: "ElevenLabs";
        readonly setup: "import";
        readonly verify: readonly [{
            readonly type: "hmac_sha256";
            readonly encoding: "hex";
            readonly header: "ElevenLabs-Signature";
            readonly header_format: "t={timestamp},v0={signature}";
            readonly signed_content: "{timestamp}.{body}";
            readonly timestamp: {
                readonly unit: "s";
                readonly tolerance_seconds: 1800;
            };
        }];
        readonly fields: {
            readonly event: "{body.type}";
            readonly account: "{body.data.agent_id}";
        };
        readonly instructions: readonly ["Create a workspace webhook that uses HMAC authentication and point it at {events_url}.", "Copy the generated signing secret. Use per-agent post-call transcription overrides when delivery should cover only selected agents. The workspace default applies to all agents.", "Return HTTP 200 for a successful delivery. The payload can contain conversation transcripts, analysis, and personal data."];
    };
    readonly exa: {
        readonly name: "Exa";
        readonly setup: "import";
        readonly verify: readonly [{
            readonly type: "hmac_sha256";
            readonly encoding: "hex";
            readonly header: "Exa-Signature";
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
        readonly instructions: readonly ["Create a Websets webhook with the desired event and the final HTTPS endpoint: {events_url}", "Save the returned signing secret. Exa treats redirected deliveries as failures."];
    };
    readonly "facebook-messenger": {
        readonly name: "Facebook Messenger";
        readonly setup: "import";
        readonly verify: readonly [{
            readonly type: "hmac_sha256";
            readonly encoding: "hex";
            readonly header: "X-Hub-Signature-256";
            readonly header_format: "sha256={signature}";
            readonly signed_content: "{body}";
        }];
        readonly fields: {
            readonly id: "{event.message.mid}";
            readonly account: "{event.recipient.id}";
        };
        readonly batch: {
            readonly outer: "entry";
            readonly inner: "messaging";
        };
        readonly handshake: {
            readonly kind: "query";
            readonly field: "hub.challenge";
            readonly token: "hub.verify_token";
            readonly values: {
                readonly "hub.mode": "subscribe";
            };
            readonly response: {
                readonly status: 200;
                readonly headers: {
                    readonly "Content-Type": "text/plain";
                };
            };
        };
        readonly instructions: readonly ["Copy the App Secret of your Meta app from the Meta App Dashboard into the box below and connect.", "In the App Dashboard, go to Products, Messenger, Settings, and enter this address in the Callback URL field: {events_url}", "Enter the same verification token configured on the receiver, then choose Verify and save. The verification token is separate from the App Secret.", "Subscribe the Page to the messages field."];
        readonly signedEventKeys: readonly ["message", "delivery"];
    };
    readonly fathom: {
        readonly name: "Fathom";
        readonly setup: "import";
        readonly secretPrefixes: readonly ["whsec_"];
        readonly verify: readonly [{
            readonly type: "standard_webhooks";
            readonly tolerance_seconds: 300;
        }];
        readonly fields: {
            readonly id: "{header.webhook-id}";
        };
        readonly fieldFormats: {
            readonly id: "opaque_id";
        };
        readonly instructions: readonly ["Set the webhook URL in Fathom User Settings to {events_url}.", "Choose which recordings trigger deliveries and which meeting data they include. Include only the fields needed by this workflow.", "Copy the signing secret including its whsec_ prefix."];
    };
    readonly firecrawl: {
        readonly name: "Firecrawl";
        readonly setup: "import";
        readonly verify: readonly [{
            readonly type: "hmac_sha256";
            readonly credential: "webhook_secret";
            readonly encoding: "hex";
            readonly header: "X-Firecrawl-Signature";
            readonly header_format: "sha256={signature}";
            readonly signed_content: "{body}";
        }];
        readonly fields: {
            readonly event: "{body.type}";
            readonly id: "{body.webhookId}";
        };
        readonly fieldFormats: {
            readonly id: "uuid";
        };
        readonly instructions: readonly ["In a Firecrawl job request that supports callbacks, set the webhook URL and select the events to send.", "Copy the webhook signing secret from the Advanced tab in Firecrawl account settings."];
    };
    readonly ghost: {
        readonly name: "Ghost";
        readonly setup: "import";
        readonly verify: readonly [{
            readonly type: "hmac_sha256";
            readonly encoding: "hex";
            readonly header: "X-Ghost-Signature";
            readonly header_format: "sha256={signature},t={timestamp}";
            readonly signed_content: "{body}{timestamp}";
            readonly timestamp: {
                readonly unit: "ms";
                readonly tolerance_seconds: "host";
            };
        }];
        readonly fields: {
            readonly event: "{body.event}";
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
            readonly claimedEvent: "{header.X-GitHub-Event}.{body.action}";
            readonly claimedEventFallback: "{header.X-GitHub-Event}";
            readonly claimedId: "{header.X-GitHub-Delivery}";
            readonly account: "{body.repository.id}";
        };
        readonly idFromSignature: true;
        readonly eventShapes: readonly [{
            readonly value: "issue_comment.{body.action}";
            readonly objects: readonly ["issue", "comment"];
            readonly absent: readonly ["pull_request", "review", "thread"];
            readonly when: {
                readonly action: readonly ["created", "deleted", "edited", "pinned", "unpinned"];
            };
        }, {
            readonly value: "pull_request.{body.action}";
            readonly objects: readonly ["pull_request"];
            readonly absent: readonly ["comment", "review", "thread"];
            readonly when: {
                readonly action: readonly ["assigned", "auto_merge_disabled", "auto_merge_enabled", "closed", "converted_to_draft", "demilestoned", "dequeued", "edited", "enqueued", "labeled", "locked", "milestoned", "opened", "ready_for_review", "reopened", "review_request_removed", "review_requested", "stacked", "synchronize", "unassigned", "unlabeled", "unlocked"];
            };
        }, {
            readonly value: "issues.{body.action}";
            readonly objects: readonly ["issue"];
            readonly absent: readonly ["comment", "pull_request"];
            readonly when: {
                readonly action: readonly ["assigned", "closed", "deleted", "demilestoned", "edited", "field_added", "field_removed", "labeled", "locked", "milestoned", "opened", "pinned", "reopened", "status_changed", "transferred", "typed", "unassigned", "unlabeled", "unlocked", "unpinned", "untyped"];
            };
        }];
        readonly fieldFormats: {
            readonly account: "positive_integer";
        };
        readonly instructions: readonly ["In the repository or organization, open Settings, then Webhooks, and choose Add webhook.", "Payload URL: {events_url}", "Set the content type to application/json.", "Enter the webhook secret, choose which events to send, and save."];
    };
    readonly gitlab: {
        readonly name: "GitLab";
        readonly setup: "import";
        readonly secretPrefixes: readonly ["whsec_"];
        readonly verify: readonly [{
            readonly type: "standard_webhooks";
            readonly tolerance_seconds: 300;
        }];
        readonly fields: {
            readonly event: "{body.object_kind}";
            readonly eventFallback: "{body.event_name}";
            readonly id: "{header.webhook-id}";
        };
        readonly fieldFormats: {
            readonly id: "opaque_id";
        };
        readonly instructions: readonly ["In the project or group, select Settings, Webhooks, and Add new webhook.", "In URL, paste: {events_url}", "Generate a signing token, then copy it into the receiver’s signing secret field.", "Select the triggers that should send events and keep the standard JSON payload.", "Add the webhook."];
    };
    readonly gocardless: {
        readonly name: "GoCardless";
        readonly setup: "import";
        readonly verify: readonly [{
            readonly type: "hmac_sha256";
            readonly encoding: "hex";
            readonly header: "Webhook-Signature";
            readonly header_format: "{signature}";
            readonly signed_content: "{body}";
        }];
        readonly fields: {
            readonly event: "{event.resource_type}.{event.action}";
            readonly id: "{event.id}";
            readonly account: "{event.links.organisation}";
        };
        readonly batch: {
            readonly outer: "events";
        };
        readonly fieldFormats: {
            readonly id: "opaque_id";
            readonly account: "opaque_id";
        };
        readonly instructions: readonly ["In Developers, open Webhooks and add the HTTPS endpoint: {events_url}", "Open the endpoint and copy the endpoint secret."];
    };
    readonly "goto-webinar": {
        readonly name: "GoTo Webinar";
        readonly setup: "import";
        readonly verify: readonly [{
            readonly type: "hmac_sha256";
            readonly encoding: "base64";
            readonly header: "X-Webhook-Signature";
            readonly header_format: "{signature}";
            readonly signed_content: "{header.X-Webhook-Signature-Timestamp}:{body}";
            readonly timestamp: {
                readonly value: "{header.X-Webhook-Signature-Timestamp}";
                readonly unit: "ms";
                readonly tolerance_seconds: "host";
            };
        }];
        readonly fields: {
            readonly event: "{body.eventName}";
            readonly id: "{body.eventKey}";
            readonly account: "{body.webinarCreatorKey}";
        };
        readonly fieldFormats: {
            readonly account: "positive_int64";
        };
        readonly instructions: readonly ["Create the webhook secret key for the developer app and store the active key as the signing secret.", "Create and activate the app webhook using this callback URL: {events_url}", "Subscribe the organizer to the active webhook for the intended event."];
    };
    readonly grafana: {
        readonly name: "Grafana";
        readonly setup: "import";
        readonly verify: readonly [{
            readonly type: "hmac_sha256";
            readonly encoding: "hex";
            readonly header: "X-Grafana-Alerting-Signature";
            readonly header_format: "{signature}";
            readonly signed_content: "{timestamp}:{body}";
            readonly timestamp: {
                readonly value: "{header.X-Grafana-Alerting-Timestamp}";
                readonly unit: "s";
                readonly tolerance_seconds: 300;
            };
        }];
        readonly fields: {
            readonly event: "{body.status}";
        };
        readonly instructions: readonly ["In Alerting > Contact points add a Webhook contact point with this HTTPS URL: {events_url}", "Open HMAC Signature. Enter the shared secret. Use X-Grafana-Alerting-Signature for the signature header and set X-Grafana-Alerting-Timestamp as the timestamp header.", "Keep the standard notification payload for firing and resolved events. Send the contact point test and review its receipt."];
    };
    readonly granola: {
        readonly name: "Granola";
        readonly setup: "import";
        readonly secretPrefixes: readonly ["whsec_"];
        readonly verify: readonly [{
            readonly type: "standard_webhooks";
            readonly tolerance_seconds: 300;
        }];
        readonly fields: {
            readonly event: "{body.event_type}";
            readonly id: "{body.event_id}";
        };
        readonly equalFields: readonly [readonly ["header.webhook-id", "body.event_id"]];
        readonly fieldFormats: {
            readonly id: "opaque_id";
        };
        readonly instructions: readonly ["In Granola, open Settings, then Connectors and Webhooks. Choose the notes and events to receive.", "Paste the receiver URL: {events_url}", "Copy the endpoint's signing secret when Granola displays it."];
    };
    readonly heroku: {
        readonly name: "Heroku";
        readonly setup: "import";
        readonly verify: readonly [{
            readonly type: "hmac_sha256";
            readonly encoding: "base64";
            readonly header: "Heroku-Webhook-Hmac-SHA256";
            readonly header_format: "{signature}";
            readonly signed_content: "{body}";
        }];
        readonly fields: {
            readonly event: "{body.resource}.{body.action}";
            readonly id: "{body.id}";
        };
        readonly fieldFormats: {
            readonly id: "uuid";
        };
        readonly instructions: readonly ["Subscribe the app to the api:app entity using this HTTPS callback URL: {events_url}", "Set or save the signing secret when creating the subscription.", "Select app.update on the receiver. The api:app subscription also sends other app actions.", "Use the sync notification level if Heroku should retry failed deliveries."];
    };
    readonly heygen: {
        readonly name: "HeyGen";
        readonly setup: "import";
        readonly verify: readonly [{
            readonly type: "hmac_sha256";
            readonly encoding: "hex";
            readonly header: "signature";
            readonly header_format: "{signature}";
            readonly signed_content: "{body}";
        }];
        readonly fields: {
            readonly event: "{body.event_type}";
            readonly claimedId: "{header.x-heygen-event-id}";
        };
        readonly instructions: readonly ["Register an HTTPS webhook endpoint and choose the events it should deliver.", "Keep the signing secret returned when you create the endpoint."];
    };
    readonly hibob: {
        readonly name: "HiBob";
        readonly setup: "import";
        readonly verify: readonly [{
            readonly type: "hmac_sha512";
            readonly encoding: "base64";
            readonly header: "Bob-Signature";
            readonly header_format: "{signature}";
            readonly signed_content: "{body}";
        }];
        readonly fields: {
            readonly event: "{body.type}";
            readonly account: "{body.companyId}";
        };
        readonly fieldFormats: {
            readonly account: "positive_int64";
        };
        readonly instructions: readonly ["Configure a v2 webhook in Bob and copy its signing token.", "Bob sends a setup ping and expects an HTTP 200 response before sending events."];
    };
    readonly "hugging-face": {
        readonly name: "Hugging Face";
        readonly setup: "import";
        readonly verify: readonly [];
        readonly fields: {
            readonly claimedEvent: "{body.event.action}.{body.event.scope}";
            readonly claimedId: "{header.Webhook-Id}";
        };
        readonly instructions: readonly ["Open Webhooks in your Hugging Face account settings and choose New webhook.", "Enter this address as the target URL: {events_url}", "Select the repositories or owners and event types to watch. Enter the same secret in the webhook's Secret field and save."];
        readonly sharedToken: {
            readonly header: "X-Webhook-Secret";
            readonly maxLength: 512;
        };
    };
    readonly incidentio: {
        readonly name: "incident.io";
        readonly setup: "import";
        readonly secretPrefixes: readonly ["whsec_"];
        readonly verify: readonly [{
            readonly type: "standard_webhooks";
            readonly tolerance_seconds: "host";
        }];
        readonly fields: {
            readonly event: "{body.event_type}";
            readonly id: "{header.webhook-id}";
        };
        readonly instructions: readonly ["In incident.io, open Settings, then Webhooks, and create a webhook endpoint.", "URL: {events_url}", "Copy the endpoint's Signing secret into the box below."];
    };
    readonly intercom: {
        readonly name: "Intercom";
        readonly setup: "import";
        readonly verify: readonly [{
            readonly type: "hmac_sha1";
            readonly encoding: "hex";
            readonly header: "X-Hub-Signature";
            readonly header_format: "sha1={signature}";
            readonly signed_content: "{body}";
        }];
        readonly fields: {
            readonly event: "{body.topic}";
            readonly id: "{body.id}";
        };
        readonly handshake: {
            readonly kind: "head";
        };
        readonly instructions: readonly ["Open your app in the Developer Hub (app.intercom.com/a/apps/_/developer-hub) and, under the Configure menu, select Webhooks.", "Enter this as the endpoint URL: {events_url}", "Choose the topics to receive from the Webhook topics dropdown. If a topic shows a permissions error, select the permission it names on the app's Authentication page.", "Click Save. Notifications then arrive from every workspace where the app is installed.", "On the app's Basic Information page, copy the client secret into the box below."];
    };
    readonly lemonsqueezy: {
        readonly name: "Lemon Squeezy";
        readonly setup: "import";
        readonly verify: readonly [{
            readonly type: "hmac_sha256";
            readonly encoding: "hex";
            readonly header: "X-Signature";
            readonly header_format: "{signature}";
            readonly signed_content: "{body}";
        }];
        readonly fields: {
            readonly event: "{body.meta.event_name}";
        };
        readonly instructions: readonly ["In the Lemon Squeezy dashboard open Settings, then Webhooks, and add a webhook (or create one through the API).", "Set the callback URL to {events_url}.", "Choose a signing secret of 6 to 40 characters, paste the same value into the box below, and pick the events to send."];
    };
    readonly line: {
        readonly name: "LINE";
        readonly setup: "import";
        readonly verify: readonly [{
            readonly type: "hmac_sha256";
            readonly encoding: "base64";
            readonly header: "x-line-signature";
            readonly header_format: "{signature}";
            readonly signed_content: "{body}";
        }];
        readonly fields: {
            readonly event: "{event.type}";
            readonly id: "{event.webhookEventId}";
            readonly account: "{body.destination}";
        };
        readonly batch: {
            readonly outer: "events";
        };
        readonly fieldFormats: {
            readonly id: "opaque_id";
        };
        readonly instructions: readonly ["Copy the channel secret from the channel's Basic settings tab into the box below and connect.", "On the channel's Messaging API tab, enter this as the Webhook URL: {events_url}", "Turn on Use webhook, and choose Verify. LINE's check is an empty list of events, which is answered for you."];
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
            readonly event: "{body.type}.{body.action}";
            readonly claimedId: "{header.Linear-Delivery}";
            readonly account: "{body.organizationId}";
        };
        readonly idBodyTimestamp: "webhookTimestamp";
        readonly fieldFormats: {
            readonly account: "uuid";
        };
        readonly instructions: readonly ["In Linear, open Settings, then API, and choose New webhook.", "URL: {events_url}", "Give it a label, choose the teams and the kinds of data to send, and save.", "Open the new webhook and copy its signing secret into the box below."];
    };
    readonly linq: {
        readonly name: "Linq";
        readonly setup: "import";
        readonly secretPrefixes: readonly ["whsec_"];
        readonly verify: readonly [{
            readonly type: "standard_webhooks";
            readonly tolerance_seconds: 300;
        }];
        readonly fields: {
            readonly event: "{body.event_type}";
            readonly id: "{body.event_id}";
            readonly account: "{body.partner_id}";
        };
        readonly instructions: readonly ["Use this callback URL when creating the subscription from the Linq dashboard or Partner API: {events_url}", "Subscribe to incoming messages and copy the signing secret returned on creation.", "Bind the receiver to the Linq partner ID in the signed event envelope."];
    };
    readonly loops: {
        readonly name: "Loops";
        readonly setup: "import";
        readonly secretPrefixes: readonly ["whsec_"];
        readonly verify: readonly [{
            readonly type: "standard_webhooks";
            readonly tolerance_seconds: 300;
        }];
        readonly fields: {
            readonly event: "{body.eventName}";
            readonly id: "{header.webhook-id}";
        };
        readonly fieldFormats: {
            readonly id: "opaque_id";
        };
        readonly instructions: readonly ["In Settings, then Webhooks, enter this receiver URL: {events_url}", "Enable the desired events and copy the signing secret shown there. Loops keeps the previous secret valid for 24 hours after rotation.", "Send a test from Webhooks settings to check delivery. The signed testing.testEvent payload is for receiver setup."];
    };
    readonly mindee: {
        readonly name: "Mindee";
        readonly setup: "import";
        readonly verify: readonly [{
            readonly type: "hmac_sha256";
            readonly encoding: "hex";
            readonly header: "X-Signature";
            readonly header_format: "{signature}";
            readonly signed_content: "{body}";
        }];
        readonly fields: {};
        readonly instructions: readonly ["In Mindee V2, open the intended model, select Webhooks, and choose Add Webhook.", "Use this callback URL: {events_url}", "Copy the endpoint's Signing Secret and its webhook ID. Use the webhook ID when submitting jobs that should deliver to this endpoint."];
    };
    readonly mux: {
        readonly name: "Mux";
        readonly setup: "import";
        readonly verify: readonly [{
            readonly type: "hmac_sha256";
            readonly encoding: "hex";
            readonly header: "Mux-Signature";
            readonly header_format: "t={timestamp},v1={signature}";
            readonly signed_content: "{timestamp}.{body}";
            readonly timestamp: {
                readonly unit: "s";
                readonly tolerance_seconds: "host";
            };
        }];
        readonly fields: {
            readonly event: "{body.type}";
            readonly id: "{body.id}";
            readonly account: "{body.environment.id}";
        };
        readonly instructions: readonly ["In the Mux Dashboard, open Settings, Webhooks (dashboard.mux.com/settings/webhooks), in the environment whose events you want.", "Enter this as the webhook URL: {events_url}", "Copy the webhook's signing secret into the box below."];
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
        readonly handshake: {
            readonly kind: "capture";
            readonly field: "verification_token";
        };
        readonly instructions: readonly ["Open your integration at app.notion.com/developers/connections and go to the Webhooks tab.", "Choose Create a subscription and enter this URL: {events_url}", "Select the event types and create the subscription.", "Notion sends a one-time verification token here. Copy it from this page.", "Back in Notion, choose Verify, paste the token, and confirm."];
    };
    readonly okta: {
        readonly name: "Okta";
        readonly setup: "generate";
        readonly verify: readonly [];
        readonly fields: {};
        readonly notificationPoll: {
            readonly event: "group.user_membership.add";
            readonly poll: "group_membership_additions";
            readonly registrationToken: true;
            readonly catchUpSeconds: 60;
            readonly inputs: readonly [];
        };
        readonly instructions: readonly ["Connect an Okta Management API credential that can manage event hooks and read the System Log.", "Event hooks require one-time verification of the callback endpoint.", "Incoming notifications wake the polling recipe for additions to groups."];
        readonly sharedToken: {
            readonly header: "Authorization";
            readonly maxLength: 512;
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
        readonly instructions: readonly ["In Paddle, go to Events > Notifications and click New destination.", "Enter a description, choose the notification type webhook endpoint (URL), and set the API version and usage type.", "Enter this as the URL: {events_url}", "Choose the events you want to receive; only the events you check are sent.", "Click Save destination.", "Paddle's page documents the destination's secret key only in the API response that creates it (endpoint_secret_key, beginning pdl_ntfset_). Copy it into the box below."];
    };
    readonly pagerduty: {
        readonly name: "PagerDuty";
        readonly setup: "import";
        readonly verify: readonly [{
            readonly type: "hmac_sha256";
            readonly encoding: "hex";
            readonly header: "X-PagerDuty-Signature";
            readonly header_format: "v1={signature}";
            readonly header_separator: ",";
            readonly signed_content: "{body}";
        }];
        readonly fields: {
            readonly event: "{body.event.event_type}";
            readonly id: "{body.event.id}";
        };
        readonly instructions: readonly ["Create a webhook subscription with PagerDuty's Webhook Subscriptions API (POST /webhook_subscriptions). Give it the event types to send, a filter, and this as the destination URL: {events_url}", "Copy the unique signing secret into the box below. PagerDuty shows it in the creation response or the dashboard confirmation."];
    };
    readonly photon: {
        readonly name: "Photon";
        readonly setup: "import";
        readonly secretPrefixes: readonly ["whsec_"];
        readonly verify: readonly [{
            readonly type: "standard_webhooks";
            readonly tolerance_seconds: 300;
        }];
        readonly fields: {
            readonly event: "{body.type}";
            readonly id: "{body.id}";
            readonly account: "{body.app_installation_id}:{body.data.organizationId}";
        };
        readonly equalFields: readonly [readonly ["header.webhook-id", "body.id"], readonly ["body.data.projectId", "body.data.object.projectId"]];
        readonly instructions: readonly ["Set the registered App's Event webhook URL to {events_url} and subscribe to incoming messages.", "Copy the App's signing secret including its whsec_ prefix.", "Bind the receiver to the approved installation ID and organization ID, joined with a colon."];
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
        readonly instructions: readonly ["In Polar, open Settings, Webhooks and click Add Endpoint.", "Enter this as the URL: {events_url}", "Leave the delivery format on Raw, which sends JSON.", "Select the events you want to receive and click Create webhook.", "Open the endpoint and click Copy Secret. Polar generates the secret when it creates the endpoint; you cannot set your own. Secrets generated on or after 8 September 2026, 00:00 UTC follow Standard Webhooks; the endpoint page in the dashboard shows which scheme applies.", "Paste the secret into the box below."];
    };
    readonly pusher: {
        readonly name: "Pusher Channels";
        readonly setup: "import";
        readonly verify: readonly [{
            readonly type: "hmac_sha256";
            readonly encoding: "hex";
            readonly header: "X-Pusher-Signature";
            readonly header_format: "{signature}";
            readonly signed_content: "{body}";
            readonly timestamp: {
                readonly unit: "ms";
                readonly value: "{body.time_ms}";
                readonly tolerance_seconds: 300;
            };
        }];
        readonly fields: {
            readonly event: "{event.name}";
        };
        readonly batch: {
            readonly outer: "events";
        };
        readonly instructions: readonly ["In the Channels app dashboard, open Webhooks and add the URL {events_url}.", "Choose the event types to deliver. Use the secret of the app token that signs the deliveries."];
    };
    readonly quickbooks: {
        readonly name: "QuickBooks Online";
        readonly setup: "import";
        readonly verify: readonly [{
            readonly type: "hmac_sha256";
            readonly encoding: "base64";
            readonly header: "intuit-signature";
            readonly header_format: "{signature}";
            readonly signed_content: "{body}";
        }];
        readonly fields: {
            readonly event: "{event.type}";
            readonly id: "{event.id}";
            readonly account: "{event.intuitaccountid}";
        };
        readonly batch: {
            readonly outer: "";
        };
        readonly instructions: readonly ["Sign in to your Intuit developer account, choose My Hub, then App dashboard, and open the app.", "In the left navigation pane choose Webhooks, then Production for a live app or Development for sandbox and testing.", "Enter this as the Endpoint URL: {events_url}", "Open the Show webhooks dropdown, review the events and operations, and select the ones you want.", "Choose Save. The first notification can take up to five minutes to arrive.", "Copy the Verifier Token shown on the same page into the box below."];
    };
    readonly razorpay: {
        readonly name: "Razorpay";
        readonly setup: "import";
        readonly verify: readonly [{
            readonly type: "hmac_sha256";
            readonly encoding: "hex";
            readonly header: "X-Razorpay-Signature";
            readonly header_format: "{signature}";
            readonly signed_content: "{body}";
        }];
        readonly fields: {
            readonly event: "{body.event}";
            readonly claimedId: "{header.x-razorpay-event-id}";
        };
        readonly instructions: readonly ["In the Razorpay Dashboard, go to Accounts & Settings, then under Website and app settings click Webhooks.", "Click Add New Webhook.", "In the Webhook Setup pop-up, enter this as the URL: {events_url}", "Enter a Secret (optional on Razorpay's side, but needed here to verify deliveries) and paste the same value into the box below.", "Enter an Alert Email, which receives notices of failures and deactivation.", "Under Active Events, select the events you want.", "Click Create Webhook."];
    };
    readonly render: {
        readonly name: "Render";
        readonly setup: "import";
        readonly secretPrefixes: readonly ["whsec_"];
        readonly verify: readonly [{
            readonly type: "standard_webhooks";
            readonly tolerance_seconds: 300;
        }];
        readonly fields: {
            readonly event: "{body.type}";
            readonly id: "{body.data.id}";
            readonly account: "{body.data.serviceId}";
        };
        readonly equalFields: readonly [readonly ["header.webhook-id", "body.data.id"]];
        readonly fieldFormats: {
            readonly id: "opaque_id";
            readonly account: "opaque_id";
        };
        readonly instructions: readonly ["In the Render Dashboard open Integrations, then Webhooks, and choose Create Webhook.", "Enter a name and this URL: {events_url}", "Select the events to send, then create the webhook.", "On the webhook's Settings page copy the signing secret (it begins whsec_) into the box below."];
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
        readonly instructions: readonly ["In the Resend dashboard, open the Webhooks page (resend.com/webhooks) and choose Add Webhook.", "Enter this as the endpoint URL: {events_url}", "Select the events you want to receive, then create the webhook.", "On the webhook's details page, copy the signing secret (it begins whsec_) into the box below."];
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
        readonly instructions: readonly ["Open the Dev Dashboard (dev.shopify.com/dashboard), choose Apps, and select the app that is installed on your store. To make one, choose Create app, then Start from Dev Dashboard, name it, create a version whose Scopes cover the topics you want, choose Release, and then Install app on your store.", "Subscribe the app to the webhook topics you want, such as orders/create, with this address as the destination: {events_url}", "Shopify documents two ways to subscribe. With Shopify CLI, add a [[webhooks.subscriptions]] block to the app's shopify.app.toml, with topics set to the list of topics and uri set to the address above, then run shopify app deploy. Or call the GraphQL Admin API mutation webhookSubscriptionCreate with the topic (written like ORDERS_CREATE) and a webhookSubscription whose uri is the address above.", "Use a webhook subscription, not an [[events.subscription]] block. Shopify's newer Events deliveries carry differently named headers and are not accepted here.", "In the Dev Dashboard, open the app's Settings and copy the Client secret under Credentials into the box below."];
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
        readonly handshake: {
            readonly kind: "response";
            readonly field: "challenge";
            readonly values: {
                readonly "{body.type}": "url_verification";
            };
            readonly response: {
                readonly status: 200;
                readonly headers: {
                    readonly "Content-Type": "text/plain";
                };
            };
        };
        readonly instructions: readonly ["Open your Slack app's settings at api.slack.com/apps. On Basic Information, copy the Signing Secret into the box below and connect.", "Open Event Subscriptions and switch Enable Events on.", "Enter this address as the Request URL: {events_url}", "Slack posts a challenge to that address straight away and it is answered for you. Wait for the green check mark; if the first attempt timed out, choose Retry.", "Under Subscribe to bot events, or under the workspace events section for events seen by the people who authorized the app, add the event types to receive, and save.", "If an event type needs a scope the app does not have yet, add the scope under OAuth & Permissions and reinstall the app to the workspace."];
    };
    readonly smartlead: {
        readonly name: "Smartlead";
        readonly setup: "import";
        readonly secretPrefixes: readonly ["whsec_"];
        readonly verify: readonly [{
            readonly type: "standard_webhooks";
            readonly tolerance_seconds: 300;
        }];
        readonly fields: {
            readonly event: "{body.event_type}";
            readonly id: "{header.webhook-id}";
        };
        readonly fieldFormats: {
            readonly id: "opaque_id";
        };
        readonly instructions: readonly ["Create an HTTPS JSON webhook with the desired events and this destination: {events_url}", "Save the webhook. Edit it, open Security, select Signing secret, and click Enable signing.", "Copy the generated secret, including whsec_. The payload may include lead contact information and message contents.", "If you send a test delivery, use the saved URL so it is signed. Check the signed is_test field before taking any business action."];
    };
    readonly square: {
        readonly name: "Square";
        readonly setup: "import";
        readonly verify: readonly [{
            readonly type: "hmac_sha256";
            readonly encoding: "base64";
            readonly header: "x-square-hmacsha256-signature";
            readonly header_format: "{signature}";
            readonly signed_content: "{url}{body}";
        }];
        readonly fields: {
            readonly event: "{body.type}";
            readonly id: "{body.event_id}";
        };
        readonly instructions: readonly ["In the Square Developer Console open your application and choose Open.", "In the left pane, under Webhooks, choose Subscriptions, then Add subscription.", "Enter a name and this as the notification URL: {events_url}", "Pick an API version that includes the events you need, select those events and choose Save.", "Open the subscription you created to see its Endpoint Details, choose Show in the Signature Key box, and copy the key into the box below."];
    };
    readonly squarespace: {
        readonly name: "Squarespace";
        readonly setup: "import";
        readonly verify: readonly [{
            readonly type: "hmac_sha256";
            readonly encoding: "hex";
            readonly secret: {
                readonly decode: "hex";
            };
            readonly header: "Squarespace-Signature";
            readonly header_format: "{signature}";
            readonly signed_content: "{body}";
        }];
        readonly fields: {
            readonly event: "{body.topic}";
            readonly id: "{body.id}";
            readonly account: "{body.websiteId}";
        };
        readonly instructions: readonly ["Create a Webhook Subscription with an OAuth token for the selected website and event topics.", "Set the subscription endpoint to {events_url}.", "Enter the hexadecimal signing secret returned by the create response."];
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
        readonly instructions: readonly ["In the Stripe Dashboard, open the Webhooks tab in Workbench (dashboard.stripe.com/webhooks) and choose Create an event destination.", "Select Your account to receive events from your own account.", "Choose the payload format, Thin or Snapshot. For Snapshot, also select the API version.", "Select the event types to send, then Continue, and choose Webhook endpoint as the destination type.", "Continue, and enter this as the Endpoint URL: {events_url}", "On the destination's page, choose Reveal secret and copy the signing secret (it begins whsec_) into the box below."];
    };
    readonly tally: {
        readonly name: "Tally";
        readonly setup: "import";
        readonly verify: readonly [{
            readonly type: "hmac_sha256";
            readonly encoding: "base64";
            readonly header: "Tally-Signature";
            readonly header_format: "{signature}";
            readonly signed_content: "{body}";
        }];
        readonly fields: {
            readonly event: "{body.eventType}";
            readonly id: "{body.eventId}";
        };
        readonly instructions: readonly ["Publish the form, open its Integrations tab, and choose Connect for Webhooks.", "Endpoint URL: {events_url}", "Turn on the signing secret option and enter the signing secret, then save."];
    };
    readonly telegram: {
        readonly name: "Telegram";
        readonly setup: "generate";
        readonly verify: readonly [];
        readonly fields: {
            readonly claimedId: "{body.update_id}";
        };
        readonly instructions: readonly ["Choose a secret token of 1 to 256 characters (letters, digits, underscore, hyphen), paste it into the box below and connect.", "Call setWebhook for your bot with url set to this address and secret_token set to the same secret: {events_url}", "Telegram then sends every update to that address as an HTTPS POST with the header X-Telegram-Bot-Api-Secret-Token holding the secret."];
        readonly sharedToken: {
            readonly header: "X-Telegram-Bot-Api-Secret-Token";
            readonly maxLength: 256;
        };
        readonly claimedEventKeys: readonly ["message", "edited_message", "channel_post", "edited_channel_post", "business_connection", "business_message", "edited_business_message", "deleted_business_messages", "guest_message", "message_reaction", "message_reaction_count", "inline_query", "chosen_inline_result", "callback_query", "widget_query", "shared_widget_query", "shipping_query", "pre_checkout_query", "purchased_paid_media", "poll", "poll_answer", "my_chat_member", "chat_member", "chat_join_request", "chat_boost", "removed_chat_boost", "managed_bot", "subscription", "stopped_message_generation"];
    };
    readonly telnyx: {
        readonly name: "Telnyx";
        readonly setup: "import";
        readonly verify: readonly [{
            readonly type: "ed25519";
            readonly encoding: "base64";
            readonly header: "Telnyx-Signature-Ed25519";
            readonly header_format: "{signature}";
            readonly signed_content: "{header.Telnyx-Timestamp}|{body}";
            readonly secret: {
                readonly decode: "base64";
            };
            readonly timestamp: {
                readonly value: "{header.Telnyx-Timestamp}";
                readonly unit: "s";
                readonly tolerance_seconds: 300;
            };
            readonly timestampHeader: "Telnyx-Timestamp";
            readonly toleranceSeconds: 300;
            readonly keyEncoding: "base64";
            readonly timestampDelimiter: "|";
        }];
        readonly fields: {
            readonly event: "{body.data.event_type}";
            readonly id: "{body.data.id}";
            readonly account: "{body.data.payload.messaging_profile_id}";
        };
        readonly fieldFormats: {
            readonly id: "uuid";
            readonly account: "uuid";
        };
        readonly instructions: readonly ["Paste this delivery URL into the messaging profile's webhook settings: {events_url}", "Copy the Base64 webhook public key from Mission Control and bind the receiver to the intended messaging profile ID."];
    };
    readonly "toggl-track": {
        readonly name: "Toggl Track";
        readonly setup: "import";
        readonly verify: readonly [{
            readonly type: "hmac_sha256";
            readonly encoding: "hex";
            readonly header: "X-Webhook-Signature-256";
            readonly header_format: "sha256={signature}";
            readonly signed_content: "{body}";
        }];
        readonly fields: {};
        readonly instructions: readonly ["In Toggl Track, open Integrations → Webhooks and select the workspace and events for the subscription.", "Use this callback URL: {events_url}", "Enter a signing secret or copy the generated Signing Secret for this subscription.", "Complete Toggl Track's asynchronous validation using the validation code from the PING delivery."];
    };
    readonly twilio: {
        readonly name: "Twilio";
        readonly setup: "import";
        readonly verify: readonly [{
            readonly type: "hmac_sha1";
            readonly encoding: "base64";
            readonly header: "X-Twilio-Signature";
            readonly header_format: "{signature}";
            readonly signed_content: "{url}{form_sorted}";
            readonly reject_url_query_parameter: "bodySHA256";
        }];
        readonly fields: {};
        readonly instructions: readonly ["Use the account's Primary Auth Token from the Twilio Console dashboard to verify the default form signature.", "Register the exact HTTPS callback address ({events_url}) for a form POST and supply that address to the verifier.", "This verifier returns canonical signature proof only. Twilio also documents shared keys and the JSON bodySHA256 variant, which require separate verification."];
    };
    readonly typeform: {
        readonly name: "Typeform";
        readonly setup: "import";
        readonly verify: readonly [{
            readonly type: "hmac_sha256";
            readonly encoding: "base64";
            readonly header: "Typeform-Signature";
            readonly header_format: "sha256={signature}";
            readonly signed_content: "{body}";
        }];
        readonly fields: {
            readonly event: "{body.event_type}";
            readonly id: "{body.event_id}";
            readonly account: "{body.form_response.form_id}";
        };
        readonly instructions: readonly ["Create the webhook for one form with PUT https://api.typeform.com/forms/{form_id}/webhooks/{tag}, using a personal token or an OAuth access token that has the webhooks:write scope as a bearer token.", "Send a JSON body with url set to {events_url} and enabled set to true. The address must use https.", "Set secret in the same body to the signing secret you entered here."];
    };
    readonly vercel: {
        readonly name: "Vercel";
        readonly setup: "import";
        readonly verify: readonly [{
            readonly type: "hmac_sha1";
            readonly encoding: "hex";
            readonly header: "x-vercel-signature";
            readonly header_format: "{signature}";
            readonly signed_content: "{body}";
        }];
        readonly fields: {
            readonly event: "{body.type}";
            readonly id: "{body.id}";
        };
        readonly instructions: readonly ["In the Vercel dashboard, choose your team scope and go to Settings, then Webhooks.", "Select the events to listen to, such as Deployment Created, Deployment Error or Project Created.", "Choose the target projects. Project events are available only when All Team Projects is selected.", "Enter this as the endpoint URL: {events_url}", "Click Create Webhook. The Webhook Created dialog shows a secret key that is not shown again. Copy it into the box below, then click Done."];
    };
    readonly webflow: {
        readonly name: "Webflow";
        readonly setup: "import";
        readonly verify: readonly [{
            readonly type: "hmac_sha256";
            readonly encoding: "hex";
            readonly header: "x-webflow-signature";
            readonly header_format: "{signature}";
            readonly signed_content: "{timestamp}:{body}";
            readonly timestamp: {
                readonly value: "{header.x-webflow-timestamp}";
                readonly unit: "ms";
                readonly tolerance_seconds: 300;
            };
        }];
        readonly fields: {
            readonly event: "{body.triggerType}";
            readonly id: "{body.payload.id}";
            readonly account: "{body.payload.siteId}";
        };
        readonly instructions: readonly ["Create the webhook with POST https://api.webflow.com/v2/sites/SITE_ID/webhooks, with a body holding triggerType and url.", "url: {events_url}", "Do not create it in the Webflow dashboard; those webhooks do not carry the signature headers.", "Enter the signing secret that applies (the app's client secret, or the webhook's own secret) and save."];
    };
    readonly whatsapp: {
        readonly name: "WhatsApp";
        readonly setup: "import";
        readonly verify: readonly [{
            readonly type: "hmac_sha256";
            readonly encoding: "hex";
            readonly header: "X-Hub-Signature-256";
            readonly header_format: "sha256={signature}";
            readonly signed_content: "{body}";
        }];
        readonly fields: {
            readonly event: "{event.field}";
            readonly account: "{event.value.metadata.phone_number_id}";
        };
        readonly batch: {
            readonly outer: "entry";
            readonly inner: "changes";
        };
        readonly handshake: {
            readonly kind: "query";
            readonly field: "hub.challenge";
            readonly token: "hub.verify_token";
            readonly values: {
                readonly "hub.mode": "subscribe";
            };
            readonly response: {
                readonly status: 200;
                readonly headers: {
                    readonly "Content-Type": "text/plain";
                };
            };
        };
        readonly instructions: readonly ["Copy the App Secret of your Meta app from the Meta App Dashboard into the box below and connect.", "In the App Dashboard, open WhatsApp, Configuration, and enter this address as the Callback URL: {events_url}", "Enter the same verification token configured on the receiver, then choose Verify and save. The verification token is separate from the App Secret.", "Under Webhook fields, subscribe to messages, which carries incoming messages and the statuses of outgoing ones."];
    };
    readonly zendesk: {
        readonly name: "Zendesk";
        readonly setup: "import";
        readonly verify: readonly [{
            readonly type: "hmac_sha256";
            readonly encoding: "base64";
            readonly header: "X-Zendesk-Webhook-Signature";
            readonly header_format: "{signature}";
            readonly signed_content: "{timestamp}{body}";
            readonly timestamp: {
                readonly value: "{header.X-Zendesk-Webhook-Signature-Timestamp}";
                readonly unit: "iso";
                readonly tolerance_seconds: "host";
            };
        }];
        readonly fields: {
            readonly event: "{body.type}";
            readonly id: "{body.id}";
            readonly account: "{body.account_id}";
        };
        readonly fieldFormats: {
            readonly account: "positive_int64_or_string";
        };
        readonly instructions: readonly ["In Zendesk Admin Center, click Apps and integrations in the sidebar, then select Webhooks > Webhooks, and click Create webhook.", "Select Zendesk events, select every event type you want from the dropdown, and click Next. Each webhook has its own signing secret and this connection holds one, so put all the event types on this one webhook.", "Enter a Name, and as the Endpoint URL enter: {events_url}", "Under Authentication, None required is enough. This connection does not look at an API key, basic or bearer credential; it checks each request's signature.", "Click Create webhook. A test sent with Test webhook before this point is signed with Zendesk's static test secret, not the webhook's own, and is refused here.", "Open the new webhook from the Webhooks page. On its details page click Reveal secret and copy the secret into the box below.", "Enter the decimal account ID from an invocation for this Zendesk instance. The captured request in the webhook's invocation attempts includes the account ID. Incoming deliveries are matched using the signed event payload."];
    };
};
