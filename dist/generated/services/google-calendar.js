export default {
    "format": 1,
    "id": "google-calendar",
    "name": "Google Calendar",
    "reference": {
        "domain": "google.com",
        "categories": [
            "calendar"
        ],
        "surfaces": {
            "mcp": {
                "url": "https://calendarmcp.googleapis.com/mcp/v1",
                "registration": "preregistered",
                "accepts": [
                    {
                        "credential": "sign_in"
                    }
                ]
            },
            "api": {
                "type": "discovery",
                "description": "https://calendar-json.googleapis.com/$discovery/rest?version=v3",
                "base_url": "https://www.googleapis.com",
                "accepts": [
                    {
                        "credential": "api_sign_in"
                    }
                ],
                "check": {
                    "request": "GET /calendar/v3/calendars/primary",
                    "account": "{id}"
                }
            },
            "events": {
                "accepts": [
                    {
                        "credential": "channel_token"
                    }
                ],
                "requires": "A Google account that can read the calendar, and an OAuth access token allowed to call the Calendar API's watch method.",
                "setup": [
                    "Pick a channel token: any text up to 256 characters, and enter it in the box below.",
                    "Send POST https://www.googleapis.com/calendar/v3/calendars/CALENDAR_ID/events/watch with an OAuth bearer token and a JSON body holding a unique id (up to 64 characters), type set to web_hook, address set to {events_url}, and token set to the channel token.",
                    "Google sends a sync message first, then a notification each time the watched events change. A notification has no body: call the Calendar API to read what changed.",
                    "Google does not renew a channel. Before it expires, call watch again with a new unique id."
                ],
                "verify": {
                    "type": "token",
                    "header": "X-Goog-Channel-Token"
                },
                "event_type": "{header.X-Goog-Resource-State}",
                "event_id": "{header.X-Goog-Channel-ID}:{header.X-Goog-Message-Number}",
                "ignore_types": [
                    "sync"
                ],
                "types": [
                    {
                        "type": "exists",
                        "summary": "A notification that the watched resource changed; Google's page lists exists among the resource states it sends."
                    },
                    {
                        "type": "not_exists",
                        "summary": "A notification in the resource state not_exists, which Google's page names among the possible values of X-Goog-Resource-State without describing when it is sent."
                    }
                ]
            }
        },
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with Google, using your own OAuth client",
                "permissions": "Through the Calendar MCP server, as the person who signs in: list their calendars, read their events and availability, and create, change, answer and (on the main endpoint) delete events. Google's configuration page asks for four scopes: calendar.calendarlist.readonly, calendar.events.freebusy, calendar.events.readonly and calendar.events. This sign-in works on the MCP server only.",
                "discover": "https://calendarmcp.googleapis.com/mcp/v1",
                "registration": "pre_registered",
                "client": {
                    "setup": [
                        "In Google Cloud, create or choose a project, and enable the Google Calendar API and the Calendar MCP API.",
                        "In Google Auth Platform, configure the OAuth consent screen, set the audience to Internal, or to External with test users added, and under Data Access add the scopes calendar.calendarlist.readonly, calendar.events.freebusy, calendar.events.readonly and calendar.events (each under https://www.googleapis.com/auth/).",
                        "In Google Auth Platform, Clients, choose Create client, set the application type to Web application, and add this redirect URI: {redirect_url}",
                        "Select \"Use this client for an AI-powered agent\", create the client, then copy its client ID and client secret into the boxes below."
                    ]
                }
            },
            "api_sign_in": {
                "type": "oauth",
                "label": "Sign in with your Google Cloud OAuth app",
                "permissions": "Acts as the Google account that signs in: list its calendars (calendar.calendarlist.readonly), read free/busy (calendar.events.freebusy), read events (calendar.events.readonly) and create and change events (calendar.events).",
                "authorization_url": "https://accounts.google.com/o/oauth2/v2/auth",
                "token_url": "https://oauth2.googleapis.com/token",
                "authorization_params": {
                    "access_type": "offline"
                },
                "scopes": [
                    "https://www.googleapis.com/auth/calendar.calendarlist.readonly",
                    "https://www.googleapis.com/auth/calendar.events.freebusy",
                    "https://www.googleapis.com/auth/calendar.events.readonly",
                    "https://www.googleapis.com/auth/calendar.events"
                ],
                "client": {
                    "setup": [
                        "Open the Google Auth Platform Clients page (https://console.developers.google.com/auth/clients) and choose Create Client.",
                        "Select the Web application application type.",
                        "Fill in the form, add this authorized redirect URI: {redirect_url}, and choose Create.",
                        "Copy the client ID and client secret into the boxes below."
                    ]
                }
            },
            "channel_token": {
                "type": "secret",
                "label": "Notification channel token",
                "permissions": "Proves a notification came from a channel you created. Grants no access to Google Calendar.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Channel token",
                        "secret": true,
                        "help": "Any text up to 256 characters that you choose. Send the same text as the token field when you create the watch channel. Google says not to put sensitive data in it."
                    }
                ]
            }
        },
        "sources": {
            "brand": {
                "read": "2026-11-29",
                "from": [
                    "https://workspace.google.com/intl/en/products/calendar/",
                    "https://developers.google.com/workspace/calendar/api/guides/overview",
                    "https://developers.google.com/workspace/calendar/api/v3/reference",
                    "https://partnermarketinghub.withgoogle.com/brands/google/branding-guidelines/how-to-show-googles-brand/"
                ]
            },
            "mcp": {
                "read": "2026-11-29",
                "from": [
                    "https://developers.google.com/workspace/calendar/api/guides/configure-mcp-server",
                    "https://developers.google.com/workspace/calendar/api/v3/reference/mcp",
                    "https://calendarmcp.googleapis.com/.well-known/oauth-protected-resource/mcp/v1"
                ]
            },
            "api": {
                "read": "2026-11-29",
                "from": [
                    "https://calendar-json.googleapis.com/$discovery/rest?version=v3",
                    "https://www.googleapis.com/discovery/v1/apis?preferred=true"
                ]
            },
            "credentials": {
                "read": "2026-11-29",
                "from": [
                    "https://developers.google.com/identity/protocols/oauth2/web-server",
                    "https://developers.google.com/workspace/calendar/api/guides/configure-mcp-server",
                    "https://developers.google.com/workspace/calendar/api/guides/push"
                ]
            },
            "events": {
                "read": "2026-11-29",
                "from": [
                    "https://developers.google.com/workspace/calendar/api/guides/push"
                ]
            }
        }
    }
};
