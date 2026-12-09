declare const _default: {
    readonly format: 1;
    readonly id: "calcom";
    readonly name: "Cal.com";
    readonly reference: {
        readonly domain: "cal.com";
        readonly categories: readonly ["scheduling"];
        readonly surfaces: {
            readonly mcp: {
                readonly url: "https://mcp.cal.com/mcp";
                readonly registration: "client_id_document";
                readonly accepts: readonly [{
                    readonly credential: "sign_in";
                }];
            };
            readonly api: {
                readonly type: "openapi";
                readonly description: "https://cal.com/docs/api-reference/v2/openapi.json";
                readonly document_operations: readonly ["MeController_getMe"];
                readonly base_url: "https://api.cal.com";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /v2/me";
                    readonly account: "{data.email}";
                };
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "webhook_secret";
                }];
                readonly setup: readonly ["In Cal.com, open Settings, Developer, Webhooks (the page settings/developer/webhooks).", "Subscriber URL: {events_url}", "Select the triggers to send.", "Enter the signing secret and save. Cal.com says the secret is write-only, so keep a copy."];
                readonly verify: {
                    readonly type: "hmac_sha256";
                    readonly encoding: "hex";
                    readonly header: "X-Cal-Signature-256";
                    readonly header_format: "{signature}";
                    readonly signed_content: "{body}";
                };
                readonly event_type: "{body.triggerEvent}";
                readonly subscribe: {
                    readonly credential: "api_key";
                    readonly request: "POST /v2/webhooks";
                    readonly body: {
                        readonly active: true;
                        readonly subscriberUrl: "{events_url}";
                        readonly triggers: "{types}";
                        readonly secret: "{secret}";
                    };
                    readonly secret: {
                        readonly generate: true;
                    };
                    readonly id: "{data.id}";
                    readonly unsubscribe: "DELETE /v2/webhooks/{subscription_id}";
                    readonly response_callback_url: "data.subscriberUrl";
                    readonly response_events: "data.triggers";
                    readonly expect: {
                        readonly status: "success";
                        readonly "data.active": true;
                    };
                    readonly response_example: {
                        readonly source: "https://cal.com/docs/api-reference/v2/webhooks/create-a-webhook.md";
                        readonly request_url: "https://example.com/webhooks";
                        readonly request_events: readonly ["BOOKING_CREATED"];
                        readonly request: {
                            readonly method: "POST";
                            readonly url: "https://api.cal.com/v2/webhooks";
                            readonly secret: "fixture-signing-secret";
                            readonly body: {
                                readonly active: true;
                                readonly subscriberUrl: "https://example.com/webhooks";
                                readonly triggers: readonly ["BOOKING_CREATED"];
                                readonly secret: "fixture-signing-secret";
                            };
                        };
                        readonly cleanup_request: {
                            readonly method: "DELETE";
                            readonly url: "https://api.cal.com/v2/webhooks/123";
                        };
                        readonly body: {
                            readonly status: "success";
                            readonly data: {
                                readonly id: 123;
                                readonly subscriberUrl: "https://example.com/webhooks";
                                readonly triggers: readonly ["BOOKING_CREATED"];
                                readonly active: true;
                            };
                        };
                    };
                };
                readonly types: readonly [{
                    readonly type: "BOOKING_CREATED";
                    readonly summary: "The Created trigger in Cal.com's Booking group.";
                }, {
                    readonly type: "BOOKING_PAYMENT_INITIATED";
                    readonly summary: "The Payment Initiated trigger in Cal.com's Booking group.";
                }, {
                    readonly type: "BOOKING_PAID";
                    readonly summary: "The Paid trigger in Cal.com's Booking group.";
                }, {
                    readonly type: "BOOKING_RESCHEDULED";
                    readonly summary: "The Rescheduled trigger in Cal.com's Booking group.";
                }, {
                    readonly type: "BOOKING_REQUESTED";
                    readonly summary: "The Requested trigger in Cal.com's Booking group.";
                }, {
                    readonly type: "BOOKING_CANCELLED";
                    readonly summary: "The Cancelled trigger in Cal.com's Booking group.";
                }, {
                    readonly type: "BOOKING_REJECTED";
                    readonly summary: "The Rejected trigger in Cal.com's Booking group.";
                }, {
                    readonly type: "BOOKING_SEAT_REJECTED";
                    readonly summary: "The Seat Rejected trigger in Cal.com's Booking group.";
                }, {
                    readonly type: "BOOKING_NO_SHOW_UPDATED";
                    readonly summary: "The No-Show Updated trigger in Cal.com's Booking group.";
                }, {
                    readonly type: "BOOKING_LOCATION_UPDATED";
                    readonly summary: "The Location Updated trigger in Cal.com's Booking group.";
                }, {
                    readonly type: "BOOKING_TITLE_UPDATED";
                    readonly summary: "The Title Updated trigger in Cal.com's Booking group.";
                }, {
                    readonly type: "BOOKING_REASSIGNED";
                    readonly summary: "The Reassigned trigger in Cal.com's Booking group.";
                }, {
                    readonly type: "BOOKING_SEAT_ACCEPTED";
                    readonly summary: "The Seat Accepted trigger in Cal.com's Booking group.";
                }, {
                    readonly type: "FORM_SUBMITTED";
                    readonly summary: "The Form Submitted trigger in Cal.com's Forms and routing group.";
                }, {
                    readonly type: "MEETING_ENDED";
                    readonly summary: "The Meeting Ended trigger in Cal.com's Meetings group.";
                }, {
                    readonly type: "MEETING_STARTED";
                    readonly summary: "The Meeting Started trigger in Cal.com's Meetings group.";
                }, {
                    readonly type: "RECORDING_READY";
                    readonly summary: "The Recording Ready trigger in Cal.com's Recordings group.";
                }, {
                    readonly type: "INSTANT_MEETING";
                    readonly summary: "The Instant Meeting Created trigger in Cal.com's Meetings group.";
                }, {
                    readonly type: "INSTANT_MEETING_ACCEPTED";
                    readonly summary: "The Instant Meeting Accepted trigger in Cal.com's Meetings group.";
                }, {
                    readonly type: "RECORDING_TRANSCRIPTION_GENERATED";
                    readonly summary: "The Recording Transcription Generated trigger in Cal.com's Recordings group.";
                }, {
                    readonly type: "OOO_CREATED";
                    readonly summary: "The Out of Office Created trigger in Cal.com's Other group.";
                }, {
                    readonly type: "AFTER_HOSTS_CAL_VIDEO_NO_SHOW";
                    readonly summary: "The After Hosts Didn't Join Cal Video trigger in Cal.com's Meetings group.";
                }, {
                    readonly type: "AFTER_GUESTS_CAL_VIDEO_NO_SHOW";
                    readonly summary: "The After Guests Didn't Join Cal Video trigger in Cal.com's Meetings group.";
                }, {
                    readonly type: "FORM_SUBMITTED_NO_EVENT";
                    readonly summary: "The Form Submitted No Event trigger in Cal.com's Forms and routing group.";
                }, {
                    readonly type: "ROUTING_FORM_FALLBACK_HIT";
                    readonly summary: "The Routing Form Fallback Hit trigger in Cal.com's Forms and routing group.";
                }, {
                    readonly type: "DELEGATION_CREDENTIAL_ERROR";
                    readonly summary: "The Error trigger in Cal.com's Delegation credentials group.";
                }, {
                    readonly type: "WRONG_ASSIGNMENT_REPORT";
                    readonly summary: "The Wrong Assignment Report trigger in Cal.com's Other group.";
                }, {
                    readonly type: "DELEGATION_CREDENTIAL_SECRET_ROTATION_FAILED";
                    readonly summary: "The Secret Rotation Failed trigger in Cal.com's Delegation credentials group.";
                }, {
                    readonly type: "DELEGATION_CREDENTIAL_ROTATION_REQUIRED";
                    readonly summary: "The Rotation Required trigger in Cal.com's Delegation credentials group.";
                }, {
                    readonly type: "DELEGATION_CREDENTIAL_SECRET_ROTATED";
                    readonly summary: "The Secret Rotated trigger in Cal.com's Delegation credentials group.";
                }, {
                    readonly type: "CALENDAR_ENTRY_REJECTED";
                    readonly summary: "The Calendar Entry Rejected trigger in Cal.com's Other group.";
                }, {
                    readonly type: "CAL_EVENT_REGISTRATION_REQUESTED";
                    readonly summary: "The Requested trigger in Cal.com's Cal Event registrations group.";
                }, {
                    readonly type: "CAL_EVENT_REGISTRATION_CONFIRMED";
                    readonly summary: "The Confirmed trigger in Cal.com's Cal Event registrations group.";
                }, {
                    readonly type: "CAL_EVENT_REGISTRATION_WAITLISTED";
                    readonly summary: "The Waitlisted trigger in Cal.com's Cal Event registrations group.";
                }, {
                    readonly type: "CAL_EVENT_REGISTRATION_DECLINED";
                    readonly summary: "The Declined trigger in Cal.com's Cal Event registrations group.";
                }, {
                    readonly type: "CAL_EVENT_REGISTRATION_CANCELLED";
                    readonly summary: "The Cancelled trigger in Cal.com's Cal Event registrations group.";
                }, {
                    readonly type: "SEQUENCE_BOOKING_CREATED";
                    readonly summary: "Sequence Booking Created trigger; the page says it is available only for team, organization and platform OAuth client webhooks.";
                }];
            };
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with Cal.com";
                readonly permissions: "What the signed-in person grants on Cal.com's consent screen, which the MCP page says also asks for team, organization and contact scopes. This sign-in works on the MCP server only.";
                readonly discover: "https://mcp.cal.com/mcp";
                readonly registration: "dynamic";
            };
            readonly api_key: {
                readonly type: "secret";
                readonly label: "API key";
                readonly permissions: "Everything the key's owner can do through the Cal.com API.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly placeholder: "cal_...";
                    readonly help: "Create one in Cal.com under Settings, Security, API Keys.";
                }];
            };
            readonly webhook_secret: {
                readonly type: "secret";
                readonly label: "Webhook secret";
                readonly permissions: "Proves an event came from Cal.com. Grants no access to Cal.com.";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "Signing secret";
                    readonly secret: true;
                    readonly help: "Any text you choose. Enter the same value in the webhook's secret field in Cal.com.";
                }];
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://cal.com", "https://cal.com/brand", "https://cal.com/docs/api-reference/v2/introduction.md", "https://cal.com/docs/api-reference/v2/introduction.md", "https://cal.com/pricing"];
            };
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://cal.com/docs/mcp-server", "https://cal.com/docs/api-reference/v2/introduction.md"];
            };
            readonly mcp: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://cal.com/docs/mcp-server"];
            };
            readonly api: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://cal.com/docs/api-reference/v2/openapi.json", "https://cal.com/docs/api-reference/v2/v1-v2-differences", "https://cal.com/docs/api-reference/v2/me/get-my-profile.md"];
            };
            readonly events: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://cal.com/help/webhooks", "https://cal.com/docs/features/workflow-webhooks.md", "https://cal.com/docs/api-reference/v2/webhooks/create-a-webhook.md", "https://cal.com/docs/api-reference/v2/webhooks/delete-a-webhook.md"];
            };
        };
    };
};
export default _default;
