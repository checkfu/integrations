export default {
    "format": 1,
    "id": "acuity-scheduling",
    "name": "Acuity Scheduling",
    "reference": {
        "domain": "acuityscheduling.com",
        "categories": [
            "scheduling"
        ],
        "credentials": {
            "basic": {
                "type": "secret",
                "label": "Acuity user ID and API key",
                "permissions": "Uses the Acuity account associated with the numeric user ID. Acuity documents this credential for API access on Premium or Powerhouse plans.",
                "fields": [
                    {
                        "id": "user_id",
                        "label": "Acuity user ID",
                        "secret": false,
                        "pattern": "^[0-9]+$",
                        "help": "In Acuity, open Integrations and select View Credentials under API."
                    },
                    {
                        "id": "api_key",
                        "label": "Acuity API key",
                        "secret": true,
                        "help": "Copy the API key from the same Acuity API credentials screen as the user ID."
                    }
                ]
            },
            "oauth_app": {
                "type": "oauth",
                "label": "Sign in with your Acuity OAuth app",
                "permissions": "The api-v1 scope allows API access as the Acuity user who grants the application access. The guide documents one API scope.",
                "authorization_url": "https://acuityscheduling.com/oauth2/authorize",
                "token_url": "https://acuityscheduling.com/oauth2/token",
                "client_auth": "client_secret_post",
                "scopes": [
                    "api-v1"
                ],
                "client": {
                    "setup": [
                        "Register your application through the Acuity OAuth2 client registration form at https://acuityscheduling.com/oauth2/register.",
                        "Use this exact redirect URI for the registered client: {redirect_url}",
                        "Enter the assigned client ID and client secret for the registered application."
                    ]
                }
            },
            "webhook_key": {
                "type": "secret",
                "label": "Acuity API key for webhook verification",
                "permissions": "This is an Acuity API credential that can authenticate API requests when paired with its user ID. Acuity signs static webhooks with the main admin's API key and dynamic webhooks with the user account's API key.",
                "fields": [
                    {
                        "id": "secret",
                        "label": "Acuity API key",
                        "secret": true,
                        "help": "Use the main admin's API key for static webhooks or the subscribing account's API key for dynamic webhooks."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://acuityscheduling.com/api/v1",
                "accepts": [
                    {
                        "credential": "basic",
                        "send": {
                            "basic": {
                                "username": "{user_id}",
                                "password": "{api_key}"
                            }
                        }
                    },
                    {
                        "credential": "oauth_app",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /me",
                    "account": "{id}"
                },
                "actions": [
                    {
                        "name": "list_available_dates",
                        "request": "GET /availability/dates",
                        "summary": "List the dates with availability in one month for one appointment type and one calendar.",
                        "input": {
                            "month": {
                                "type": "string",
                                "in": "query",
                                "required": true,
                                "description": "Month to check in YYYY-MM format."
                            },
                            "appointmentTypeID": {
                                "type": "integer",
                                "in": "query",
                                "required": true,
                                "description": "Numeric ID of the Acuity appointment type."
                            },
                            "calendarID": {
                                "type": "integer",
                                "in": "query",
                                "required": true,
                                "description": "Numeric ID of the Acuity calendar to check."
                            }
                        }
                    }
                ]
            },
            "events": {
                "accepts": [
                    {
                        "credential": "webhook_key"
                    }
                ],
                "requires": "An Acuity owner or admin contributor and the API key Acuity uses for the selected webhook setup. Dynamic registration also requires API access.",
                "setup": [
                    "For a static webhook, set the callback URL in the Acuity Integrations Webhook section. Use HTTPS on port 443 and keep the URL at or below 256 characters.",
                    "For a dynamic webhook, send one event identifier and the callback URL as event and target in a JSON POST to /api/v1/webhooks. The API returns the subscription ID and status.",
                    "List dynamic subscriptions with GET /api/v1/webhooks and end a dynamic subscription with DELETE /api/v1/webhooks/{id}."
                ],
                "by_hand": true,
                "body_formats": [
                    "form"
                ],
                "deliveries_repeat": true,
                "verify": {
                    "type": "hmac_sha256",
                    "credential": "webhook_key",
                    "encoding": "base64",
                    "header": "x-acuity-signature",
                    "header_format": "{signature}",
                    "signed_content": "{body}"
                },
                "event_type": "{body.action}",
                "types": [
                    {
                        "type": "scheduled",
                        "subscribe_as": "appointment.scheduled",
                        "summary": "An appointment is booked."
                    },
                    {
                        "type": "rescheduled",
                        "subscribe_as": "appointment.rescheduled",
                        "summary": "An appointment is moved to a new time."
                    },
                    {
                        "type": "canceled",
                        "subscribe_as": "appointment.canceled",
                        "summary": "An appointment is canceled."
                    },
                    {
                        "type": "changed",
                        "subscribe_as": "appointment.changed",
                        "summary": "An appointment changes. This overlaps with the scheduled, rescheduled, and canceled events."
                    },
                    {
                        "type": "order.completed",
                        "summary": "A package, gift certificate, or subscription order completes."
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.acuityscheduling.com/reference/quick-start.md",
                    "https://help.acuityscheduling.com/hc/en-us/articles/16676949253389-Using-custom-CSS-webhooks-and-APIs"
                ],
                "quote": "using your numeric User ID for the username and your API Key for the password."
            },
            "oauth": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.acuityscheduling.com/docs/oauth2.md"
                ],
                "quote": "Before exchanging the code for a token, confirm that state matches the value you generated when starting the authorize request."
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.acuityscheduling.com/reference/get-me.md",
                    "https://developers.acuityscheduling.com/reference/get-availability-dates.md",
                    "https://developers.acuityscheduling.com/reference/post-appointments.md"
                ]
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.acuityscheduling.com/docs/webhooks.md",
                    "https://developers.acuityscheduling.com/page/webhooks-webhooks-webhooks.md"
                ],
                "quote": "using the request's body as the message and your API key as the shared secret."
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.acuityscheduling.com/llms.txt",
                    "https://www.acuityscheduling.com/integrations"
                ]
            }
        },
        "gaps": [
            {
                "surface": "sign-in",
                "needs": "oauth.registered_client_round_trip",
                "detail": "A registered Acuity client and consenting account are needed to verify the callback and code exchange. The guide does not supply PKCE or refresh behavior."
            },
            {
                "surface": "api",
                "needs": "api.scoped_openapi_import",
                "detail": "Acuity publishes OpenAPI snippets in its route reference. Those include write operations such as creating appointments. This entry selects a bounded availability read while a standalone scoped import remains unverified."
            },
            {
                "surface": "api",
                "needs": "api.guided_basic_setup",
                "detail": "Guided API credential setup supports a single value. Acuity Basic authentication uses both the user ID and the API key."
            },
            {
                "surface": "events",
                "needs": "events.signed_fixture",
                "detail": "The vendor publishes a form body and validation code. A matching signing key and signature are still needed for a native trigger. The form id identifies the appointment or order."
            },
            {
                "surface": "events",
                "needs": "events.single_subscription_event",
                "detail": "The registration endpoint requires one scalar event per subscription. The catalog registration builder has no single-event requirement for selection."
            },
            {
                "surface": "mcp",
                "needs": "mcp.vendor_endpoint",
                "detail": "A first-party Acuity-hosted MCP endpoint remains unverified in the developer and integration references."
            }
        ]
    }
};
