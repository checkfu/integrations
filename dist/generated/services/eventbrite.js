export default {
    "format": 1,
    "id": "eventbrite",
    "name": "Eventbrite",
    "reference": {
        "domain": "eventbrite.com",
        "categories": [
            "commerce",
            "scheduling"
        ],
        "credentials": {
            "private_token": {
                "type": "secret",
                "label": "Eventbrite private token",
                "permissions": "Access to Eventbrite resources available to the account that authorized the token.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Private token",
                        "secret": true,
                        "help": "Copy the private token from the Eventbrite API Keys page."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://www.eventbriteapi.com/v3",
                "accepts": [
                    {
                        "credential": "private_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /users/me/",
                    "account": "{id}"
                },
                "actions": [
                    {
                        "name": "get_event",
                        "request": "GET /events/{event_id}/",
                        "summary": "Retrieve a single Eventbrite event by ID.",
                        "input": {
                            "event_id": {
                                "type": "string",
                                "required": true,
                                "description": "The Eventbrite event ID."
                            }
                        }
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://www.eventbrite.com/platform/new/api#section-authentication",
                    "https://www.eventbrite.com/platform/new/docs/eventbrite-api-v3-public.apib"
                ],
                "quote": "Authorization: Bearer PERSONAL_OAUTH_TOKEN"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://www.eventbrite.com/platform/new/api#ref-op-getUsersMe",
                    "https://www.eventbrite.com/platform/new/api#ref-op-getEventsEvent_id",
                    "https://github.com/eventbrite/eventbrite-sdk-python#usage"
                ]
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://www.eventbrite.co.uk/platform/docs/webhooks",
                    "https://cdn.evbstatic.com/s3-build/fe/build/platform.15d43ec6ed7770237e27.web.js",
                    "https://www.eventbrite.com/platform/new/docs/eventbrite-api-v3-public.apib"
                ],
                "quote": "a ‘private, unpublished’ URL"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.vendor_openapi",
                "detail": "Eventbrite publishes its v3 reference as API Blueprint. A vendor OpenAPI artifact remains unverified."
            },
            {
                "surface": "mcp",
                "needs": "mcp.vendor_endpoint",
                "detail": "The developer reference supplies no Eventbrite-hosted MCP endpoint or authentication contract."
            },
            {
                "surface": "events",
                "needs": "events.delivery_authentication",
                "detail": "Register with POST /v3/organizations/{organization_id}/webhooks/. JSON callbacks contain a resource URL. The delivery guide recommends an unpublished endpoint and provides no signature or shared-token protocol."
            }
        ]
    }
};
