export const webhooks = {
    "agentmail": {
        "name": "AgentMail",
        "setup": "import",
        "secretPrefixes": [
            "whsec_"
        ],
        "verify": [
            {
                "type": "hmac_sha256",
                "encoding": "base64",
                "header": "svix-signature",
                "header_format": "v1,{signature}",
                "header_separator": " ",
                "signing_id": "{header.svix-id}",
                "signed_content": "{header.svix-id}.{header.svix-timestamp}.{body}",
                "secret": {
                    "strip_prefix": "whsec_",
                    "decode": "base64"
                },
                "timestamp": {
                    "value": "{header.svix-timestamp}",
                    "unit": "s",
                    "tolerance_seconds": 300
                }
            }
        ],
        "fields": {
            "event": "{body.event_type}",
            "id": "{body.event_id}"
        },
        "fieldFormats": {
            "id": "opaque_id"
        },
        "instructions": [
            "In the AgentMail Console, select the webhook in its organization or inbox.",
            "Use this callback URL: {events_url}",
            "Choose the events and copy the webhook signing secret."
        ]
    },
    "airtable": {
        "name": "Airtable",
        "setup": "import",
        "verify": [
            {
                "type": "hmac_sha256",
                "encoding": "hex",
                "header": "X-Airtable-Content-MAC",
                "header_format": "hmac-sha256={signature}",
                "signed_content": "{body}",
                "secret": {
                    "decode": "base64"
                }
            }
        ],
        "fields": {},
        "notificationPoll": {
            "event": "changes",
            "poll": "webhook_payloads",
            "inputs": [
                {
                    "input": "baseId",
                    "field": "base.id",
                    "pattern": "^app[A-Za-z0-9]{14}$"
                },
                {
                    "input": "webhookId",
                    "field": "webhook.id",
                    "fromReceipt": true,
                    "pattern": "^ach[A-Za-z0-9]{14}$"
                }
            ]
        },
        "instructions": [
            "Create a webhook with the Create a webhook request for your base, and send this address as its notificationUrl.",
            "Notification address: {events_url}",
            "Copy the macSecretBase64 from the answer into the box below, because it cannot be retrieved later.",
            "Airtable sends only a ping, so fetch the changes with List webhook payloads and keep the webhook alive by calling it or Refresh webhook within 7 days."
        ]
    },
    "ashby": {
        "name": "Ashby",
        "setup": "import",
        "verify": [
            {
                "type": "hmac_sha256",
                "encoding": "hex",
                "header": "Ashby-Signature",
                "header_format": "sha256={signature}",
                "signed_content": "{body}"
            }
        ],
        "fields": {
            "event": "{body.action}",
            "id": "{body.webhookActionId}"
        },
        "fieldFormats": {
            "id": "uuid"
        },
        "handshake": {
            "kind": "response",
            "values": {
                "{body.action}": "ping"
            },
            "response": {
                "status": 200,
                "headers": {}
            }
        },
        "instructions": [
            "In Ashby, go to Admin, Integrations, Webhooks and click New.",
            "Set the request URL to {events_url} and choose the webhook event type from the dropdown.",
            "Enter a secret token and paste the same value into the box below. Create one webhook for each event type you want.",
            "Ashby sends a ping when a webhook is created or edited. If the address does not answer, or answers with an error code above 400, the webhook is created but disabled; fix the address, check the enabled box and click Update."
        ]
    },
    "beehiiv": {
        "name": "Beehiiv",
        "setup": "import",
        "secretPrefixes": [
            "whsec_"
        ],
        "verify": [
            {
                "type": "hmac_sha256",
                "encoding": "base64",
                "header": "svix-signature",
                "header_format": "v1,{signature}",
                "header_separator": " ",
                "signing_id": "{header.svix-id}",
                "signed_content": "{header.svix-id}.{header.svix-timestamp}.{body}",
                "secret": {
                    "strip_prefix": "whsec_",
                    "decode": "base64"
                },
                "timestamp": {
                    "value": "{header.svix-timestamp}",
                    "unit": "s",
                    "tolerance_seconds": 300
                }
            }
        ],
        "fields": {
            "event": "{body.event_type}",
            "id": "{body.uid}"
        },
        "fieldFormats": {
            "id": "opaque_id"
        },
        "instructions": [
            "In the publication, open Settings, then Webhooks, and create an endpoint.",
            "Use this callback URL: {events_url}",
            "Select the event and copy the endpoint's signing secret from its details."
        ]
    },
    "bigcommerce": {
        "name": "BigCommerce",
        "setup": "import",
        "verify": [
            {
                "type": "hmac_sha256",
                "encoding": "base64",
                "header": "webhook-signature",
                "header_format": "v1,{signature}",
                "header_separator": " ",
                "signing_id": "{header.webhook-id}",
                "signed_content": "{header.webhook-id}.{header.webhook-timestamp}.{body}",
                "timestamp": {
                    "value": "{header.webhook-timestamp}",
                    "unit": "s",
                    "tolerance_seconds": 300
                }
            }
        ],
        "fields": {
            "event": "{body.scope}",
            "id": "{body.hash}",
            "account": "{body.producer}"
        },
        "fieldFormats": {
            "id": "opaque_id"
        },
        "instructions": [
            "Create a webhook with the app's access token through the store's Webhooks API and select the listed scope.",
            "Set its destination to {events_url}",
            "Set the expected signed store identity to stores/ followed by the store hash, and enter the app's client secret."
        ]
    },
    "bitbucket": {
        "name": "Bitbucket Cloud",
        "setup": "import",
        "verify": [
            {
                "type": "hmac_sha256",
                "encoding": "hex",
                "header": "X-Hub-Signature",
                "header_format": "sha256={signature}",
                "signed_content": "{body}"
            }
        ],
        "fields": {
            "claimedEvent": "{header.X-Event-Key}",
            "claimedId": "{header.X-Request-UUID}"
        },
        "instructions": [
            "In the repository, open Repository settings, then Webhooks under Workflow, and choose Add webhook.",
            "Enter a title.",
            "URL: {events_url}",
            "Enter the secret. Bitbucket cannot show it again once the webhook is saved.",
            "Choose the triggers to send (the default is Repository push) and save."
        ]
    },
    "box": {
        "name": "Box",
        "setup": "import",
        "verify": [
            {
                "type": "hmac_sha256",
                "encoding": "base64",
                "header": "BOX-SIGNATURE-PRIMARY",
                "header_format": "{signature}",
                "signed_content": "{body}{timestamp}",
                "timestamp": {
                    "value": "{header.BOX-DELIVERY-TIMESTAMP}",
                    "unit": "iso",
                    "tolerance_seconds": 600
                }
            }
        ],
        "fields": {
            "event": "{body.trigger}",
            "id": "{body.id}",
            "account": "{body.webhook.id}"
        },
        "instructions": [
            "In the Box Developer Console, open your app, then the Webhooks tab, choose Manage signature keys and generate a key. Copy the primary key into the box below.",
            "For manual setup, use the ID of an existing Box webhook as the account field. Box includes that ID in its signed delivery body.",
            "Update that webhook’s address to: {events_url}"
        ]
    },
    "brandfetch": {
        "name": "Brandfetch",
        "setup": "import",
        "secretPrefixes": [
            "whsec_"
        ],
        "verify": [
            {
                "type": "standard_webhooks",
                "tolerance_seconds": 300
            }
        ],
        "fields": {
            "event": "{body.type}",
            "id": "{header.webhook-id}"
        },
        "fieldFormats": {
            "id": "opaque_id"
        },
        "instructions": [
            "Register this public HTTPS URL using the Brandfetch GraphQL createWebhook mutation: {events_url}",
            "Select the event types and use the returned webhook URN to subscribe it to the brands you want to follow.",
            "Brandfetch charges one credit when you add a brand and each calendar month while you keep the subscription, even if the webhook is disabled. Subscribing to brandfetch.com uses a subscription slot and costs no credits.",
            "Copy the returned webhook secret including its whsec_ prefix.",
            "Branch on the signed test field and skip business actions when it is true."
        ]
    },
    "calendly": {
        "name": "Calendly",
        "setup": "import",
        "verify": [
            {
                "type": "hmac_sha256",
                "encoding": "hex",
                "header": "Calendly-Webhook-Signature",
                "header_format": "t={timestamp},v1={signature}",
                "signed_content": "{timestamp}.{body}",
                "timestamp": {
                    "unit": "s",
                    "tolerance_seconds": 180
                }
            }
        ],
        "fields": {
            "event": "{body.event}"
        },
        "instructions": [
            "Create the webhook with a POST to /webhook_subscriptions holding url ({events_url}), events, organization, scope (organization, user or group) and, for a personal access token, a signing_key you choose.",
            "Copy the signing key (the one you sent, or the one shown when the OAuth app was created) into the box below."
        ]
    },
    "canny": {
        "name": "Canny",
        "setup": "import",
        "verify": [
            {
                "type": "standard_webhooks",
                "tolerance_seconds": 300
            }
        ],
        "fields": {
            "event": "{body.type}",
            "id": "{header.webhook-id}"
        },
        "fieldFormats": {
            "id": "opaque_id"
        },
        "instructions": [
            "In Canny, open Settings, then API. Add this webhook URL: {events_url}",
            "Copy the signing secret displayed on that page."
        ]
    },
    "checkr": {
        "name": "Checkr",
        "setup": "import",
        "verify": [
            {
                "type": "hmac_sha256",
                "encoding": "hex",
                "header": "X-Checkr-Signature",
                "header_format": "{signature}",
                "signed_content": "{body}"
            }
        ],
        "fields": {
            "event": "{body.type}",
            "id": "{body.id}"
        },
        "instructions": [
            "In the Checkr Dashboard, open Account Settings, then Developer Settings, and add a webhook URL (up to two are allowed).",
            "URL: {events_url}",
            "The URL must be HTTPS and publicly reachable.",
            "Paste the account's oldest Secret API key into the box below. Checkr has no separate webhook signing secret."
        ]
    },
    "circleci": {
        "name": "CircleCI",
        "setup": "import",
        "verify": [
            {
                "type": "hmac_sha256",
                "encoding": "hex",
                "header": "circleci-signature",
                "header_format": "v1={signature}",
                "header_separator": ",",
                "signed_content": "{body}"
            }
        ],
        "fields": {
            "event": "{body.type}",
            "id": "{body.id}"
        },
        "instructions": [
            "In CircleCI open the project, then Project Settings, then Webhooks, and select Add Webhook.",
            "Enter a name and this as the receiver URL: {events_url}",
            "Choose certificate validation and select at least one event.",
            "Type a secret token and copy the same value into the box below. CircleCI treats the token as optional, but without it nothing is signed."
        ]
    },
    "clerk": {
        "name": "Clerk",
        "protocol": "svix-hmac",
        "setup": "import",
        "secretPrefixes": [
            "whsec_"
        ],
        "verify": [
            {
                "type": "hmac_sha256",
                "encoding": "base64",
                "header": "svix-signature",
                "header_format": "v1,{signature}",
                "header_separator": " ",
                "signed_content": "{header.svix-id}.{header.svix-timestamp}.{body}",
                "secret": {
                    "strip_prefix": "whsec_",
                    "decode": "base64"
                },
                "timestamp": {
                    "value": "{header.svix-timestamp}",
                    "unit": "s",
                    "tolerance_seconds": 300
                }
            }
        ],
        "fields": {
            "event": "{body.type}",
            "id": "{header.svix-id}"
        },
        "fieldFormats": {
            "id": "opaque_id"
        },
        "instructions": [
            "In the Clerk Dashboard, open the Webhooks page and choose Add Endpoint.",
            "Enter this as the endpoint URL: {events_url}",
            "Under the subscribed events, select the event types to send, then choose Create.",
            "Copy the Signing Secret from the endpoint's settings page into the box below."
        ]
    },
    "clickfunnels": {
        "name": "ClickFunnels",
        "setup": "import",
        "verify": [
            {
                "type": "hmac_sha256",
                "encoding": "hex",
                "header": "X-Webhook-ClickFunnels-Signature",
                "header_format": "{signature}",
                "signed_content": "{timestamp}.{body}",
                "timestamp": {
                    "value": "{header.X-Webhook-ClickFunnels-Timestamp}",
                    "unit": "s",
                    "tolerance_seconds": 600
                }
            }
        ],
        "fields": {
            "event": "{body.event_type}",
            "id": "{body.event_id}",
            "account": "{body.workspace_id}"
        },
        "fieldFormats": {
            "id": "opaque_id",
            "account": "positive_integer"
        },
        "instructions": [
            "Create a V2 outgoing webhook for the workspace and set its callback to {events_url}.",
            "Select the event types and copy the signing secret from the endpoint settings or creation receipt.",
            "Enter the workspace ID that appears in the event envelope."
        ]
    },
    "customer-io": {
        "name": "Customer.io",
        "setup": "import",
        "verify": [
            {
                "type": "hmac_sha256",
                "encoding": "hex",
                "header": "X-CIO-Signature",
                "header_format": "{signature}",
                "signed_content": "v0:{timestamp}:{body}",
                "timestamp": {
                    "value": "{header.X-CIO-Timestamp}",
                    "unit": "s",
                    "tolerance_seconds": "host"
                }
            }
        ],
        "fields": {
            "event": "{body.object_type}.{body.metric}",
            "id": "{body.event_id}"
        },
        "instructions": [
            "Open Reporting Webhooks in the Integrations settings.",
            "Enter the reporting webhook URL: {events_url}",
            "Select the reporting events your receiver should process and copy the signing key."
        ]
    },
    "discourse": {
        "name": "Discourse",
        "setup": "import",
        "verify": [
            {
                "type": "hmac_sha256",
                "encoding": "hex",
                "header": "X-Discourse-Event-Signature",
                "header_format": "sha256={signature}",
                "signed_content": "{body}"
            }
        ],
        "fields": {
            "claimedEvent": "{header.X-Discourse-Event}",
            "claimedId": "{header.X-Discourse-Event-Id}"
        },
        "instructions": [
            "Open the forum administration webhooks page and add this receiver URL: {events_url}",
            "Choose JSON and the specific events and categories you need. The system user may expose staff-only content in a payload.",
            "Configure a signing secret and send a test to confirm delivery."
        ]
    },
    "docusign": {
        "name": "Docusign eSignature",
        "setup": "import",
        "verify": [
            {
                "type": "hmac_sha256",
                "encoding": "base64",
                "header": "X-DocuSign-Signature-1",
                "more_headers": [
                    "X-DocuSign-Signature-2",
                    "X-DocuSign-Signature-3",
                    "X-DocuSign-Signature-4",
                    "X-DocuSign-Signature-5",
                    "X-DocuSign-Signature-6",
                    "X-DocuSign-Signature-7",
                    "X-DocuSign-Signature-8",
                    "X-DocuSign-Signature-9",
                    "X-DocuSign-Signature-10",
                    "X-DocuSign-Signature-11",
                    "X-DocuSign-Signature-12",
                    "X-DocuSign-Signature-13",
                    "X-DocuSign-Signature-14",
                    "X-DocuSign-Signature-15",
                    "X-DocuSign-Signature-16",
                    "X-DocuSign-Signature-17",
                    "X-DocuSign-Signature-18",
                    "X-DocuSign-Signature-19",
                    "X-DocuSign-Signature-20",
                    "X-DocuSign-Signature-21",
                    "X-DocuSign-Signature-22",
                    "X-DocuSign-Signature-23",
                    "X-DocuSign-Signature-24",
                    "X-DocuSign-Signature-25",
                    "X-DocuSign-Signature-26",
                    "X-DocuSign-Signature-27",
                    "X-DocuSign-Signature-28",
                    "X-DocuSign-Signature-29",
                    "X-DocuSign-Signature-30",
                    "X-DocuSign-Signature-31",
                    "X-DocuSign-Signature-32",
                    "X-DocuSign-Signature-33",
                    "X-DocuSign-Signature-34",
                    "X-DocuSign-Signature-35",
                    "X-DocuSign-Signature-36",
                    "X-DocuSign-Signature-37",
                    "X-DocuSign-Signature-38",
                    "X-DocuSign-Signature-39",
                    "X-DocuSign-Signature-40",
                    "X-DocuSign-Signature-41",
                    "X-DocuSign-Signature-42",
                    "X-DocuSign-Signature-43",
                    "X-DocuSign-Signature-44",
                    "X-DocuSign-Signature-45",
                    "X-DocuSign-Signature-46",
                    "X-DocuSign-Signature-47",
                    "X-DocuSign-Signature-48",
                    "X-DocuSign-Signature-49",
                    "X-DocuSign-Signature-50",
                    "X-DocuSign-Signature-51",
                    "X-DocuSign-Signature-52",
                    "X-DocuSign-Signature-53",
                    "X-DocuSign-Signature-54",
                    "X-DocuSign-Signature-55",
                    "X-DocuSign-Signature-56",
                    "X-DocuSign-Signature-57",
                    "X-DocuSign-Signature-58",
                    "X-DocuSign-Signature-59",
                    "X-DocuSign-Signature-60",
                    "X-DocuSign-Signature-61",
                    "X-DocuSign-Signature-62",
                    "X-DocuSign-Signature-63",
                    "X-DocuSign-Signature-64",
                    "X-DocuSign-Signature-65",
                    "X-DocuSign-Signature-66",
                    "X-DocuSign-Signature-67",
                    "X-DocuSign-Signature-68",
                    "X-DocuSign-Signature-69",
                    "X-DocuSign-Signature-70",
                    "X-DocuSign-Signature-71",
                    "X-DocuSign-Signature-72",
                    "X-DocuSign-Signature-73",
                    "X-DocuSign-Signature-74",
                    "X-DocuSign-Signature-75",
                    "X-DocuSign-Signature-76",
                    "X-DocuSign-Signature-77",
                    "X-DocuSign-Signature-78",
                    "X-DocuSign-Signature-79",
                    "X-DocuSign-Signature-80",
                    "X-DocuSign-Signature-81",
                    "X-DocuSign-Signature-82",
                    "X-DocuSign-Signature-83",
                    "X-DocuSign-Signature-84",
                    "X-DocuSign-Signature-85",
                    "X-DocuSign-Signature-86",
                    "X-DocuSign-Signature-87",
                    "X-DocuSign-Signature-88",
                    "X-DocuSign-Signature-89",
                    "X-DocuSign-Signature-90",
                    "X-DocuSign-Signature-91",
                    "X-DocuSign-Signature-92",
                    "X-DocuSign-Signature-93",
                    "X-DocuSign-Signature-94",
                    "X-DocuSign-Signature-95",
                    "X-DocuSign-Signature-96",
                    "X-DocuSign-Signature-97",
                    "X-DocuSign-Signature-98",
                    "X-DocuSign-Signature-99",
                    "X-DocuSign-Signature-100"
                ],
                "header_format": "{signature}",
                "signed_content": "{body}"
            }
        ],
        "fields": {
            "event": "{body.event}"
        },
        "instructions": [
            "In Docusign, open Admin, then Connect, and on the Connect Keys tab choose Add Secret Key. Copy the key when it is shown.",
            "On the Configurations tab, open or create a custom configuration.",
            "Enter this as the URL to publish to: {events_url}",
            "Choose the JSON SIM event format and the events to send.",
            "Under Integration and Security Settings select Include HMAC Signature, then save the configuration.",
            "Copy the key into the box below."
        ]
    },
    "elevenlabs": {
        "name": "ElevenLabs",
        "setup": "import",
        "verify": [
            {
                "type": "hmac_sha256",
                "encoding": "hex",
                "header": "ElevenLabs-Signature",
                "header_format": "t={timestamp},v0={signature}",
                "signed_content": "{timestamp}.{body}",
                "timestamp": {
                    "unit": "s",
                    "tolerance_seconds": 1800
                }
            }
        ],
        "fields": {
            "event": "{body.type}",
            "account": "{body.data.agent_id}"
        },
        "instructions": [
            "Create a workspace webhook that uses HMAC authentication and point it at {events_url}.",
            "Copy the generated signing secret. Use per-agent post-call transcription overrides when delivery should cover only selected agents. The workspace default applies to all agents.",
            "Return HTTP 200 for a successful delivery. The payload can contain conversation transcripts, analysis, and personal data."
        ]
    },
    "exa": {
        "name": "Exa",
        "setup": "import",
        "verify": [
            {
                "type": "hmac_sha256",
                "encoding": "hex",
                "header": "Exa-Signature",
                "header_format": "t={timestamp},v1={signature}",
                "signed_content": "{timestamp}.{body}",
                "timestamp": {
                    "unit": "s",
                    "tolerance_seconds": 300
                }
            }
        ],
        "fields": {
            "event": "{body.type}",
            "id": "{body.id}"
        },
        "instructions": [
            "Create a Websets webhook with the desired event and the final HTTPS endpoint: {events_url}",
            "Save the returned signing secret. Exa treats redirected deliveries as failures."
        ]
    },
    "facebook-messenger": {
        "name": "Facebook Messenger",
        "setup": "import",
        "verify": [
            {
                "type": "hmac_sha256",
                "encoding": "hex",
                "header": "X-Hub-Signature-256",
                "header_format": "sha256={signature}",
                "signed_content": "{body}"
            }
        ],
        "fields": {
            "id": "{event.message.mid}",
            "account": "{event.recipient.id}"
        },
        "batch": {
            "outer": "entry",
            "inner": "messaging"
        },
        "handshake": {
            "kind": "query",
            "field": "hub.challenge",
            "token": "hub.verify_token",
            "values": {
                "hub.mode": "subscribe"
            },
            "response": {
                "status": 200,
                "headers": {
                    "Content-Type": "text/plain"
                }
            }
        },
        "instructions": [
            "Copy the App Secret of your Meta app from the Meta App Dashboard into the box below and connect.",
            "In the App Dashboard, go to Products, Messenger, Settings, and enter this address in the Callback URL field: {events_url}",
            "Enter the same verification token configured on the receiver, then choose Verify and save. The verification token is separate from the App Secret.",
            "Subscribe the Page to the messages field."
        ],
        "signedEventKeys": [
            "message",
            "delivery"
        ]
    },
    "fathom": {
        "name": "Fathom",
        "setup": "import",
        "secretPrefixes": [
            "whsec_"
        ],
        "verify": [
            {
                "type": "standard_webhooks",
                "tolerance_seconds": 300
            }
        ],
        "fields": {
            "id": "{header.webhook-id}"
        },
        "fieldFormats": {
            "id": "opaque_id"
        },
        "instructions": [
            "Set the webhook URL in Fathom User Settings to {events_url}.",
            "Choose which recordings trigger deliveries and which meeting data they include. Include only the fields needed by this workflow.",
            "Copy the signing secret including its whsec_ prefix."
        ]
    },
    "firecrawl": {
        "name": "Firecrawl",
        "setup": "import",
        "verify": [
            {
                "type": "hmac_sha256",
                "credential": "webhook_secret",
                "encoding": "hex",
                "header": "X-Firecrawl-Signature",
                "header_format": "sha256={signature}",
                "signed_content": "{body}"
            }
        ],
        "fields": {
            "event": "{body.type}",
            "id": "{body.webhookId}"
        },
        "fieldFormats": {
            "id": "uuid"
        },
        "instructions": [
            "In a Firecrawl job request that supports callbacks, set the webhook URL and select the events to send.",
            "Copy the webhook signing secret from the Advanced tab in Firecrawl account settings."
        ]
    },
    "ghost": {
        "name": "Ghost",
        "setup": "import",
        "verify": [
            {
                "type": "hmac_sha256",
                "encoding": "hex",
                "header": "X-Ghost-Signature",
                "header_format": "sha256={signature},t={timestamp}",
                "signed_content": "{body}{timestamp}",
                "timestamp": {
                    "unit": "ms",
                    "tolerance_seconds": "host"
                }
            }
        ],
        "fields": {
            "event": "{body.event}"
        }
    },
    "github": {
        "name": "GitHub",
        "protocol": "github-hmac",
        "setup": "generate",
        "verify": [
            {
                "type": "hmac_sha256",
                "encoding": "hex",
                "header": "X-Hub-Signature-256",
                "header_format": "sha256={signature}",
                "signed_content": "{body}"
            }
        ],
        "fields": {
            "claimedEvent": "{header.X-GitHub-Event}.{body.action}",
            "claimedEventFallback": "{header.X-GitHub-Event}",
            "claimedId": "{header.X-GitHub-Delivery}",
            "account": "{body.repository.id}"
        },
        "idFromSignature": true,
        "eventShapes": [
            {
                "value": "issue_comment.{body.action}",
                "objects": [
                    "issue",
                    "comment"
                ],
                "absent": [
                    "pull_request",
                    "review",
                    "thread"
                ],
                "when": {
                    "action": [
                        "created",
                        "deleted",
                        "edited",
                        "pinned",
                        "unpinned"
                    ]
                }
            },
            {
                "value": "pull_request.{body.action}",
                "objects": [
                    "pull_request"
                ],
                "absent": [
                    "comment",
                    "review",
                    "thread"
                ],
                "when": {
                    "action": [
                        "assigned",
                        "auto_merge_disabled",
                        "auto_merge_enabled",
                        "closed",
                        "converted_to_draft",
                        "demilestoned",
                        "dequeued",
                        "edited",
                        "enqueued",
                        "labeled",
                        "locked",
                        "milestoned",
                        "opened",
                        "ready_for_review",
                        "reopened",
                        "review_request_removed",
                        "review_requested",
                        "stacked",
                        "synchronize",
                        "unassigned",
                        "unlabeled",
                        "unlocked"
                    ]
                }
            },
            {
                "value": "issues.{body.action}",
                "objects": [
                    "issue"
                ],
                "absent": [
                    "comment",
                    "pull_request"
                ],
                "when": {
                    "action": [
                        "assigned",
                        "closed",
                        "deleted",
                        "demilestoned",
                        "edited",
                        "field_added",
                        "field_removed",
                        "labeled",
                        "locked",
                        "milestoned",
                        "opened",
                        "pinned",
                        "reopened",
                        "status_changed",
                        "transferred",
                        "typed",
                        "unassigned",
                        "unlabeled",
                        "unlocked",
                        "unpinned",
                        "untyped"
                    ]
                }
            }
        ],
        "fieldFormats": {
            "account": "positive_integer"
        },
        "instructions": [
            "In the repository or organization, open Settings, then Webhooks, and choose Add webhook.",
            "Payload URL: {events_url}",
            "Set the content type to application/json.",
            "Enter the webhook secret, choose which events to send, and save."
        ]
    },
    "gitlab": {
        "name": "GitLab",
        "setup": "import",
        "secretPrefixes": [
            "whsec_"
        ],
        "verify": [
            {
                "type": "standard_webhooks",
                "tolerance_seconds": 300
            }
        ],
        "fields": {
            "event": "{body.object_kind}",
            "eventFallback": "{body.event_name}",
            "id": "{header.webhook-id}"
        },
        "fieldFormats": {
            "id": "opaque_id"
        },
        "instructions": [
            "In the project or group, select Settings, Webhooks, and Add new webhook.",
            "In URL, paste: {events_url}",
            "Generate a signing token, then copy it into the receiver’s signing secret field.",
            "Select the triggers that should send events and keep the standard JSON payload.",
            "Add the webhook."
        ]
    },
    "gocardless": {
        "name": "GoCardless",
        "setup": "import",
        "verify": [
            {
                "type": "hmac_sha256",
                "encoding": "hex",
                "header": "Webhook-Signature",
                "header_format": "{signature}",
                "signed_content": "{body}"
            }
        ],
        "fields": {
            "event": "{event.resource_type}.{event.action}",
            "id": "{event.id}",
            "account": "{event.links.organisation}"
        },
        "batch": {
            "outer": "events"
        },
        "fieldFormats": {
            "id": "opaque_id",
            "account": "opaque_id"
        },
        "instructions": [
            "In Developers, open Webhooks and add the HTTPS endpoint: {events_url}",
            "Open the endpoint and copy the endpoint secret."
        ]
    },
    "goto-webinar": {
        "name": "GoTo Webinar",
        "setup": "import",
        "verify": [
            {
                "type": "hmac_sha256",
                "encoding": "base64",
                "header": "X-Webhook-Signature",
                "header_format": "{signature}",
                "signed_content": "{header.X-Webhook-Signature-Timestamp}:{body}",
                "timestamp": {
                    "value": "{header.X-Webhook-Signature-Timestamp}",
                    "unit": "ms",
                    "tolerance_seconds": "host"
                }
            }
        ],
        "fields": {
            "event": "{body.eventName}",
            "id": "{body.eventKey}",
            "account": "{body.webinarCreatorKey}"
        },
        "fieldFormats": {
            "account": "positive_int64"
        },
        "instructions": [
            "Create the webhook secret key for the developer app and store the active key as the signing secret.",
            "Create and activate the app webhook using this callback URL: {events_url}",
            "Subscribe the organizer to the active webhook for the intended event."
        ]
    },
    "grafana": {
        "name": "Grafana",
        "setup": "import",
        "verify": [
            {
                "type": "hmac_sha256",
                "encoding": "hex",
                "header": "X-Grafana-Alerting-Signature",
                "header_format": "{signature}",
                "signed_content": "{timestamp}:{body}",
                "timestamp": {
                    "value": "{header.X-Grafana-Alerting-Timestamp}",
                    "unit": "s",
                    "tolerance_seconds": 300
                }
            }
        ],
        "fields": {
            "event": "{body.status}"
        },
        "instructions": [
            "In Alerting > Contact points add a Webhook contact point with this HTTPS URL: {events_url}",
            "Open HMAC Signature. Enter the shared secret. Use X-Grafana-Alerting-Signature for the signature header and set X-Grafana-Alerting-Timestamp as the timestamp header.",
            "Keep the standard notification payload for firing and resolved events. Send the contact point test and review its receipt."
        ]
    },
    "granola": {
        "name": "Granola",
        "setup": "import",
        "secretPrefixes": [
            "whsec_"
        ],
        "verify": [
            {
                "type": "standard_webhooks",
                "tolerance_seconds": 300
            }
        ],
        "fields": {
            "event": "{body.event_type}",
            "id": "{body.event_id}"
        },
        "equalFields": [
            [
                "header.webhook-id",
                "body.event_id"
            ]
        ],
        "fieldFormats": {
            "id": "opaque_id"
        },
        "instructions": [
            "In Granola, open Settings, then Connectors and Webhooks. Choose the notes and events to receive.",
            "Paste the receiver URL: {events_url}",
            "Copy the endpoint's signing secret when Granola displays it."
        ]
    },
    "heroku": {
        "name": "Heroku",
        "setup": "import",
        "verify": [
            {
                "type": "hmac_sha256",
                "encoding": "base64",
                "header": "Heroku-Webhook-Hmac-SHA256",
                "header_format": "{signature}",
                "signed_content": "{body}"
            }
        ],
        "fields": {
            "event": "{body.resource}.{body.action}",
            "id": "{body.id}"
        },
        "fieldFormats": {
            "id": "uuid"
        },
        "instructions": [
            "Subscribe the app to the api:app entity using this HTTPS callback URL: {events_url}",
            "Set or save the signing secret when creating the subscription.",
            "Select app.update on the receiver. The api:app subscription also sends other app actions.",
            "Use the sync notification level if Heroku should retry failed deliveries."
        ]
    },
    "heygen": {
        "name": "HeyGen",
        "setup": "import",
        "verify": [
            {
                "type": "hmac_sha256",
                "encoding": "hex",
                "header": "signature",
                "header_format": "{signature}",
                "signed_content": "{body}"
            }
        ],
        "fields": {
            "event": "{body.event_type}",
            "claimedId": "{header.x-heygen-event-id}"
        },
        "instructions": [
            "Register an HTTPS webhook endpoint and choose the events it should deliver.",
            "Keep the signing secret returned when you create the endpoint."
        ]
    },
    "hibob": {
        "name": "HiBob",
        "setup": "import",
        "verify": [
            {
                "type": "hmac_sha512",
                "encoding": "base64",
                "header": "Bob-Signature",
                "header_format": "{signature}",
                "signed_content": "{body}"
            }
        ],
        "fields": {
            "event": "{body.type}",
            "account": "{body.companyId}"
        },
        "fieldFormats": {
            "account": "positive_int64"
        },
        "instructions": [
            "Configure a v2 webhook in Bob and copy its signing token.",
            "Bob sends a setup ping and expects an HTTP 200 response before sending events."
        ]
    },
    "hugging-face": {
        "name": "Hugging Face",
        "setup": "import",
        "verify": [],
        "fields": {
            "claimedEvent": "{body.event.action}.{body.event.scope}",
            "claimedId": "{header.Webhook-Id}"
        },
        "instructions": [
            "Open Webhooks in your Hugging Face account settings and choose New webhook.",
            "Enter this address as the target URL: {events_url}",
            "Select the repositories or owners and event types to watch. Enter the same secret in the webhook's Secret field and save."
        ],
        "sharedToken": {
            "header": "X-Webhook-Secret",
            "maxLength": 512
        }
    },
    "incidentio": {
        "name": "incident.io",
        "setup": "import",
        "secretPrefixes": [
            "whsec_"
        ],
        "verify": [
            {
                "type": "standard_webhooks",
                "tolerance_seconds": "host"
            }
        ],
        "fields": {
            "event": "{body.event_type}",
            "id": "{header.webhook-id}"
        },
        "instructions": [
            "In incident.io, open Settings, then Webhooks, and create a webhook endpoint.",
            "URL: {events_url}",
            "Copy the endpoint's Signing secret into the box below."
        ]
    },
    "intercom": {
        "name": "Intercom",
        "setup": "import",
        "verify": [
            {
                "type": "hmac_sha1",
                "encoding": "hex",
                "header": "X-Hub-Signature",
                "header_format": "sha1={signature}",
                "signed_content": "{body}"
            }
        ],
        "fields": {
            "event": "{body.topic}",
            "id": "{body.id}"
        },
        "handshake": {
            "kind": "head"
        },
        "instructions": [
            "Open your app in the Developer Hub (app.intercom.com/a/apps/_/developer-hub) and, under the Configure menu, select Webhooks.",
            "Enter this as the endpoint URL: {events_url}",
            "Choose the topics to receive from the Webhook topics dropdown. If a topic shows a permissions error, select the permission it names on the app's Authentication page.",
            "Click Save. Notifications then arrive from every workspace where the app is installed.",
            "On the app's Basic Information page, copy the client secret into the box below."
        ]
    },
    "lemonsqueezy": {
        "name": "Lemon Squeezy",
        "setup": "import",
        "verify": [
            {
                "type": "hmac_sha256",
                "encoding": "hex",
                "header": "X-Signature",
                "header_format": "{signature}",
                "signed_content": "{body}"
            }
        ],
        "fields": {
            "event": "{body.meta.event_name}"
        },
        "instructions": [
            "In the Lemon Squeezy dashboard open Settings, then Webhooks, and add a webhook (or create one through the API).",
            "Set the callback URL to {events_url}.",
            "Choose a signing secret of 6 to 40 characters, paste the same value into the box below, and pick the events to send."
        ]
    },
    "line": {
        "name": "LINE",
        "setup": "import",
        "verify": [
            {
                "type": "hmac_sha256",
                "encoding": "base64",
                "header": "x-line-signature",
                "header_format": "{signature}",
                "signed_content": "{body}"
            }
        ],
        "fields": {
            "event": "{event.type}",
            "id": "{event.webhookEventId}",
            "account": "{body.destination}"
        },
        "batch": {
            "outer": "events"
        },
        "fieldFormats": {
            "id": "opaque_id"
        },
        "instructions": [
            "Copy the channel secret from the channel's Basic settings tab into the box below and connect.",
            "On the channel's Messaging API tab, enter this as the Webhook URL: {events_url}",
            "Turn on Use webhook, and choose Verify. LINE's check is an empty list of events, which is answered for you."
        ]
    },
    "linear": {
        "name": "Linear",
        "protocol": "linear-hmac",
        "setup": "import",
        "verify": [
            {
                "type": "hmac_sha256",
                "encoding": "hex",
                "header": "Linear-Signature",
                "header_format": "{signature}",
                "signed_content": "{body}",
                "timestamp": {
                    "value": "{body.webhookTimestamp}",
                    "unit": "ms",
                    "tolerance_seconds": 60
                }
            }
        ],
        "fields": {
            "event": "{body.type}.{body.action}",
            "claimedId": "{header.Linear-Delivery}",
            "account": "{body.organizationId}"
        },
        "idBodyTimestamp": "webhookTimestamp",
        "fieldFormats": {
            "account": "uuid"
        },
        "instructions": [
            "In Linear, open Settings, then API, and choose New webhook.",
            "URL: {events_url}",
            "Give it a label, choose the teams and the kinds of data to send, and save.",
            "Open the new webhook and copy its signing secret into the box below."
        ]
    },
    "linq": {
        "name": "Linq",
        "setup": "import",
        "secretPrefixes": [
            "whsec_"
        ],
        "verify": [
            {
                "type": "standard_webhooks",
                "tolerance_seconds": 300
            }
        ],
        "fields": {
            "event": "{body.event_type}",
            "id": "{body.event_id}",
            "account": "{body.partner_id}"
        },
        "instructions": [
            "Use this callback URL when creating the subscription from the Linq dashboard or Partner API: {events_url}",
            "Subscribe to incoming messages and copy the signing secret returned on creation.",
            "Bind the receiver to the Linq partner ID in the signed event envelope."
        ]
    },
    "loops": {
        "name": "Loops",
        "setup": "import",
        "secretPrefixes": [
            "whsec_"
        ],
        "verify": [
            {
                "type": "standard_webhooks",
                "tolerance_seconds": 300
            }
        ],
        "fields": {
            "event": "{body.eventName}",
            "id": "{header.webhook-id}"
        },
        "fieldFormats": {
            "id": "opaque_id"
        },
        "instructions": [
            "In Settings, then Webhooks, enter this receiver URL: {events_url}",
            "Enable the desired events and copy the signing secret shown there. Loops keeps the previous secret valid for 24 hours after rotation.",
            "Send a test from Webhooks settings to check delivery. The signed testing.testEvent payload is for receiver setup."
        ]
    },
    "mindee": {
        "name": "Mindee",
        "setup": "import",
        "verify": [
            {
                "type": "hmac_sha256",
                "encoding": "hex",
                "header": "X-Signature",
                "header_format": "{signature}",
                "signed_content": "{body}"
            }
        ],
        "fields": {},
        "instructions": [
            "In Mindee V2, open the intended model, select Webhooks, and choose Add Webhook.",
            "Use this callback URL: {events_url}",
            "Copy the endpoint's Signing Secret and its webhook ID. Use the webhook ID when submitting jobs that should deliver to this endpoint."
        ]
    },
    "mux": {
        "name": "Mux",
        "setup": "import",
        "verify": [
            {
                "type": "hmac_sha256",
                "encoding": "hex",
                "header": "Mux-Signature",
                "header_format": "t={timestamp},v1={signature}",
                "signed_content": "{timestamp}.{body}",
                "timestamp": {
                    "unit": "s",
                    "tolerance_seconds": "host"
                }
            }
        ],
        "fields": {
            "event": "{body.type}",
            "id": "{body.id}",
            "account": "{body.environment.id}"
        },
        "instructions": [
            "In the Mux Dashboard, open Settings, Webhooks (dashboard.mux.com/settings/webhooks), in the environment whose events you want.",
            "Enter this as the webhook URL: {events_url}",
            "Copy the webhook's signing secret into the box below."
        ]
    },
    "notion": {
        "name": "Notion",
        "protocol": "notion-hmac",
        "setup": "challenge",
        "verify": [
            {
                "type": "hmac_sha256",
                "encoding": "hex",
                "header": "X-Notion-Signature",
                "header_format": "sha256={signature}",
                "signed_content": "{body}"
            }
        ],
        "fields": {
            "event": "{body.type}",
            "id": "{body.id}",
            "account": "{body.workspace_id}"
        },
        "fieldFormats": {
            "id": "uuid",
            "account": "uuid"
        },
        "handshake": {
            "kind": "capture",
            "field": "verification_token"
        },
        "instructions": [
            "Open your integration at app.notion.com/developers/connections and go to the Webhooks tab.",
            "Choose Create a subscription and enter this URL: {events_url}",
            "Select the event types and create the subscription.",
            "Notion sends a one-time verification token here. Copy it from this page.",
            "Back in Notion, choose Verify, paste the token, and confirm."
        ]
    },
    "okta": {
        "name": "Okta",
        "setup": "generate",
        "verify": [],
        "fields": {},
        "notificationPoll": {
            "event": "group.user_membership.add",
            "poll": "group_membership_additions",
            "registrationToken": true,
            "catchUpSeconds": 60,
            "inputs": []
        },
        "instructions": [
            "Connect an Okta Management API credential that can manage event hooks and read the System Log.",
            "Event hooks require one-time verification of the callback endpoint.",
            "Incoming notifications wake the polling recipe for additions to groups."
        ],
        "sharedToken": {
            "header": "Authorization",
            "maxLength": 512
        }
    },
    "paddle": {
        "name": "Paddle",
        "protocol": "paddle-hmac",
        "setup": "import",
        "secretPrefixes": [
            "pdl_ntfset_"
        ],
        "verify": [
            {
                "type": "hmac_sha256",
                "encoding": "hex",
                "header": "Paddle-Signature",
                "header_format": "ts={timestamp};h1={signature}",
                "header_separator": ";",
                "signed_content": "{timestamp}:{body}",
                "timestamp": {
                    "unit": "s",
                    "tolerance_seconds": 5
                }
            }
        ],
        "fields": {
            "event": "{body.event_type}",
            "id": "{body.event_id}"
        },
        "fieldFormats": {
            "id": "opaque_id"
        },
        "instructions": [
            "In Paddle, go to Events > Notifications and click New destination.",
            "Enter a description, choose the notification type webhook endpoint (URL), and set the API version and usage type.",
            "Enter this as the URL: {events_url}",
            "Choose the events you want to receive; only the events you check are sent.",
            "Click Save destination.",
            "Paddle's page documents the destination's secret key only in the API response that creates it (endpoint_secret_key, beginning pdl_ntfset_). Copy it into the box below."
        ]
    },
    "pagerduty": {
        "name": "PagerDuty",
        "setup": "import",
        "verify": [
            {
                "type": "hmac_sha256",
                "encoding": "hex",
                "header": "X-PagerDuty-Signature",
                "header_format": "v1={signature}",
                "header_separator": ",",
                "signed_content": "{body}"
            }
        ],
        "fields": {
            "event": "{body.event.event_type}",
            "id": "{body.event.id}"
        },
        "instructions": [
            "Create a webhook subscription with PagerDuty's Webhook Subscriptions API (POST /webhook_subscriptions). Give it the event types to send, a filter, and this as the destination URL: {events_url}",
            "Copy the unique signing secret into the box below. PagerDuty shows it in the creation response or the dashboard confirmation."
        ]
    },
    "photon": {
        "name": "Photon",
        "setup": "import",
        "secretPrefixes": [
            "whsec_"
        ],
        "verify": [
            {
                "type": "standard_webhooks",
                "tolerance_seconds": 300
            }
        ],
        "fields": {
            "event": "{body.type}",
            "id": "{body.id}",
            "account": "{body.app_installation_id}:{body.data.organizationId}"
        },
        "equalFields": [
            [
                "header.webhook-id",
                "body.id"
            ],
            [
                "body.data.projectId",
                "body.data.object.projectId"
            ]
        ],
        "instructions": [
            "Set the registered App's Event webhook URL to {events_url} and subscribe to incoming messages.",
            "Copy the App's signing secret including its whsec_ prefix.",
            "Bind the receiver to the approved installation ID and organization ID, joined with a colon."
        ]
    },
    "polar": {
        "name": "Polar",
        "protocol": "polar-hmac",
        "setup": "import",
        "secretPrefixes": [
            "whsec_",
            "polar_whs_"
        ],
        "verify": [
            {
                "name": "standard",
                "type": "standard_webhooks",
                "tolerance_seconds": 300
            },
            {
                "name": "original",
                "credential": "signing_secret",
                "type": "hmac_sha256",
                "encoding": "base64",
                "header": "webhook-signature",
                "header_format": "v1,{signature}",
                "header_separator": " ",
                "signed_content": "{header.webhook-id}.{header.webhook-timestamp}.{body}",
                "timestamp": {
                    "value": "{header.webhook-timestamp}",
                    "unit": "s",
                    "tolerance_seconds": 300
                }
            }
        ],
        "fields": {
            "event": "{body.type}",
            "id": "{header.webhook-id}"
        },
        "fieldFormats": {
            "id": "opaque_id"
        },
        "instructions": [
            "In Polar, open Settings, Webhooks and click Add Endpoint.",
            "Enter this as the URL: {events_url}",
            "Leave the delivery format on Raw, which sends JSON.",
            "Select the events you want to receive and click Create webhook.",
            "Open the endpoint and click Copy Secret. Polar generates the secret when it creates the endpoint; you cannot set your own. Secrets generated on or after 8 September 2026, 00:00 UTC follow Standard Webhooks; the endpoint page in the dashboard shows which scheme applies.",
            "Paste the secret into the box below."
        ]
    },
    "pusher": {
        "name": "Pusher Channels",
        "setup": "import",
        "verify": [
            {
                "type": "hmac_sha256",
                "encoding": "hex",
                "header": "X-Pusher-Signature",
                "header_format": "{signature}",
                "signed_content": "{body}",
                "timestamp": {
                    "unit": "ms",
                    "value": "{body.time_ms}",
                    "tolerance_seconds": 300
                }
            }
        ],
        "fields": {
            "event": "{event.name}"
        },
        "batch": {
            "outer": "events"
        },
        "instructions": [
            "In the Channels app dashboard, open Webhooks and add the URL {events_url}.",
            "Choose the event types to deliver. Use the secret of the app token that signs the deliveries."
        ]
    },
    "quickbooks": {
        "name": "QuickBooks Online",
        "setup": "import",
        "verify": [
            {
                "type": "hmac_sha256",
                "encoding": "base64",
                "header": "intuit-signature",
                "header_format": "{signature}",
                "signed_content": "{body}"
            }
        ],
        "fields": {
            "event": "{event.type}",
            "id": "{event.id}",
            "account": "{event.intuitaccountid}"
        },
        "batch": {
            "outer": ""
        },
        "instructions": [
            "Sign in to your Intuit developer account, choose My Hub, then App dashboard, and open the app.",
            "In the left navigation pane choose Webhooks, then Production for a live app or Development for sandbox and testing.",
            "Enter this as the Endpoint URL: {events_url}",
            "Open the Show webhooks dropdown, review the events and operations, and select the ones you want.",
            "Choose Save. The first notification can take up to five minutes to arrive.",
            "Copy the Verifier Token shown on the same page into the box below."
        ]
    },
    "razorpay": {
        "name": "Razorpay",
        "setup": "import",
        "verify": [
            {
                "type": "hmac_sha256",
                "encoding": "hex",
                "header": "X-Razorpay-Signature",
                "header_format": "{signature}",
                "signed_content": "{body}"
            }
        ],
        "fields": {
            "event": "{body.event}",
            "claimedId": "{header.x-razorpay-event-id}"
        },
        "instructions": [
            "In the Razorpay Dashboard, go to Accounts & Settings, then under Website and app settings click Webhooks.",
            "Click Add New Webhook.",
            "In the Webhook Setup pop-up, enter this as the URL: {events_url}",
            "Enter a Secret (optional on Razorpay's side, but needed here to verify deliveries) and paste the same value into the box below.",
            "Enter an Alert Email, which receives notices of failures and deactivation.",
            "Under Active Events, select the events you want.",
            "Click Create Webhook."
        ]
    },
    "render": {
        "name": "Render",
        "setup": "import",
        "secretPrefixes": [
            "whsec_"
        ],
        "verify": [
            {
                "type": "standard_webhooks",
                "tolerance_seconds": 300
            }
        ],
        "fields": {
            "event": "{body.type}",
            "id": "{body.data.id}",
            "account": "{body.data.serviceId}"
        },
        "equalFields": [
            [
                "header.webhook-id",
                "body.data.id"
            ]
        ],
        "fieldFormats": {
            "id": "opaque_id",
            "account": "opaque_id"
        },
        "instructions": [
            "In the Render Dashboard open Integrations, then Webhooks, and choose Create Webhook.",
            "Enter a name and this URL: {events_url}",
            "Select the events to send, then create the webhook.",
            "On the webhook's Settings page copy the signing secret (it begins whsec_) into the box below."
        ]
    },
    "resend": {
        "name": "Resend",
        "protocol": "svix-hmac",
        "setup": "import",
        "secretPrefixes": [
            "whsec_"
        ],
        "verify": [
            {
                "type": "hmac_sha256",
                "encoding": "base64",
                "header": "svix-signature",
                "header_format": "v1,{signature}",
                "header_separator": " ",
                "signed_content": "{header.svix-id}.{header.svix-timestamp}.{body}",
                "secret": {
                    "strip_prefix": "whsec_",
                    "decode": "base64"
                },
                "timestamp": {
                    "value": "{header.svix-timestamp}",
                    "unit": "s",
                    "tolerance_seconds": 300
                }
            }
        ],
        "fields": {
            "event": "{body.type}",
            "id": "{header.svix-id}"
        },
        "fieldFormats": {
            "id": "opaque_id"
        },
        "instructions": [
            "In the Resend dashboard, open the Webhooks page (resend.com/webhooks) and choose Add Webhook.",
            "Enter this as the endpoint URL: {events_url}",
            "Select the events you want to receive, then create the webhook.",
            "On the webhook's details page, copy the signing secret (it begins whsec_) into the box below."
        ]
    },
    "shopify": {
        "name": "Shopify",
        "setup": "import",
        "verify": [
            {
                "type": "hmac_sha256",
                "encoding": "base64",
                "header": "X-Shopify-Hmac-Sha256",
                "header_format": "{signature}",
                "signed_content": "{body}"
            }
        ],
        "fields": {
            "claimedEvent": "{header.X-Shopify-Topic}",
            "claimedId": "{header.X-Shopify-Webhook-Id}"
        },
        "instructions": [
            "Open the Dev Dashboard (dev.shopify.com/dashboard), choose Apps, and select the app that is installed on your store. To make one, choose Create app, then Start from Dev Dashboard, name it, create a version whose Scopes cover the topics you want, choose Release, and then Install app on your store.",
            "Subscribe the app to the webhook topics you want, such as orders/create, with this address as the destination: {events_url}",
            "Shopify documents two ways to subscribe. With Shopify CLI, add a [[webhooks.subscriptions]] block to the app's shopify.app.toml, with topics set to the list of topics and uri set to the address above, then run shopify app deploy. Or call the GraphQL Admin API mutation webhookSubscriptionCreate with the topic (written like ORDERS_CREATE) and a webhookSubscription whose uri is the address above.",
            "Use a webhook subscription, not an [[events.subscription]] block. Shopify's newer Events deliveries carry differently named headers and are not accepted here.",
            "In the Dev Dashboard, open the app's Settings and copy the Client secret under Credentials into the box below."
        ]
    },
    "slack": {
        "name": "Slack",
        "setup": "import",
        "verify": [
            {
                "type": "hmac_sha256",
                "encoding": "hex",
                "header": "X-Slack-Signature",
                "header_format": "v0={signature}",
                "signed_content": "v0:{timestamp}:{body}",
                "timestamp": {
                    "value": "{header.X-Slack-Request-Timestamp}",
                    "unit": "s",
                    "tolerance_seconds": 300
                }
            }
        ],
        "fields": {
            "event": "{body.event.type}",
            "id": "{body.event_id}"
        },
        "bodyFormats": [
            "json",
            "form"
        ],
        "handshake": {
            "kind": "response",
            "field": "challenge",
            "values": {
                "{body.type}": "url_verification"
            },
            "response": {
                "status": 200,
                "headers": {
                    "Content-Type": "text/plain"
                }
            }
        },
        "instructions": [
            "Open your Slack app's settings at api.slack.com/apps. On Basic Information, copy the Signing Secret into the box below and connect.",
            "Open Event Subscriptions and switch Enable Events on.",
            "Enter this address as the Request URL: {events_url}",
            "Slack posts a challenge to that address straight away and it is answered for you. Wait for the green check mark; if the first attempt timed out, choose Retry.",
            "Under Subscribe to bot events, or under the workspace events section for events seen by the people who authorized the app, add the event types to receive, and save.",
            "If an event type needs a scope the app does not have yet, add the scope under OAuth & Permissions and reinstall the app to the workspace."
        ]
    },
    "smartlead": {
        "name": "Smartlead",
        "setup": "import",
        "secretPrefixes": [
            "whsec_"
        ],
        "verify": [
            {
                "type": "standard_webhooks",
                "tolerance_seconds": 300
            }
        ],
        "fields": {
            "event": "{body.event_type}",
            "id": "{header.webhook-id}"
        },
        "fieldFormats": {
            "id": "opaque_id"
        },
        "instructions": [
            "Create an HTTPS JSON webhook with the desired events and this destination: {events_url}",
            "Save the webhook. Edit it, open Security, select Signing secret, and click Enable signing.",
            "Copy the generated secret, including whsec_. The payload may include lead contact information and message contents.",
            "If you send a test delivery, use the saved URL so it is signed. Check the signed is_test field before taking any business action."
        ]
    },
    "square": {
        "name": "Square",
        "setup": "import",
        "verify": [
            {
                "type": "hmac_sha256",
                "encoding": "base64",
                "header": "x-square-hmacsha256-signature",
                "header_format": "{signature}",
                "signed_content": "{url}{body}"
            }
        ],
        "fields": {
            "event": "{body.type}",
            "id": "{body.event_id}"
        },
        "instructions": [
            "In the Square Developer Console open your application and choose Open.",
            "In the left pane, under Webhooks, choose Subscriptions, then Add subscription.",
            "Enter a name and this as the notification URL: {events_url}",
            "Pick an API version that includes the events you need, select those events and choose Save.",
            "Open the subscription you created to see its Endpoint Details, choose Show in the Signature Key box, and copy the key into the box below."
        ]
    },
    "squarespace": {
        "name": "Squarespace",
        "setup": "import",
        "verify": [
            {
                "type": "hmac_sha256",
                "encoding": "hex",
                "secret": {
                    "decode": "hex"
                },
                "header": "Squarespace-Signature",
                "header_format": "{signature}",
                "signed_content": "{body}"
            }
        ],
        "fields": {
            "event": "{body.topic}",
            "id": "{body.id}",
            "account": "{body.websiteId}"
        },
        "instructions": [
            "Create a Webhook Subscription with an OAuth token for the selected website and event topics.",
            "Set the subscription endpoint to {events_url}.",
            "Enter the hexadecimal signing secret returned by the create response."
        ]
    },
    "stripe": {
        "name": "Stripe",
        "protocol": "stripe-hmac",
        "setup": "import",
        "secretPrefixes": [
            "whsec_"
        ],
        "verify": [
            {
                "type": "hmac_sha256",
                "encoding": "hex",
                "header": "Stripe-Signature",
                "header_format": "t={timestamp},v1={signature}",
                "signed_content": "{timestamp}.{body}",
                "timestamp": {
                    "unit": "s",
                    "tolerance_seconds": 300
                }
            }
        ],
        "fields": {
            "event": "{body.type}",
            "id": "{body.id}"
        },
        "fieldFormats": {
            "id": "opaque_id"
        },
        "instructions": [
            "In the Stripe Dashboard, open the Webhooks tab in Workbench (dashboard.stripe.com/webhooks) and choose Create an event destination.",
            "Select Your account to receive events from your own account.",
            "Choose the payload format, Thin or Snapshot. For Snapshot, also select the API version.",
            "Select the event types to send, then Continue, and choose Webhook endpoint as the destination type.",
            "Continue, and enter this as the Endpoint URL: {events_url}",
            "On the destination's page, choose Reveal secret and copy the signing secret (it begins whsec_) into the box below."
        ]
    },
    "tally": {
        "name": "Tally",
        "setup": "import",
        "verify": [
            {
                "type": "hmac_sha256",
                "encoding": "base64",
                "header": "Tally-Signature",
                "header_format": "{signature}",
                "signed_content": "{body}"
            }
        ],
        "fields": {
            "event": "{body.eventType}",
            "id": "{body.eventId}"
        },
        "instructions": [
            "Publish the form, open its Integrations tab, and choose Connect for Webhooks.",
            "Endpoint URL: {events_url}",
            "Turn on the signing secret option and enter the signing secret, then save."
        ]
    },
    "telegram": {
        "name": "Telegram",
        "setup": "generate",
        "verify": [],
        "fields": {
            "claimedId": "{body.update_id}"
        },
        "instructions": [
            "Choose a secret token of 1 to 256 characters (letters, digits, underscore, hyphen), paste it into the box below and connect.",
            "Call setWebhook for your bot with url set to this address and secret_token set to the same secret: {events_url}",
            "Telegram then sends every update to that address as an HTTPS POST with the header X-Telegram-Bot-Api-Secret-Token holding the secret."
        ],
        "sharedToken": {
            "header": "X-Telegram-Bot-Api-Secret-Token",
            "maxLength": 256
        },
        "claimedEventKeys": [
            "message",
            "edited_message",
            "channel_post",
            "edited_channel_post",
            "business_connection",
            "business_message",
            "edited_business_message",
            "deleted_business_messages",
            "guest_message",
            "message_reaction",
            "message_reaction_count",
            "inline_query",
            "chosen_inline_result",
            "callback_query",
            "widget_query",
            "shared_widget_query",
            "shipping_query",
            "pre_checkout_query",
            "purchased_paid_media",
            "poll",
            "poll_answer",
            "my_chat_member",
            "chat_member",
            "chat_join_request",
            "chat_boost",
            "removed_chat_boost",
            "managed_bot",
            "subscription",
            "stopped_message_generation"
        ]
    },
    "telnyx": {
        "name": "Telnyx",
        "setup": "import",
        "verify": [
            {
                "type": "ed25519",
                "encoding": "base64",
                "header": "Telnyx-Signature-Ed25519",
                "header_format": "{signature}",
                "signed_content": "{header.Telnyx-Timestamp}|{body}",
                "secret": {
                    "decode": "base64"
                },
                "timestamp": {
                    "value": "{header.Telnyx-Timestamp}",
                    "unit": "s",
                    "tolerance_seconds": 300
                },
                "timestampHeader": "Telnyx-Timestamp",
                "toleranceSeconds": 300,
                "keyEncoding": "base64",
                "timestampDelimiter": "|"
            }
        ],
        "fields": {
            "event": "{body.data.event_type}",
            "id": "{body.data.id}",
            "account": "{body.data.payload.messaging_profile_id}"
        },
        "fieldFormats": {
            "id": "uuid",
            "account": "uuid"
        },
        "instructions": [
            "Paste this delivery URL into the messaging profile's webhook settings: {events_url}",
            "Copy the Base64 webhook public key from Mission Control and bind the receiver to the intended messaging profile ID."
        ]
    },
    "toggl-track": {
        "name": "Toggl Track",
        "setup": "import",
        "verify": [
            {
                "type": "hmac_sha256",
                "encoding": "hex",
                "header": "X-Webhook-Signature-256",
                "header_format": "sha256={signature}",
                "signed_content": "{body}"
            }
        ],
        "fields": {},
        "instructions": [
            "In Toggl Track, open Integrations → Webhooks and select the workspace and events for the subscription.",
            "Use this callback URL: {events_url}",
            "Enter a signing secret or copy the generated Signing Secret for this subscription.",
            "Complete Toggl Track's asynchronous validation using the validation code from the PING delivery."
        ]
    },
    "twilio": {
        "name": "Twilio",
        "setup": "import",
        "verify": [
            {
                "type": "hmac_sha1",
                "encoding": "base64",
                "header": "X-Twilio-Signature",
                "header_format": "{signature}",
                "signed_content": "{url}{form_sorted}",
                "reject_url_query_parameter": "bodySHA256"
            }
        ],
        "fields": {},
        "instructions": [
            "Use the account's Primary Auth Token from the Twilio Console dashboard to verify the default form signature.",
            "Register the exact HTTPS callback address ({events_url}) for a form POST and supply that address to the verifier.",
            "This verifier returns canonical signature proof only. Twilio also documents shared keys and the JSON bodySHA256 variant, which require separate verification."
        ]
    },
    "typeform": {
        "name": "Typeform",
        "setup": "import",
        "verify": [
            {
                "type": "hmac_sha256",
                "encoding": "base64",
                "header": "Typeform-Signature",
                "header_format": "sha256={signature}",
                "signed_content": "{body}"
            }
        ],
        "fields": {
            "event": "{body.event_type}",
            "id": "{body.event_id}",
            "account": "{body.form_response.form_id}"
        },
        "instructions": [
            "Create the webhook for one form with PUT https://api.typeform.com/forms/{form_id}/webhooks/{tag}, using a personal token or an OAuth access token that has the webhooks:write scope as a bearer token.",
            "Send a JSON body with url set to {events_url} and enabled set to true. The address must use https.",
            "Set secret in the same body to the signing secret you entered here."
        ]
    },
    "vercel": {
        "name": "Vercel",
        "setup": "import",
        "verify": [
            {
                "type": "hmac_sha1",
                "encoding": "hex",
                "header": "x-vercel-signature",
                "header_format": "{signature}",
                "signed_content": "{body}"
            }
        ],
        "fields": {
            "event": "{body.type}",
            "id": "{body.id}"
        },
        "instructions": [
            "In the Vercel dashboard, choose your team scope and go to Settings, then Webhooks.",
            "Select the events to listen to, such as Deployment Created, Deployment Error or Project Created.",
            "Choose the target projects. Project events are available only when All Team Projects is selected.",
            "Enter this as the endpoint URL: {events_url}",
            "Click Create Webhook. The Webhook Created dialog shows a secret key that is not shown again. Copy it into the box below, then click Done."
        ]
    },
    "webflow": {
        "name": "Webflow",
        "setup": "import",
        "verify": [
            {
                "type": "hmac_sha256",
                "encoding": "hex",
                "header": "x-webflow-signature",
                "header_format": "{signature}",
                "signed_content": "{timestamp}:{body}",
                "timestamp": {
                    "value": "{header.x-webflow-timestamp}",
                    "unit": "ms",
                    "tolerance_seconds": 300
                }
            }
        ],
        "fields": {
            "event": "{body.triggerType}",
            "id": "{body.payload.id}",
            "account": "{body.payload.siteId}"
        },
        "instructions": [
            "Create the webhook with POST https://api.webflow.com/v2/sites/SITE_ID/webhooks, with a body holding triggerType and url.",
            "url: {events_url}",
            "Do not create it in the Webflow dashboard; those webhooks do not carry the signature headers.",
            "Enter the signing secret that applies (the app's client secret, or the webhook's own secret) and save."
        ]
    },
    "whatsapp": {
        "name": "WhatsApp",
        "setup": "import",
        "verify": [
            {
                "type": "hmac_sha256",
                "encoding": "hex",
                "header": "X-Hub-Signature-256",
                "header_format": "sha256={signature}",
                "signed_content": "{body}"
            }
        ],
        "fields": {
            "event": "{event.field}",
            "account": "{event.value.metadata.phone_number_id}"
        },
        "batch": {
            "outer": "entry",
            "inner": "changes"
        },
        "handshake": {
            "kind": "query",
            "field": "hub.challenge",
            "token": "hub.verify_token",
            "values": {
                "hub.mode": "subscribe"
            },
            "response": {
                "status": 200,
                "headers": {
                    "Content-Type": "text/plain"
                }
            }
        },
        "instructions": [
            "Copy the App Secret of your Meta app from the Meta App Dashboard into the box below and connect.",
            "In the App Dashboard, open WhatsApp, Configuration, and enter this address as the Callback URL: {events_url}",
            "Enter the same verification token configured on the receiver, then choose Verify and save. The verification token is separate from the App Secret.",
            "Under Webhook fields, subscribe to messages, which carries incoming messages and the statuses of outgoing ones."
        ]
    },
    "zendesk": {
        "name": "Zendesk",
        "setup": "import",
        "verify": [
            {
                "type": "hmac_sha256",
                "encoding": "base64",
                "header": "X-Zendesk-Webhook-Signature",
                "header_format": "{signature}",
                "signed_content": "{timestamp}{body}",
                "timestamp": {
                    "value": "{header.X-Zendesk-Webhook-Signature-Timestamp}",
                    "unit": "iso",
                    "tolerance_seconds": "host"
                }
            }
        ],
        "fields": {
            "event": "{body.type}",
            "id": "{body.id}",
            "account": "{body.account_id}"
        },
        "fieldFormats": {
            "account": "positive_int64_or_string"
        },
        "instructions": [
            "In Zendesk Admin Center, click Apps and integrations in the sidebar, then select Webhooks > Webhooks, and click Create webhook.",
            "Select Zendesk events, select every event type you want from the dropdown, and click Next. Each webhook has its own signing secret and this connection holds one, so put all the event types on this one webhook.",
            "Enter a Name, and as the Endpoint URL enter: {events_url}",
            "Under Authentication, None required is enough. This connection does not look at an API key, basic or bearer credential; it checks each request's signature.",
            "Click Create webhook. A test sent with Test webhook before this point is signed with Zendesk's static test secret, not the webhook's own, and is refused here.",
            "Open the new webhook from the Webhooks page. On its details page click Reveal secret and copy the secret into the box below.",
            "Enter the decimal account ID from an invocation for this Zendesk instance. The captured request in the webhook's invocation attempts includes the account ID. Incoming deliveries are matched using the signed event payload."
        ]
    }
};
