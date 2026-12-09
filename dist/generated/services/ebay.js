export default {
    "format": 1,
    "id": "ebay",
    "name": "eBay",
    "reference": {
        "domain": "ebay.com",
        "categories": [
            "commerce"
        ],
        "credentials": {
            "user_token": {
                "type": "secret",
                "label": "eBay Identity API user access token",
                "permissions": "Use a production user access token with https://api.ebay.com/oauth/api_scope/commerce.identity.readonly. The check needs no name, address, email, or phone scopes.",
                "fields": [
                    {
                        "id": "token",
                        "label": "User access token",
                        "secret": true,
                        "help": "Authorize an eBay application for the member using the OAuth authorization code grant."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://www.developer.ebay.com/develop/api/buy/identity_api",
                "base_url": "https://apiz.ebay.com/commerce/identity/v1",
                "accepts": [
                    {
                        "credential": "user_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "examples": [
                        {
                            "credential": "user_token",
                            "credential_values": {
                                "token": "fixture"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://apiz.ebay.com/commerce/identity/v1/user/"
                            },
                            "auth_headers": {
                                "Authorization": "Bearer fixture"
                            },
                            "response": {
                                "body": {
                                    "userId": "fixture-user",
                                    "accountType": "INDIVIDUAL",
                                    "username": null
                                },
                                "account": "fixture-user"
                            },
                            "denied_status": 400
                        }
                    ],
                    "request": "GET /user/",
                    "response_fields": [
                        "userId"
                    ],
                    "account": "{userId}"
                }
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://www.developer.ebay.com/develop/api/buy/identity_api",
                    "https://developer.ebay.com/api-docs/master/commerce/identity/openapi/3/commerce_identity_v1_oas3.json"
                ],
                "quote": "The eBay immutable user ID of the user's account and can always be used to identify the user."
            },
            "credentials": {
                "read": "2026-12-08",
                "from": [
                    "https://developer.ebay.com/develop/guides/buy/buy-account-management-guide",
                    "https://www.developer.ebay.com/api-docs/handling-error-messages.html"
                ],
                "quote": "Access token is missing in the Authorization HTTP request header."
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.ebay_identity_owner_token",
                "detail": "Verify the getUser receipt with an owner-authorized production token. The anonymous endpoint returns OAuth error 1002 with HTTP 400. The receipt uses userId because username can be null."
            }
        ]
    }
};
