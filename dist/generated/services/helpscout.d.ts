declare const _default: {
    readonly format: 1;
    readonly id: "helpscout";
    readonly name: "Help Scout";
    readonly reference: {
        readonly domain: "helpscout.com";
        readonly categories: readonly ["customer-support"];
        readonly surfaces: {
            readonly mcp: {
                readonly url: "https://mcp.helpscout.net/mcp";
                readonly registration: "dynamic";
                readonly accepts: readonly [{
                    readonly credential: "mcp_oauth";
                }];
            };
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://api.helpscout.net";
                readonly accepts: readonly [{
                    readonly credential: "oauth_app";
                }, {
                    readonly credential: "app_credentials";
                }];
                readonly check: {
                    readonly request: "GET /v2/users/me";
                    readonly name: "email";
                };
                readonly actions: readonly [{
                    readonly name: "get_current_user";
                    readonly request: "GET /v2/users/me";
                    readonly summary: "Retrieve information about the authenticated user.";
                }, {
                    readonly name: "create_webhook";
                    readonly request: "POST /v2/webhooks";
                    readonly summary: "Create a webhook. Body: url, events and secret (at most 40 characters) are required; notification, label, payloadVersion (V2 or V3) and mailboxIds are optional.";
                    readonly input: {
                        readonly url: {
                            readonly type: "string";
                            readonly required: true;
                            readonly description: "The address the webhook delivers to.";
                        };
                        readonly events: {
                            readonly type: "array";
                            readonly required: true;
                            readonly description: "The events to deliver.";
                        };
                        readonly secret: {
                            readonly type: "string";
                            readonly required: true;
                            readonly description: "The secret the deliveries are signed with, at most 40 characters.";
                        };
                        readonly notification: {
                            readonly type: "boolean";
                            readonly description: "Whether this is a notification webhook.";
                        };
                        readonly label: {
                            readonly type: "string";
                            readonly description: "A label for the webhook.";
                        };
                        readonly payloadVersion: {
                            readonly type: "string";
                            readonly description: "The payload version.";
                            readonly enum: readonly ["V2", "V3"];
                        };
                        readonly mailboxIds: {
                            readonly type: "array";
                            readonly description: "The mailboxes the webhook is for.";
                        };
                    };
                }, {
                    readonly name: "delete_webhook";
                    readonly request: "DELETE /v2/webhooks/{webhookId}";
                    readonly summary: "Delete a webhook.";
                    readonly input: {};
                }];
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "webhook_secret";
                }];
                readonly setup: readonly ["In Help Scout, choose the gear icon (Settings), then Workspace, then Apps, and open the Webhooks app.", "Set the callback URL to {events_url}.", "Choose a secret key and the events to send, then save.", "Copy the same secret key into the box below."];
                readonly verify: {
                    readonly type: "hmac_sha1";
                    readonly encoding: "base64";
                    readonly header: "X-HelpScout-Signature";
                    readonly header_format: "{signature}";
                    readonly signed_content: "{body}";
                };
                readonly event_type: "{header.X-HelpScout-Event}";
                readonly types: readonly [{
                    readonly type: "convo.assigned";
                    readonly summary: "Conversation assigned.";
                }, {
                    readonly type: "convo.created";
                    readonly summary: "Conversation created.";
                }, {
                    readonly type: "convo.ai-answers.created";
                    readonly summary: "Conversation created (AI Answers).";
                }, {
                    readonly type: "convo.deleted";
                    readonly summary: "Conversation deleted.";
                }, {
                    readonly type: "convo.merged";
                    readonly summary: "Conversation merged.";
                }, {
                    readonly type: "convo.moved";
                    readonly summary: "Conversation moved.";
                }, {
                    readonly type: "convo.status";
                    readonly summary: "Conversation status updated.";
                }, {
                    readonly type: "convo.tags";
                    readonly summary: "Conversation tags updated.";
                }, {
                    readonly type: "convo.custom-fields";
                    readonly summary: "Conversation custom fields updated.";
                }, {
                    readonly type: "convo.customer.reply.created";
                    readonly summary: "Customer reply on a conversation.";
                }, {
                    readonly type: "convo.agent.reply.created";
                    readonly summary: "Agent reply on a conversation; only returns data for user-generated threads.";
                }, {
                    readonly type: "convo.note.created";
                    readonly summary: "Note created on a conversation.";
                }, {
                    readonly type: "customer.created";
                    readonly summary: "Customer created; not filterable by inbox, it fires for all customers created globally.";
                }, {
                    readonly type: "customer.updated";
                    readonly summary: "Customer updated.";
                }, {
                    readonly type: "customer.deleted";
                    readonly summary: "Customer deleted.";
                }, {
                    readonly type: "satisfaction.ratings";
                    readonly summary: "Rating received.";
                }, {
                    readonly type: "beacon.chat.created";
                    readonly summary: "Beacon chat created.";
                }, {
                    readonly type: "beacon.chat.customer.replied";
                    readonly summary: "Customer replied in a Beacon chat.";
                }, {
                    readonly type: "beacon.chat.agent.replied";
                    readonly summary: "Agent replied in a Beacon chat.";
                }, {
                    readonly type: "beacon.chat.assigned";
                    readonly summary: "Beacon chat assigned.";
                }, {
                    readonly type: "beacon.chat.ended";
                    readonly summary: "Beacon chat ended.";
                }, {
                    readonly type: "tag.created";
                    readonly summary: "Tag created.";
                }, {
                    readonly type: "tag.updated";
                    readonly summary: "Tag updated.";
                }, {
                    readonly type: "tag.deleted";
                    readonly summary: "Tag deleted.";
                }, {
                    readonly type: "message.survey.response.received";
                    readonly summary: "Survey response received.";
                }, {
                    readonly type: "organization.created";
                    readonly summary: "Organization created.";
                }, {
                    readonly type: "organization.updated";
                    readonly summary: "Organization updated.";
                }, {
                    readonly type: "organization.deleted";
                    readonly summary: "Organization deleted.";
                }, {
                    readonly type: "user.status.changed";
                    readonly summary: "User status changed.";
                }];
            };
        };
        readonly credentials: {
            readonly oauth_app: {
                readonly type: "oauth";
                readonly label: "Sign in with Help Scout, using your own Help Scout app";
                readonly permissions: "What the Help Scout user who approves the app can do in the Mailbox API: the app acts as that user.";
                readonly authorization_url: "https://secure.helpscout.net/authentication/authorizeClientApplication";
                readonly token_url: "https://api.helpscout.net/v2/oauth2/token";
                readonly scopes: readonly [];
                readonly client: {
                    readonly setup: readonly ["In Help Scout, open Your Profile, then My apps, and choose Create My App.", "Set the Redirection URL to this address: {redirect_url}", "Copy the app ID (client ID) and app secret into the boxes below."];
                };
            };
            readonly app_credentials: {
                readonly type: "client_credentials";
                readonly label: "Sign in as your own Help Scout app";
                readonly permissions: "What the Help Scout app is allowed to do in the Mailbox API, with no person approving it. Help Scout describes this flow as meant for internal integrations.";
                readonly token_url: "https://api.helpscout.net/v2/oauth2/token";
                readonly scopes: readonly [];
                readonly client: {
                    readonly setup: readonly ["In Help Scout, open Your Profile, then My apps, and choose Create My App.", "Help Scout asks for a Redirection URL; if you only use this sign-in, a placeholder address is accepted.", "Copy the app ID (client ID) and app secret into the boxes below."];
                };
            };
            readonly mcp_oauth: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with Help Scout (MCP server)";
                readonly permissions: "What the signed-in Help Scout user can view: the connector acts as that user, and Help Scout says it is read-only.";
                readonly discover: "https://mcp.helpscout.net/mcp";
                readonly registration: "dynamic";
            };
            readonly webhook_secret: {
                readonly type: "secret";
                readonly label: "Webhook secret key";
                readonly permissions: "Proves an event came from Help Scout. Grants no access to Help Scout.";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "Secret key";
                    readonly secret: true;
                    readonly help: "The secret key set on the webhook in Help Scout; the same value signs every delivery.";
                }];
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://www.helpscout.com/", "https://docs.helpscout.com/", "https://developer.helpscout.com/", "https://status.helpscout.com/", "https://www.helpscout.com/pricing/"];
            };
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developer.helpscout.com/mailbox-api/overview/authentication/", "https://docs.helpscout.com/article/1779-connect-your-ai-agent-with-help-scout-to-search-conversations-and-pull-reports"];
            };
            readonly api: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developer.helpscout.com/mailbox-api/", "https://developer.helpscout.com/mailbox-api/endpoints/users/me/", "https://developer.helpscout.com/mailbox-api/endpoints/webhooks/create/", "https://developer.helpscout.com/mailbox-api/endpoints/webhooks/delete/"];
            };
            readonly events: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developer.helpscout.com/webhooks/"];
            };
            readonly mcp: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://docs.helpscout.com/article/1779-connect-your-ai-agent-with-help-scout-to-search-conversations-and-pull-reports"];
            };
        };
    };
};
export default _default;
