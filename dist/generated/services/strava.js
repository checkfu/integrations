export default {
    "format": 1,
    "id": "strava",
    "name": "Strava",
    "reference": {
        "domain": "strava.com",
        "categories": [
            "analytics"
        ],
        "credentials": {
            "athlete_token": {
                "type": "secret",
                "label": "Strava athlete OAuth access token",
                "permissions": "Acts on behalf of one athlete. Use a token with read permission for the athlete profile check.",
                "fields": [
                    {
                        "id": "token",
                        "label": "OAuth access token",
                        "secret": true,
                        "help": "Obtain a current access token from the athlete's authorization for your registered app."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://developers.strava.com/docs/reference/#api-Athletes-getLoggedInAthlete",
                "base_url": "https://www.strava.com/api/v3",
                "headers": {
                    "Accept": "application/json"
                },
                "accepts": [
                    {
                        "credential": "athlete_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "examples": [
                        {
                            "credential": "athlete_token",
                            "credential_values": {
                                "token": "fixture"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://www.strava.com/api/v3/athlete"
                            },
                            "auth_headers": {
                                "Authorization": "Bearer fixture"
                            },
                            "response": {
                                "body": {
                                    "id": 1234,
                                    "resource_state": 2
                                },
                                "account": "1234"
                            },
                            "action": "get_authenticated_athlete"
                        }
                    ],
                    "request": "GET /athlete",
                    "account": "{id}"
                },
                "actions": [
                    {
                        "name": "get_authenticated_athlete",
                        "request": "GET /athlete",
                        "summary": "Read the authenticated athlete profile within the granted scopes.",
                        "response_media_type": "application/json"
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://developers.strava.com/docs/authentication/",
                    "https://developers.strava.com/docs/reference/#api-Athletes-getLoggedInAthlete",
                    "https://developers.strava.com/swagger/swagger.json"
                ]
            },
            "events": {
                "read": "2026-12-08",
                "from": [
                    "https://developers.strava.com/docs/webhooks/"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.strava_athlete_authorization",
                "detail": "Confirm the scoped profile read, token refresh and revocation with an owner-approved Strava application and test athlete."
            },
            {
                "surface": "events",
                "needs": "events.strava_authenticated_event_resolution",
                "detail": "The verification token is documented for callback setup. Establish authenticated event resolution and replay behavior before routing ordinary notification POSTs."
            }
        ]
    }
};
