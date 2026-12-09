export default {
    "format": 1,
    "id": "zoom",
    "name": "Zoom",
    "reference": {
        "domain": "zoom.us",
        "categories": [
            "video-conferencing"
        ],
        "surfaces": {
            "mcp": {
                "url": "https://{region.mcp}/mcp/zoom/streamable",
                "accepts": [
                    {
                        "credential": "oauth_app"
                    }
                ]
            },
            "api": {
                "type": "openapi",
                "description": "https://developers.zoom.us/api/zoap/meetings/methods/",
                "document_base_url": "https://{region.api}/v2",
                "document_operations": [
                    "meetings"
                ],
                "more_descriptions": [
                    "https://developers.zoom.us/api/zoap/users/methods/",
                    "https://developers.zoom.us/api/zoap/accounts/methods/",
                    "https://developers.zoom.us/api/zoap/chat/methods/",
                    "https://developers.zoom.us/api/zoap/phone/methods/",
                    "https://developers.zoom.us/api/zoap/calendar/methods/",
                    "https://developers.zoom.us/api/zoap/mail/methods/",
                    "https://developers.zoom.us/api/zoap/scheduler/methods/",
                    "https://developers.zoom.us/api/zoap/whiteboard/methods/",
                    "https://developers.zoom.us/api/zoap/tasks/methods/"
                ],
                "base_url": "https://{region.api}",
                "accepts": [
                    {
                        "credential": "oauth_app"
                    }
                ],
                "check": {
                    "request": "GET /v2/users/me"
                }
            },
            "events": {
                "accepts": [
                    {
                        "credential": "webhook_secret"
                    }
                ],
                "requires": "A Zoom app with Event Subscriptions enabled.",
                "setup": [
                    "In the Zoom App Marketplace, open your app and choose Features, then Access.",
                    "Under General Features, turn on Event Subscriptions and add a new subscription.",
                    "Choose the events to send.",
                    "Event notification endpoint URL: {events_url}",
                    "Copy the secret token shown on the Features page into the box below.",
                    "Zoom sends an endpoint.url_validation request that must be answered before it validates the address. This catalog cannot answer it yet, so see the gap on events."
                ],
                "verify": {
                    "type": "hmac_sha256",
                    "encoding": "hex",
                    "header": "x-zm-signature",
                    "header_format": "v0={signature}",
                    "signed_content": "v0:{header.x-zm-request-timestamp}:{body}"
                },
                "event_type": "{body.event}"
            }
        },
        "settings": [
            {
                "id": "region",
                "label": "Region",
                "choices": [
                    {
                        "value": "global",
                        "label": "Global",
                        "hosts": {
                            "mcp": "mcp.zoom.us",
                            "api": "api.zoom.us"
                        }
                    },
                    {
                        "value": "au",
                        "label": "Australia",
                        "hosts": {
                            "mcp": "mcp-au.zoom.us",
                            "api": "api-au.zoom.us"
                        }
                    },
                    {
                        "value": "ca",
                        "label": "Canada",
                        "hosts": {
                            "mcp": "mcp-ca.zoom.us",
                            "api": "api-ca.zoom.us"
                        }
                    },
                    {
                        "value": "eu",
                        "label": "European Union",
                        "hosts": {
                            "mcp": "mcp-eu.zoom.us",
                            "api": "api-eu.zoom.us"
                        }
                    },
                    {
                        "value": "in",
                        "label": "India",
                        "hosts": {
                            "mcp": "mcp-in.zoom.us",
                            "api": "api-in.zoom.us"
                        }
                    },
                    {
                        "value": "sa",
                        "label": "Saudi Arabia",
                        "hosts": {
                            "mcp": "mcp-sa.zoom.us",
                            "api": "api-sa.zoom.us"
                        }
                    },
                    {
                        "value": "sg",
                        "label": "Singapore",
                        "hosts": {
                            "mcp": "mcp-sg.zoom.us",
                            "api": "api-sg.zoom.us"
                        }
                    },
                    {
                        "value": "us",
                        "label": "United States",
                        "hosts": {
                            "mcp": "mcp-us.zoom.us",
                            "api": "api-us.zoom.us"
                        }
                    },
                    {
                        "value": "uk",
                        "label": "UK",
                        "hosts": {
                            "api": "api-uk.zoom.us"
                        },
                        "surfaces": [
                            "api",
                            "events"
                        ]
                    }
                ]
            }
        ],
        "gaps": [
            {
                "surface": "events",
                "needs": "events.handshake_computed_response",
                "detail": "Zoom asks for endpoint.url_validation, answered with the plainToken and an encryptedToken that is its HMAC-SHA-256 under the secret token. A handshake can echo a value but not compute one, so the address cannot be validated by Zoom's own check."
            },
            {
                "surface": "events",
                "needs": "events.subscribe_secret_from_credential",
                "detail": "Zoom's POST /v2/marketplace/app/event_subscription returns only event_subscription_id; events are signed with the app's own secret token, which already exists, so the subscription cannot be written. It also needs an app token from the client_credentials grant (see the sign-in gap), so webhooks are still created by hand."
            }
        ],
        "credentials": {
            "oauth_app": {
                "type": "oauth",
                "label": "Sign in with your own Zoom app",
                "permissions": "Access to Zoom as the person who signs in, limited to the scopes added to the app in the Zoom App Marketplace. Zoom's authorization address carries no scope list, so what the app may do is what its Scopes page grants. This sign-in works on both the MCP server and the API.",
                "authorization_url": "https://zoom.us/oauth/authorize",
                "token_url": "https://zoom.us/oauth/token",
                "scopes": [],
                "client_auth": "client_secret_basic",
                "refresh": {
                    "rotates": true
                },
                "client": {
                    "setup": [
                        "In the Zoom App Marketplace, choose Develop, then Build app, choose General app and create it.",
                        "Under Basic Information, open OAuth Information and add {redirect_url} as the OAuth redirect URL.",
                        "Under Scopes, add the scopes for the Zoom tools and API operations the agent will use.",
                        "Copy the app's client ID and client secret into the boxes below."
                    ]
                }
            },
            "webhook_secret": {
                "type": "secret",
                "label": "Webhook secret token",
                "permissions": "Proves an event came from Zoom. Grants no access to Zoom.",
                "fields": [
                    {
                        "id": "secret",
                        "label": "Secret token",
                        "secret": true,
                        "help": "Shown on the Features page of your app in the Zoom App Marketplace, under Event Subscriptions. Zoom lets you regenerate it there."
                    }
                ]
            }
        },
        "sources": {
            "brand": {
                "read": "2026-11-29",
                "from": [
                    "https://www.zoom.com/en/about/media-kit/",
                    "https://www.zoom.com/",
                    "https://www.zoom.com/en/trust/terms/",
                    "https://developers.zoom.us/",
                    "https://developers.zoom.us/changelog/",
                    "https://www.zoomstatus.com/"
                ]
            },
            "credentials": {
                "read": "2026-11-29",
                "from": [
                    "https://developers.zoom.us/docs/integrations/oauth.md",
                    "https://developers.zoom.us/docs/api/webhooks/",
                    "https://developers.zoom.us/docs/mcp/servers/connect-to-zoom-mcp-servers.md"
                ]
            },
            "mcp": {
                "read": "2026-11-29",
                "from": [
                    "https://developers.zoom.us/docs/mcp.md",
                    "https://developers.zoom.us/docs/mcp/servers/connect-to-zoom-mcp-servers.md",
                    "https://developers.zoom.us/.well-known/mcp/server-card.json"
                ]
            },
            "api": {
                "read": "2026-12-09",
                "from": [
                    "https://developers.zoom.us/docs/api/meetings/",
                    "https://developers.zoom.us/.well-known/api-catalog.json",
                    "https://developers.zoom.us/api/zoap/meetings/methods/",
                    "https://developers.zoom.us/api/zoap/users/methods/",
                    "https://developers.zoom.us/api/zoap/accounts/methods/",
                    "https://developers.zoom.us/api/zoap/chat/methods/",
                    "https://developers.zoom.us/api/zoap/phone/methods/",
                    "https://developers.zoom.us/api/zoap/calendar/methods/",
                    "https://developers.zoom.us/api/zoap/mail/methods/",
                    "https://developers.zoom.us/api/zoap/scheduler/methods/",
                    "https://developers.zoom.us/api/zoap/whiteboard/methods/",
                    "https://developers.zoom.us/api/zoap/tasks/methods/",
                    "https://developers.zoom.us/docs/api/using-zoom-apis/",
                    "https://developers.zoom.us/docs/integrations/oauth.md"
                ]
            },
            "settings": {
                "read": "2026-11-30",
                "from": [
                    "https://developers.zoom.us/docs/mcp.md",
                    "https://developers.zoom.us/docs/api/using-zoom-apis/"
                ]
            },
            "events": {
                "read": "2026-11-29",
                "from": [
                    "https://developers.zoom.us/docs/api/webhooks/",
                    "https://developers.zoom.us/docs/api/marketplace/"
                ]
            }
        }
    }
};
