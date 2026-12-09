export default {
    "format": 1,
    "id": "wix",
    "name": "Wix",
    "reference": {
        "domain": "wix.com",
        "categories": [
            "website-builder"
        ],
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://www.wixapis.com",
                "accepts": [
                    {
                        "credential": "access_token",
                        "send": {
                            "header": "Authorization",
                            "value": "{token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /site-properties/v4/properties?fields.paths=locale",
                    "response_fields": [
                        "version",
                        "properties.locale.languageCode"
                    ],
                    "examples": [
                        {
                            "credential": "access_token",
                            "credential_values": {
                                "token": "fixture-token"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://www.wixapis.com/site-properties/v4/properties?fields.paths=locale"
                            },
                            "auth_headers": {
                                "Authorization": "fixture-token"
                            },
                            "response": {
                                "body": {
                                    "version": "207",
                                    "properties": {
                                        "locale": {
                                            "languageCode": "en",
                                            "country": "US"
                                        }
                                    }
                                },
                                "account": null
                            },
                            "action": "get_site_locale"
                        }
                    ]
                },
                "actions": [
                    {
                        "name": "get_site_locale",
                        "request": "GET /site-properties/v4/properties?fields.paths=locale",
                        "summary": "Read the Wix site's language and country settings."
                    }
                ]
            }
        },
        "credentials": {
            "access_token": {
                "type": "secret",
                "label": "Access token",
                "permissions": "Use an OAuth access token for the site-specific Wix app installation with the Manage Your App scope.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Access token",
                        "secret": true
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://dev.wix.com/docs/api-reference/business-management/site-properties/properties/get-site-properties",
                    "https://dev.wix.com/docs/api-reference/business-management/site-properties/properties/introduction",
                    "https://dev.wix.com/docs/build-apps/develop-your-app/auth/authenticate-using-oauth"
                ],
                "quote": "Retrieves a current snapshot of a site's properties."
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.owner_read_receipt",
                "detail": "The documented request and response pass shared conformance. A live receipt requires an owner-issued credential."
            }
        ]
    }
};
