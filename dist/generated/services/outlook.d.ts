declare const _default: {
    readonly format: 1;
    readonly id: "outlook";
    readonly name: "Microsoft Outlook";
    readonly reference: {
        readonly domain: "microsoft.com";
        readonly categories: readonly ["email"];
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://graph.microsoft.com";
                readonly accepts: readonly [{
                    readonly credential: "sign_in";
                }];
                readonly check: {
                    readonly request: "GET /v1.0/me";
                    readonly account: "{userPrincipalName}";
                };
                readonly actions: readonly [{
                    readonly name: "list_messages";
                    readonly request: "GET /v1.0/me/messages";
                    readonly summary: "List messages in the signed-in user's mailbox. Takes OData query parameters such as $top (1 to 1000, default 10), $select, $filter and $orderby; follow @odata.nextLink for the next page.";
                }, {
                    readonly name: "get_message";
                    readonly request: "GET /v1.0/me/messages/{id}";
                    readonly summary: "Get one message by its id. $select limits the properties returned.";
                }, {
                    readonly name: "send_mail";
                    readonly request: "POST /v1.0/me/sendMail";
                    readonly summary: "Send a message as the signed-in user. The body holds message (required) and optionally saveToSentItems; answers 202 with no body.";
                    readonly input: {
                        readonly message: {
                            readonly type: "object";
                            readonly required: true;
                            readonly description: "The message to send.";
                        };
                        readonly saveToSentItems: {
                            readonly type: "boolean";
                            readonly description: "Whether to save the message in Sent Items.";
                        };
                    };
                }, {
                    readonly name: "reply_to_message";
                    readonly request: "POST /v1.0/me/messages/{id}/reply";
                    readonly summary: "Reply to the sender of a message. The body holds comment, or a message with the body, but not both; answers 202 with no body and saves the reply in Sent Items.";
                    readonly input: {
                        readonly comment: {
                            readonly type: "string";
                            readonly description: "A comment to include. Give comment or message, not both.";
                        };
                        readonly message: {
                            readonly type: "object";
                            readonly description: "A message holding the body of the reply. Give comment or message, not both.";
                        };
                    };
                }, {
                    readonly name: "list_events";
                    readonly request: "GET /v1.0/me/events";
                    readonly summary: "List events in the signed-in user's default calendar, as single instances and series masters, not expanded occurrences. Takes OData query parameters.";
                }, {
                    readonly name: "list_calendar_view";
                    readonly request: "GET /v1.0/me/calendar/calendarView?startDateTime={startDateTime}&endDateTime={endDateTime}";
                    readonly summary: "List the events, including occurrences of recurring ones, between two ISO 8601 times. A time with no offset is read as UTC.";
                }, {
                    readonly name: "create_event";
                    readonly request: "POST /v1.0/me/events";
                    readonly summary: "Create an event in the default calendar. The body holds subject, body, start and end (each a dateTime and timeZone), location and attendees; answers 201 with the event.";
                    readonly input: {
                        readonly subject: {
                            readonly type: "string";
                            readonly description: "The subject of the event.";
                        };
                        readonly body: {
                            readonly type: "object";
                            readonly description: "The body of the event.";
                        };
                        readonly start: {
                            readonly type: "object";
                            readonly description: "The start, as a dateTime and a timeZone.";
                        };
                        readonly end: {
                            readonly type: "object";
                            readonly description: "The end, as a dateTime and a timeZone.";
                        };
                        readonly location: {
                            readonly type: "object";
                            readonly description: "The location of the event.";
                        };
                        readonly attendees: {
                            readonly type: "array";
                            readonly description: "The attendees of the event.";
                        };
                    };
                }, {
                    readonly name: "update_event";
                    readonly request: "PATCH /v1.0/me/events/{id}";
                    readonly summary: "Change an event. The body holds only the properties to change, such as subject, start, end, attendees, location, body or showAs; answers 200 with the event.";
                    readonly input: {
                        readonly subject: {
                            readonly type: "string";
                            readonly description: "The subject of the event.";
                        };
                        readonly body: {
                            readonly type: "object";
                            readonly description: "The body of the event.";
                        };
                        readonly start: {
                            readonly type: "object";
                            readonly description: "The start, as a dateTime and a timeZone.";
                        };
                        readonly end: {
                            readonly type: "object";
                            readonly description: "The end, as a dateTime and a timeZone.";
                        };
                        readonly location: {
                            readonly type: "object";
                            readonly description: "The location of the event.";
                        };
                        readonly attendees: {
                            readonly type: "array";
                            readonly description: "The attendees of the event.";
                        };
                        readonly showAs: {
                            readonly type: "string";
                            readonly description: "The status to show for the event.";
                        };
                    };
                }];
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "change_secret";
                }];
                readonly requires: "The subscribing app needs read permission on the resource: Mail.Read or Mail.ReadBasic for messages, Calendars.Read for events. The endpoint must be HTTPS.";
                readonly setup: readonly ["Create the subscription with POST https://graph.microsoft.com/v1.0/subscriptions, for example for the resource me/mailFolders('Inbox')/messages or me/events, with changeType created, updated or deleted.", "Set notificationUrl to: {events_url}", "Set clientState to a secret text of your choice, up to 128 characters, and enter the same text as the client state below.", "Set expirationDateTime. Outlook message, event and contact subscriptions last at most 10,080 minutes, so renew before it passes.", "Microsoft Graph first sends a validation request carrying a validationToken query value; it is answered automatically with that token as plain text."];
                readonly handshake: {
                    readonly when: {
                        readonly query: "validationToken";
                    };
                    readonly respond: {
                        readonly status: 200;
                        readonly headers: {
                            readonly "Content-Type": "text/plain";
                        };
                        readonly body: "{query.validationToken}";
                    };
                };
                readonly verify: {
                    readonly type: "token";
                    readonly body_field: "value.0.clientState";
                };
                readonly batch: "body.value";
                readonly event_type: "{event.changeType}";
                readonly event_id: "{event.id}";
                readonly types: readonly [{
                    readonly type: "created";
                    readonly summary: "A change of type created in the subscribed resource raises a change notification.";
                }, {
                    readonly type: "updated";
                    readonly summary: "A change of type updated in the subscribed resource raises a change notification.";
                }, {
                    readonly type: "deleted";
                    readonly summary: "A change of type deleted in the subscribed resource raises a change notification.";
                }];
                readonly subscribe: {
                    readonly credential: "sign_in";
                    readonly request: "POST /v1.0/subscriptions";
                    readonly inputs: readonly [{
                        readonly id: "resource";
                        readonly label: "Resource";
                        readonly placeholder: "me/events";
                        readonly help: "me/mailFolders('Inbox')/messages for new mail in the inbox, me/messages for every folder, or me/events for calendar events.";
                        readonly pattern: "^me/(messages|events|mailFolders\\('[A-Za-z]+'\\)/messages)$";
                    }];
                    readonly body: {
                        readonly changeType: "{types}";
                        readonly notificationUrl: "{events_url}";
                        readonly resource: "{resource}";
                        readonly expirationDateTime: "{expires_at}";
                        readonly clientState: "{secret}";
                    };
                    readonly types_as: "comma";
                    readonly lasts_seconds: 604800;
                    readonly renew: {
                        readonly request: "PATCH /v1.0/subscriptions/{subscription_id}";
                        readonly response_id: "id";
                        readonly body: {
                            readonly expirationDateTime: "{expires_at}";
                        };
                    };
                    readonly secret: {
                        readonly generate: {
                            readonly max_length: 128;
                        };
                    };
                    readonly id: "{id}";
                    readonly expires_at: "{expirationDateTime}";
                    readonly unsubscribe: "DELETE /v1.0/subscriptions/{subscription_id}";
                    readonly response_callback_url: "notificationUrl";
                    readonly response_events: "changeType";
                    readonly response_events_format: "comma";
                    readonly response_example: {
                        readonly source: "https://learn.microsoft.com/en-us/graph/api/subscription-post-subscriptions?view=graph-rest-1.0";
                        readonly request_url: "https://example.com/webhooks";
                        readonly request_events: readonly ["created"];
                        readonly cleanup_request: {
                            readonly method: "DELETE";
                            readonly url: "https://graph.microsoft.com/v1.0/subscriptions/7f105c7d-2dc5-4530-97cd-4e7ae6534c07";
                        };
                        readonly cleanup_response: {
                            readonly source: "https://learn.microsoft.com/en-us/graph/api/subscription-delete?view=graph-rest-1.0";
                            readonly status: 204;
                        };
                        readonly request: {
                            readonly method: "POST";
                            readonly url: "https://graph.microsoft.com/v1.0/subscriptions";
                            readonly at: "2026-12-07T12:00:00.000Z";
                            readonly inputs: {
                                readonly resource: "me/mailFolders('Inbox')/messages";
                            };
                            readonly secret: "fixture-client-state";
                            readonly body: {
                                readonly changeType: "created";
                                readonly notificationUrl: "https://example.com/webhooks";
                                readonly resource: "me/mailFolders('Inbox')/messages";
                                readonly expirationDateTime: "2026-12-14T12:00:00.000Z";
                                readonly clientState: "fixture-client-state";
                            };
                        };
                        readonly renewal: {
                            readonly source: "https://learn.microsoft.com/en-us/graph/api/subscription-update?view=graph-rest-1.0";
                            readonly at: "2026-12-07T17:00:00.000Z";
                            readonly request: {
                                readonly method: "PATCH";
                                readonly url: "https://graph.microsoft.com/v1.0/subscriptions/7f105c7d-2dc5-4530-97cd-4e7ae6534c07";
                                readonly body: {
                                    readonly expirationDateTime: "2026-12-14T17:00:00.000Z";
                                };
                            };
                            readonly body: {
                                readonly id: "7f105c7d-2dc5-4530-97cd-4e7ae6534c07";
                                readonly expirationDateTime: "2026-12-12T10:00:00.9825275+00:00";
                            };
                            readonly expires_at: "2026-12-12T10:00:00.982Z";
                        };
                        readonly body: {
                            readonly id: "7f105c7d-2dc5-4530-97cd-4e7ae6534c07";
                            readonly resource: "me/mailFolders('Inbox')/messages";
                            readonly changeType: "created";
                            readonly notificationUrl: "https://example.com/webhooks";
                            readonly expirationDateTime: "2026-12-07T17:30:00.9825275+00:00";
                        };
                    };
                };
            };
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth";
                readonly label: "Sign in with your Microsoft Entra app";
                readonly permissions: "Acts as the person who signs in: it can read and write their mail messages (Mail.ReadWrite), send mail (Mail.Send), read and write their calendars and events (Calendars.ReadWrite), read their profile (User.Read), and renew itself without asking again (offline_access). It cannot reach other people's mailboxes through these delegated permissions.";
                readonly authorization_url: "https://login.microsoftonline.com/common/oauth2/v2.0/authorize";
                readonly token_url: "https://login.microsoftonline.com/common/oauth2/v2.0/token";
                readonly scopes: readonly ["User.Read", "Mail.ReadWrite", "Mail.Send", "Calendars.ReadWrite", "offline_access"];
                readonly client: {
                    readonly setup: readonly ["Sign in to the Microsoft Entra admin center, go to Entra ID > App registrations and choose New registration.", "Name the app. Under Supported account types, choose \"Any Entra ID Tenant + Personal Microsoft accounts\" to allow both work or school and personal sign-ins, or a narrower option if you only need some. The common address this entry uses serves any account type the app allows.", "On the app's Overview page, copy the Application (client) ID.", "Under Manage choose Authentication, then Add Redirect URI, select the Web tile and enter the address below, then choose Configure.", "Redirect address: {redirect_url}", "Under Certificates & secrets choose New client secret, add it, and copy the secret Value at once; it is shown only once.", "Paste the client ID and the secret value into the boxes below."];
                };
            };
            readonly change_secret: {
                readonly type: "secret";
                readonly label: "Change notification client state";
                readonly permissions: "Proves a change notification came from Microsoft Graph. Grants no access to Outlook.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Client state";
                    readonly secret: true;
                    readonly help: "A secret text of up to 128 characters that you choose and send as clientState when you create the subscription.";
                }];
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://www.microsoft.com/en-us/microsoft-365/outlook/email-and-calendar-software-microsoft-outlook", "https://www.microsoft.com/en-us/legal/intellectualproperty/trademarks"];
            };
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://learn.microsoft.com/en-us/entra/identity-platform/v2-oauth2-auth-code-flow", "https://learn.microsoft.com/en-us/entra/identity-platform/quickstart-register-app", "https://learn.microsoft.com/en-us/entra/identity-platform/how-to-add-redirect-uri", "https://learn.microsoft.com/en-us/graph/api/user-list-messages?view=graph-rest-1.0", "https://learn.microsoft.com/en-us/graph/api/user-post-events?view=graph-rest-1.0", "https://learn.microsoft.com/en-us/graph/api/user-get?view=graph-rest-1.0", "https://learn.microsoft.com/en-us/graph/api/user-sendmail?view=graph-rest-1.0"];
            };
            readonly mcp: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://learn.microsoft.com/en-us/microsoft-agent-365/tooling-servers-overview", "https://learn.microsoft.com/en-us/microsoft-copilot-studio/mcp-mail-tools"];
            };
            readonly api: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://learn.microsoft.com/en-us/graph/api/user-get?view=graph-rest-1.0", "https://learn.microsoft.com/en-us/graph/api/user-list-messages?view=graph-rest-1.0", "https://learn.microsoft.com/en-us/graph/api/message-get?view=graph-rest-1.0", "https://learn.microsoft.com/en-us/graph/api/user-sendmail?view=graph-rest-1.0", "https://learn.microsoft.com/en-us/graph/api/message-reply?view=graph-rest-1.0", "https://learn.microsoft.com/en-us/graph/api/user-list-events?view=graph-rest-1.0", "https://learn.microsoft.com/en-us/graph/api/calendar-list-calendarview?view=graph-rest-1.0", "https://learn.microsoft.com/en-us/graph/api/user-post-events?view=graph-rest-1.0", "https://learn.microsoft.com/en-us/graph/api/event-update?view=graph-rest-1.0", "https://github.com/microsoftgraph/msgraph-metadata"];
            };
            readonly events: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://learn.microsoft.com/en-us/graph/change-notifications-delivery-webhooks", "https://learn.microsoft.com/en-us/graph/api/subscription-post-subscriptions?view=graph-rest-1.0", "https://learn.microsoft.com/en-us/graph/api/resources/subscription?view=graph-rest-1.0", "https://learn.microsoft.com/en-us/graph/api/subscription-update?view=graph-rest-1.0", "https://learn.microsoft.com/en-us/graph/api/subscription-delete?view=graph-rest-1.0"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "events";
            readonly needs: "events.outlook_owner_subscription_lifecycle";
            readonly detail: "Verify callback validation, credential scope, subscription creation, actual renewal expiry, accepted delivery, and removal on the selected tenant resource.";
        }];
    };
};
export default _default;
