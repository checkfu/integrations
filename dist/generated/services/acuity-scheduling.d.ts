declare const _default: {
    readonly format: 1;
    readonly id: "acuity-scheduling";
    readonly name: "Acuity Scheduling";
    readonly reference: {
        readonly domain: "acuityscheduling.com";
        readonly categories: readonly ["scheduling"];
        readonly credentials: {
            readonly basic: {
                readonly type: "secret";
                readonly label: "Acuity user ID and API key";
                readonly permissions: "Uses the Acuity account associated with the numeric user ID. Acuity documents this credential for API access on Premium or Powerhouse plans.";
                readonly fields: readonly [{
                    readonly id: "user_id";
                    readonly label: "Acuity user ID";
                    readonly secret: false;
                    readonly pattern: "^[0-9]+$";
                    readonly help: "In Acuity, open Integrations and select View Credentials under API.";
                }, {
                    readonly id: "api_key";
                    readonly label: "Acuity API key";
                    readonly secret: true;
                    readonly help: "Copy the API key from the same Acuity API credentials screen as the user ID.";
                }];
            };
            readonly oauth_app: {
                readonly type: "oauth";
                readonly label: "Sign in with your Acuity OAuth app";
                readonly permissions: "The api-v1 scope allows API access as the Acuity user who grants the application access. The guide documents one API scope.";
                readonly authorization_url: "https://acuityscheduling.com/oauth2/authorize";
                readonly token_url: "https://acuityscheduling.com/oauth2/token";
                readonly client_auth: "client_secret_post";
                readonly scopes: readonly ["api-v1"];
                readonly client: {
                    readonly setup: readonly ["Register your application through the Acuity OAuth2 client registration form at https://acuityscheduling.com/oauth2/register.", "Use this exact redirect URI for the registered client: {redirect_url}", "Enter the assigned client ID and client secret for the registered application."];
                };
            };
            readonly webhook_key: {
                readonly type: "secret";
                readonly label: "Acuity API key for webhook verification";
                readonly permissions: "This is an Acuity API credential that can authenticate API requests when paired with its user ID. Acuity signs static webhooks with the main admin's API key and dynamic webhooks with the user account's API key.";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "Acuity API key";
                    readonly secret: true;
                    readonly help: "Use the main admin's API key for static webhooks or the subscribing account's API key for dynamic webhooks.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://acuityscheduling.com/api/v1";
                readonly accepts: readonly [{
                    readonly credential: "basic";
                    readonly send: {
                        readonly basic: {
                            readonly username: "{user_id}";
                            readonly password: "{api_key}";
                        };
                    };
                }, {
                    readonly credential: "oauth_app";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /me";
                    readonly account: "{id}";
                };
                readonly actions: readonly [{
                    readonly name: "list_available_dates";
                    readonly request: "GET /availability/dates";
                    readonly summary: "List the dates with availability in one month for one appointment type and one calendar.";
                    readonly input: {
                        readonly month: {
                            readonly type: "string";
                            readonly in: "query";
                            readonly required: true;
                            readonly description: "Month to check in YYYY-MM format.";
                        };
                        readonly appointmentTypeID: {
                            readonly type: "integer";
                            readonly in: "query";
                            readonly required: true;
                            readonly description: "Numeric ID of the Acuity appointment type.";
                        };
                        readonly calendarID: {
                            readonly type: "integer";
                            readonly in: "query";
                            readonly required: true;
                            readonly description: "Numeric ID of the Acuity calendar to check.";
                        };
                    };
                }];
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "webhook_key";
                }];
                readonly requires: "An Acuity owner or admin contributor and the API key Acuity uses for the selected webhook setup. Dynamic registration also requires API access.";
                readonly setup: readonly ["For a static webhook, set the callback URL in the Acuity Integrations Webhook section. Use HTTPS on port 443 and keep the URL at or below 256 characters.", "For a dynamic webhook, send one event identifier and the callback URL as event and target in a JSON POST to /api/v1/webhooks. The API returns the subscription ID and status.", "List dynamic subscriptions with GET /api/v1/webhooks and end a dynamic subscription with DELETE /api/v1/webhooks/{id}."];
                readonly by_hand: true;
                readonly body_formats: readonly ["form"];
                readonly deliveries_repeat: true;
                readonly verify: {
                    readonly type: "hmac_sha256";
                    readonly credential: "webhook_key";
                    readonly encoding: "base64";
                    readonly header: "x-acuity-signature";
                    readonly header_format: "{signature}";
                    readonly signed_content: "{body}";
                };
                readonly event_type: "{body.action}";
                readonly types: readonly [{
                    readonly type: "scheduled";
                    readonly subscribe_as: "appointment.scheduled";
                    readonly summary: "An appointment is booked.";
                }, {
                    readonly type: "rescheduled";
                    readonly subscribe_as: "appointment.rescheduled";
                    readonly summary: "An appointment is moved to a new time.";
                }, {
                    readonly type: "canceled";
                    readonly subscribe_as: "appointment.canceled";
                    readonly summary: "An appointment is canceled.";
                }, {
                    readonly type: "changed";
                    readonly subscribe_as: "appointment.changed";
                    readonly summary: "An appointment changes. This overlaps with the scheduled, rescheduled, and canceled events.";
                }, {
                    readonly type: "order.completed";
                    readonly summary: "A package, gift certificate, or subscription order completes.";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.acuityscheduling.com/reference/quick-start.md", "https://help.acuityscheduling.com/hc/en-us/articles/16676949253389-Using-custom-CSS-webhooks-and-APIs"];
                readonly quote: "using your numeric User ID for the username and your API Key for the password.";
            };
            readonly oauth: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.acuityscheduling.com/docs/oauth2.md"];
                readonly quote: "Before exchanging the code for a token, confirm that state matches the value you generated when starting the authorize request.";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.acuityscheduling.com/reference/get-me.md", "https://developers.acuityscheduling.com/reference/get-availability-dates.md", "https://developers.acuityscheduling.com/reference/post-appointments.md"];
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.acuityscheduling.com/docs/webhooks.md", "https://developers.acuityscheduling.com/page/webhooks-webhooks-webhooks.md"];
                readonly quote: "using the request's body as the message and your API key as the shared secret.";
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.acuityscheduling.com/llms.txt", "https://www.acuityscheduling.com/integrations"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "sign-in";
            readonly needs: "oauth.registered_client_round_trip";
            readonly detail: "A registered Acuity client and consenting account are needed to verify the callback and code exchange. The guide does not supply PKCE or refresh behavior.";
        }, {
            readonly surface: "api";
            readonly needs: "api.scoped_openapi_import";
            readonly detail: "Acuity publishes OpenAPI snippets in its route reference. Those include write operations such as creating appointments. This entry selects a bounded availability read while a standalone scoped import remains unverified.";
        }, {
            readonly surface: "api";
            readonly needs: "api.guided_basic_setup";
            readonly detail: "Guided API credential setup supports a single value. Acuity Basic authentication uses both the user ID and the API key.";
        }, {
            readonly surface: "events";
            readonly needs: "events.signed_fixture";
            readonly detail: "The vendor publishes a form body and validation code. A matching signing key and signature are still needed for a native trigger. The form id identifies the appointment or order.";
        }, {
            readonly surface: "events";
            readonly needs: "events.single_subscription_event";
            readonly detail: "The registration endpoint requires one scalar event per subscription. The catalog registration builder has no single-event requirement for selection.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.vendor_endpoint";
            readonly detail: "A first-party Acuity-hosted MCP endpoint remains unverified in the developer and integration references.";
        }];
    };
};
export default _default;
