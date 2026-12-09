export default {
    "format": 1,
    "id": "calcom",
    "name": "Cal.com",
    "reference": {
        "domain": "cal.com",
        "categories": [
            "scheduling"
        ],
        "surfaces": {
            "mcp": {
                "url": "https://mcp.cal.com/mcp",
                "registration": "client_id_document",
                "accepts": [
                    {
                        "credential": "sign_in"
                    }
                ]
            },
            "api": {
                "type": "openapi",
                "description": "https://cal.com/docs/api-reference/v2/openapi.json",
                "document_operations": [
                    "MeController_getMe"
                ],
                "base_url": "https://api.cal.com",
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /v2/me",
                    "account": "{data.email}"
                }
            },
            "events": {
                "accepts": [
                    {
                        "credential": "webhook_secret"
                    }
                ],
                "setup": [
                    "In Cal.com, open Settings, Developer, Webhooks (the page settings/developer/webhooks).",
                    "Subscriber URL: {events_url}",
                    "Select the triggers to send.",
                    "Enter the signing secret and save. Cal.com says the secret is write-only, so keep a copy."
                ],
                "verify": {
                    "type": "hmac_sha256",
                    "encoding": "hex",
                    "header": "X-Cal-Signature-256",
                    "header_format": "{signature}",
                    "signed_content": "{body}"
                },
                "event_type": "{body.triggerEvent}",
                "subscribe": {
                    "credential": "api_key",
                    "request": "POST /v2/webhooks",
                    "body": {
                        "active": true,
                        "subscriberUrl": "{events_url}",
                        "triggers": "{types}",
                        "secret": "{secret}"
                    },
                    "secret": {
                        "generate": true
                    },
                    "id": "{data.id}",
                    "unsubscribe": "DELETE /v2/webhooks/{subscription_id}",
                    "response_callback_url": "data.subscriberUrl",
                    "response_events": "data.triggers",
                    "expect": {
                        "status": "success",
                        "data.active": true
                    },
                    "response_example": {
                        "source": "https://cal.com/docs/api-reference/v2/webhooks/create-a-webhook.md",
                        "request_url": "https://example.com/webhooks",
                        "request_events": [
                            "BOOKING_CREATED"
                        ],
                        "request": {
                            "method": "POST",
                            "url": "https://api.cal.com/v2/webhooks",
                            "secret": "fixture-signing-secret",
                            "body": {
                                "active": true,
                                "subscriberUrl": "https://example.com/webhooks",
                                "triggers": [
                                    "BOOKING_CREATED"
                                ],
                                "secret": "fixture-signing-secret"
                            }
                        },
                        "cleanup_request": {
                            "method": "DELETE",
                            "url": "https://api.cal.com/v2/webhooks/123"
                        },
                        "body": {
                            "status": "success",
                            "data": {
                                "id": 123,
                                "subscriberUrl": "https://example.com/webhooks",
                                "triggers": [
                                    "BOOKING_CREATED"
                                ],
                                "active": true
                            }
                        }
                    }
                },
                "types": [
                    {
                        "type": "BOOKING_CREATED",
                        "summary": "The Created trigger in Cal.com's Booking group."
                    },
                    {
                        "type": "BOOKING_PAYMENT_INITIATED",
                        "summary": "The Payment Initiated trigger in Cal.com's Booking group."
                    },
                    {
                        "type": "BOOKING_PAID",
                        "summary": "The Paid trigger in Cal.com's Booking group."
                    },
                    {
                        "type": "BOOKING_RESCHEDULED",
                        "summary": "The Rescheduled trigger in Cal.com's Booking group."
                    },
                    {
                        "type": "BOOKING_REQUESTED",
                        "summary": "The Requested trigger in Cal.com's Booking group."
                    },
                    {
                        "type": "BOOKING_CANCELLED",
                        "summary": "The Cancelled trigger in Cal.com's Booking group."
                    },
                    {
                        "type": "BOOKING_REJECTED",
                        "summary": "The Rejected trigger in Cal.com's Booking group."
                    },
                    {
                        "type": "BOOKING_SEAT_REJECTED",
                        "summary": "The Seat Rejected trigger in Cal.com's Booking group."
                    },
                    {
                        "type": "BOOKING_NO_SHOW_UPDATED",
                        "summary": "The No-Show Updated trigger in Cal.com's Booking group."
                    },
                    {
                        "type": "BOOKING_LOCATION_UPDATED",
                        "summary": "The Location Updated trigger in Cal.com's Booking group."
                    },
                    {
                        "type": "BOOKING_TITLE_UPDATED",
                        "summary": "The Title Updated trigger in Cal.com's Booking group."
                    },
                    {
                        "type": "BOOKING_REASSIGNED",
                        "summary": "The Reassigned trigger in Cal.com's Booking group."
                    },
                    {
                        "type": "BOOKING_SEAT_ACCEPTED",
                        "summary": "The Seat Accepted trigger in Cal.com's Booking group."
                    },
                    {
                        "type": "FORM_SUBMITTED",
                        "summary": "The Form Submitted trigger in Cal.com's Forms and routing group."
                    },
                    {
                        "type": "MEETING_ENDED",
                        "summary": "The Meeting Ended trigger in Cal.com's Meetings group."
                    },
                    {
                        "type": "MEETING_STARTED",
                        "summary": "The Meeting Started trigger in Cal.com's Meetings group."
                    },
                    {
                        "type": "RECORDING_READY",
                        "summary": "The Recording Ready trigger in Cal.com's Recordings group."
                    },
                    {
                        "type": "INSTANT_MEETING",
                        "summary": "The Instant Meeting Created trigger in Cal.com's Meetings group."
                    },
                    {
                        "type": "INSTANT_MEETING_ACCEPTED",
                        "summary": "The Instant Meeting Accepted trigger in Cal.com's Meetings group."
                    },
                    {
                        "type": "RECORDING_TRANSCRIPTION_GENERATED",
                        "summary": "The Recording Transcription Generated trigger in Cal.com's Recordings group."
                    },
                    {
                        "type": "OOO_CREATED",
                        "summary": "The Out of Office Created trigger in Cal.com's Other group."
                    },
                    {
                        "type": "AFTER_HOSTS_CAL_VIDEO_NO_SHOW",
                        "summary": "The After Hosts Didn't Join Cal Video trigger in Cal.com's Meetings group."
                    },
                    {
                        "type": "AFTER_GUESTS_CAL_VIDEO_NO_SHOW",
                        "summary": "The After Guests Didn't Join Cal Video trigger in Cal.com's Meetings group."
                    },
                    {
                        "type": "FORM_SUBMITTED_NO_EVENT",
                        "summary": "The Form Submitted No Event trigger in Cal.com's Forms and routing group."
                    },
                    {
                        "type": "ROUTING_FORM_FALLBACK_HIT",
                        "summary": "The Routing Form Fallback Hit trigger in Cal.com's Forms and routing group."
                    },
                    {
                        "type": "DELEGATION_CREDENTIAL_ERROR",
                        "summary": "The Error trigger in Cal.com's Delegation credentials group."
                    },
                    {
                        "type": "WRONG_ASSIGNMENT_REPORT",
                        "summary": "The Wrong Assignment Report trigger in Cal.com's Other group."
                    },
                    {
                        "type": "DELEGATION_CREDENTIAL_SECRET_ROTATION_FAILED",
                        "summary": "The Secret Rotation Failed trigger in Cal.com's Delegation credentials group."
                    },
                    {
                        "type": "DELEGATION_CREDENTIAL_ROTATION_REQUIRED",
                        "summary": "The Rotation Required trigger in Cal.com's Delegation credentials group."
                    },
                    {
                        "type": "DELEGATION_CREDENTIAL_SECRET_ROTATED",
                        "summary": "The Secret Rotated trigger in Cal.com's Delegation credentials group."
                    },
                    {
                        "type": "CALENDAR_ENTRY_REJECTED",
                        "summary": "The Calendar Entry Rejected trigger in Cal.com's Other group."
                    },
                    {
                        "type": "CAL_EVENT_REGISTRATION_REQUESTED",
                        "summary": "The Requested trigger in Cal.com's Cal Event registrations group."
                    },
                    {
                        "type": "CAL_EVENT_REGISTRATION_CONFIRMED",
                        "summary": "The Confirmed trigger in Cal.com's Cal Event registrations group."
                    },
                    {
                        "type": "CAL_EVENT_REGISTRATION_WAITLISTED",
                        "summary": "The Waitlisted trigger in Cal.com's Cal Event registrations group."
                    },
                    {
                        "type": "CAL_EVENT_REGISTRATION_DECLINED",
                        "summary": "The Declined trigger in Cal.com's Cal Event registrations group."
                    },
                    {
                        "type": "CAL_EVENT_REGISTRATION_CANCELLED",
                        "summary": "The Cancelled trigger in Cal.com's Cal Event registrations group."
                    },
                    {
                        "type": "SEQUENCE_BOOKING_CREATED",
                        "summary": "Sequence Booking Created trigger; the page says it is available only for team, organization and platform OAuth client webhooks."
                    }
                ]
            }
        },
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with Cal.com",
                "permissions": "What the signed-in person grants on Cal.com's consent screen, which the MCP page says also asks for team, organization and contact scopes. This sign-in works on the MCP server only.",
                "discover": "https://mcp.cal.com/mcp",
                "registration": "dynamic"
            },
            "api_key": {
                "type": "secret",
                "label": "API key",
                "permissions": "Everything the key's owner can do through the Cal.com API.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API key",
                        "secret": true,
                        "placeholder": "cal_...",
                        "help": "Create one in Cal.com under Settings, Security, API Keys."
                    }
                ]
            },
            "webhook_secret": {
                "type": "secret",
                "label": "Webhook secret",
                "permissions": "Proves an event came from Cal.com. Grants no access to Cal.com.",
                "fields": [
                    {
                        "id": "secret",
                        "label": "Signing secret",
                        "secret": true,
                        "help": "Any text you choose. Enter the same value in the webhook's secret field in Cal.com."
                    }
                ]
            }
        },
        "sources": {
            "brand": {
                "read": "2026-11-29",
                "from": [
                    "https://cal.com",
                    "https://cal.com/brand",
                    "https://cal.com/docs/api-reference/v2/introduction.md",
                    "https://cal.com/docs/api-reference/v2/introduction.md",
                    "https://cal.com/pricing"
                ]
            },
            "credentials": {
                "read": "2026-11-29",
                "from": [
                    "https://cal.com/docs/mcp-server",
                    "https://cal.com/docs/api-reference/v2/introduction.md"
                ]
            },
            "mcp": {
                "read": "2026-11-29",
                "from": [
                    "https://cal.com/docs/mcp-server"
                ]
            },
            "api": {
                "read": "2026-11-29",
                "from": [
                    "https://cal.com/docs/api-reference/v2/openapi.json",
                    "https://cal.com/docs/api-reference/v2/v1-v2-differences",
                    "https://cal.com/docs/api-reference/v2/me/get-my-profile.md"
                ]
            },
            "events": {
                "read": "2026-11-29",
                "from": [
                    "https://cal.com/help/webhooks",
                    "https://cal.com/docs/features/workflow-webhooks.md",
                    "https://cal.com/docs/api-reference/v2/webhooks/create-a-webhook.md",
                    "https://cal.com/docs/api-reference/v2/webhooks/delete-a-webhook.md"
                ]
            }
        }
    }
};
