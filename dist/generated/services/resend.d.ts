declare const _default: {
    readonly format: 1;
    readonly id: "resend";
    readonly name: "Resend";
    readonly surfaces: {
        readonly webhook: {
            readonly protocol: "svix-hmac";
            readonly setup: "import";
            readonly secretPrefixes: readonly ["whsec_"];
        };
    };
    readonly reference: {
        readonly domain: "resend.com";
        readonly categories: readonly ["email"];
        readonly surfaces: {
            readonly mcp: {
                readonly url: "https://mcp.resend.com/mcp";
                readonly registration: "client_id_document";
                readonly accepts: readonly [{
                    readonly credential: "sign_in";
                }, {
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {key}";
                    };
                }];
            };
            readonly api: {
                readonly type: "openapi";
                readonly description: "https://raw.githubusercontent.com/resend/resend-openapi/main/resend.yaml";
                readonly document_operations: readonly ["domains_list"];
                readonly base_url: "https://api.resend.com";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {key}";
                    };
                }];
                readonly refused: readonly [{
                    readonly status: 400;
                }];
                readonly check: {
                    readonly request: "GET /domains";
                };
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "signing_secret";
                }];
                readonly setup: readonly ["In the Resend dashboard, open the Webhooks page (resend.com/webhooks) and choose Add Webhook.", "Enter this as the endpoint URL: {events_url}", "Select the events you want to receive, then create the webhook.", "On the webhook's details page, copy the signing secret (it begins whsec_) into the box below."];
                readonly verify: {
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
                };
                readonly event_type: "{body.type}";
                readonly event_id: "{header.svix-id}";
                readonly field_formats: {
                    readonly id: "opaque_id";
                };
                readonly occurred_at: {
                    readonly value: "{body.created_at}";
                    readonly unit: "iso";
                };
                readonly subscribe: {
                    readonly credential: "api_key";
                    readonly request: "POST /webhooks";
                    readonly body: {
                        readonly endpoint: "{events_url}";
                        readonly events: "{types}";
                    };
                    readonly secret: {
                        readonly from_response: "{signing_secret}";
                    };
                    readonly id: "{id}";
                    readonly unsubscribe: "DELETE /webhooks/{subscription_id}";
                    readonly response_example: {
                        readonly source: "https://resend.com/docs/api-reference/webhooks/create-webhook";
                        readonly request_url: "https://checks.example.com/received";
                        readonly request_events: readonly ["email.received"];
                        readonly request: {
                            readonly method: "POST";
                            readonly url: "https://api.resend.com/webhooks";
                            readonly body: {
                                readonly endpoint: "https://checks.example.com/received";
                                readonly events: readonly ["email.received"];
                            };
                        };
                        readonly cleanup_request: {
                            readonly method: "DELETE";
                            readonly url: "https://api.resend.com/webhooks/4dd369bc-aa82-4ff3-97de-514ae3000ee0";
                        };
                        readonly body: {
                            readonly id: "4dd369bc-aa82-4ff3-97de-514ae3000ee0";
                            readonly signing_secret: "whsec_xxxxxxxxxx";
                        };
                    };
                };
                readonly types: readonly [{
                    readonly type: "email.sent";
                    readonly summary: "Occurs whenever the API request was successful. Resend will attempt to deliver the message to the recipient's mail server.";
                }, {
                    readonly type: "email.delivered";
                    readonly summary: "Occurs whenever Resend successfully delivered the email to the recipient's mail server.";
                }, {
                    readonly type: "email.delivery_delayed";
                    readonly summary: "Occurs whenever the email couldn't be delivered due to a temporary issue, such as the recipient's inbox being full or the receiving server experiencing a transient issue.";
                }, {
                    readonly type: "email.bounced";
                    readonly summary: "Occurs whenever the recipient's mail server permanently rejected the email.";
                }, {
                    readonly type: "email.complained";
                    readonly summary: "Occurs whenever the email was successfully delivered, but the recipient marked it as spam.";
                }, {
                    readonly type: "email.opened";
                    readonly summary: "Occurs whenever the recipient opened the email. Requires open tracking to be enabled.";
                }, {
                    readonly type: "email.clicked";
                    readonly summary: "Occurs whenever the recipient clicks on an email link.";
                }, {
                    readonly type: "email.failed";
                    readonly summary: "Occurs whenever the email failed to send due to an error.";
                }, {
                    readonly type: "email.scheduled";
                    readonly summary: "Occurs whenever the email is scheduled to be sent.";
                }, {
                    readonly type: "email.suppressed";
                    readonly summary: "Occurs whenever the email is suppressed by Resend.";
                }, {
                    readonly type: "email.received";
                    readonly summary: "Occurs whenever Resend successfully receives an email.";
                }, {
                    readonly type: "domain.created";
                    readonly summary: "Occurs when a domain was successfully created.";
                }, {
                    readonly type: "domain.updated";
                    readonly summary: "Occurs when a domain was successfully updated.";
                }, {
                    readonly type: "domain.deleted";
                    readonly summary: "Occurs when a domain was successfully deleted.";
                }, {
                    readonly type: "contact.created";
                    readonly summary: "Occurs whenever a contact was successfully created.";
                }, {
                    readonly type: "contact.updated";
                    readonly summary: "Occurs whenever a contact was successfully updated.";
                }, {
                    readonly type: "contact.deleted";
                    readonly summary: "Occurs whenever a contact was successfully deleted.";
                }, {
                    readonly type: "contact.topics.updated";
                    readonly summary: "Occurs whenever a contact's topic subscriptions change.";
                }, {
                    readonly type: "suppression.added";
                    readonly summary: "Occurs whenever an email address was added to the suppression list.";
                }, {
                    readonly type: "suppression.removed";
                    readonly summary: "Occurs whenever an email address is removed from your suppression list.";
                }, {
                    readonly type: "topic.created";
                    readonly summary: "Occurs whenever a topic is created.";
                }, {
                    readonly type: "topic.updated";
                    readonly summary: "Occurs whenever a topic is updated.";
                }, {
                    readonly type: "topic.deleted";
                    readonly summary: "Occurs whenever a topic is deleted.";
                }, {
                    readonly type: "inbox.created";
                    readonly summary: "Occurs whenever an inbox is created.";
                }, {
                    readonly type: "inbox.updated";
                    readonly summary: "Occurs whenever an inbox's settings change.";
                }, {
                    readonly type: "inbox.deleted";
                    readonly summary: "Occurs whenever an inbox is deleted.";
                }, {
                    readonly type: "inbox.thread.created";
                    readonly summary: "Occurs whenever the first email of a thread lands in the inbox, inbound or outbound.";
                }, {
                    readonly type: "inbox.thread.folder.updated";
                    readonly summary: "Occurs whenever a thread moves between folders.";
                }, {
                    readonly type: "inbox.thread.assigned";
                    readonly summary: "Occurs whenever a thread is assigned or reassigned.";
                }, {
                    readonly type: "inbox.thread.unassigned";
                    readonly summary: "Occurs whenever a thread is unassigned.";
                }, {
                    readonly type: "inbox.thread.labels.updated";
                    readonly summary: "Occurs whenever a label is applied to or removed from a thread.";
                }, {
                    readonly type: "inbox.email.received";
                    readonly summary: "Occurs whenever an inbound email is added to a thread.";
                }, {
                    readonly type: "inbox.email.sent";
                    readonly summary: "Occurs whenever an outbound email is accepted for delivery and added to a thread.";
                }, {
                    readonly type: "inbox.draft.created";
                    readonly summary: "Occurs whenever a draft is created, standalone or reply.";
                }, {
                    readonly type: "inbox.draft.updated";
                    readonly summary: "Occurs whenever a draft is edited.";
                }, {
                    readonly type: "inbox.draft.sent";
                    readonly summary: "Occurs whenever a draft is sent.";
                }, {
                    readonly type: "inbox.draft.deleted";
                    readonly summary: "Occurs whenever a draft is discarded.";
                }];
            };
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with Resend";
                readonly permissions: "Whatever the Resend account you sign in to allows through the hosted MCP server. This sign-in works on the MCP server only, not on the API.";
                readonly discover: "https://mcp.resend.com/mcp";
            };
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Resend API key";
                readonly permissions: "A key with full access can manage everything on the account (emails, domains, contacts, webhooks and more); a key limited to sending can only send email. Resend's MCP page says the hosted server also accepts a key as a bearer token.";
                readonly fields: readonly [{
                    readonly id: "key";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly placeholder: "re_...";
                    readonly help: "Create a key under API Keys in the Resend dashboard. Listing domains, which the connection check does, needs a key that is not limited to sending.";
                }];
            };
            readonly signing_secret: {
                readonly type: "secret";
                readonly label: "Webhook signing secret";
                readonly permissions: "Proves an event came from Resend. Grants no access to Resend.";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "Signing secret";
                    readonly secret: true;
                    readonly placeholder: "whsec_...";
                    readonly help: "Shown on the webhook's details page in the Resend dashboard. Each webhook has its own.";
                }];
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://resend.com/brand", "https://resend.com"];
            };
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://resend.com/docs/mcp-server", "https://raw.githubusercontent.com/resend/resend-openapi/main/resend.yaml"];
            };
            readonly mcp: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://resend.com/docs/mcp-server"];
            };
            readonly api: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://raw.githubusercontent.com/resend/resend-openapi/main/resend.yaml", "https://resend.com/docs/api-reference/errors"];
            };
            readonly events: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://resend.com/docs/webhooks/verify-webhooks-requests.md", "https://resend.com/docs/webhooks/create-webhook", "https://resend.com/docs/webhooks/event-types", "https://raw.githubusercontent.com/resend/resend-openapi/main/resend.yaml", "https://docs.svix.com/receiving/verifying-payloads/how-manual", "https://docs.svix.com/receiving/verifying-payloads/why"];
            };
        };
    };
};
export default _default;
