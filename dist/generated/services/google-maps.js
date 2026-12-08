export default {
    "format": 1,
    "id": "google-maps",
    "name": "Google Maps",
    "reference": {
        "domain": "google.com",
        "categories": [
            "infrastructure"
        ],
        "settings": [
            {
                "id": "place_id",
                "label": "Place ID",
                "pattern": "^[A-Za-z0-9_-]{1,256}$",
                "placeholder": "ChIJj61dQgK6j4AR4GeTYWZsKWw",
                "help": "Enter one place ID of up to 256 characters for this setup."
            }
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Google Maps Platform API key",
                "permissions": "Enable Places API (New) on a billing-enabled project and restrict the server key to that API. Place Details uses the IDs Only field mask.",
                "fields": [
                    {
                        "id": "key",
                        "label": "API key",
                        "secret": true
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://places.googleapis.com",
                "headers": {
                    "X-Goog-FieldMask": "id"
                },
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "X-Goog-Api-Key",
                            "value": "{key}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /v1/places/{place_id}",
                    "response_fields": [
                        "id"
                    ]
                },
                "actions": [
                    {
                        "name": "get_place_id",
                        "request": "GET /v1/places/{place_id}",
                        "summary": "Read only the ID of the configured place from Places API (New)."
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.google.com/maps/documentation/places/web-service/place-details",
                    "https://developers.google.com/maps/documentation/places/web-service/reference/rest/v1/places/get",
                    "https://developers.google.com/maps/documentation/places/web-service/place-id"
                ],
                "quote": "X-Goog-FieldMask"
            },
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.google.com/maps/documentation/places/web-service/place-details",
                    "https://developers.google.com/maps/api-security-best-practices"
                ],
                "quote": "X-Goog-Api-Key"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.google_maps_owner_request",
                "detail": "Verify the fixed field mask with a restricted Places API (New) project key."
            }
        ]
    }
};
