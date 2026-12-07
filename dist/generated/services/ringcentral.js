export default {
    "format": 1,
    "id": "ringcentral",
    "name": "RingCentral RingEX",
    "reference": {
        "domain": "ringcentral.com",
        "categories": [
            "communications"
        ],
        "credentials": {
            "ringex_oauth": {
                "type": "oauth",
                "label": "Sign in to RingEX with your app",
                "authorization_url": "https://platform.ringcentral.com/restapi/oauth/authorize",
                "token_url": "https://platform.ringcentral.com/restapi/oauth/token",
                "client_auth": "client_secret_basic",
                "refresh": {
                    "rotates": true
                },
                "permissions": "Read account and extension information the signed-in user can access.",
                "client": {
                    "setup": [
                        "In RingCentral Developer Console create a confidential authorization-code app.",
                        "Select only ReadAccounts in the registered app. RingCentral uses the registered permissions for consent.",
                        "The signed-in user needs ReadExtensions for the identity check and ReadUserPhoneNumbers to read a phone number.",
                        "Register this authorized redirect URI: {redirect_url}"
                    ]
                }
            },
            "phone_mcp": {
                "type": "oauth_discovered",
                "label": "Sign in to RingEX Phone MCP",
                "discover": "https://mcp.labs.ringcentral.com/ringex/phone",
                "registration": "dynamic",
                "permissions": "The preview server advertises read permissions and SMS. Review the granted permissions before using the connection."
            },
            "verification_token": {
                "type": "secret",
                "label": "RingCentral subscription verification token",
                "fields": [
                    {
                        "id": "token",
                        "label": "Verification token",
                        "secret": true
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://platform.ringcentral.com",
                "accepts": [
                    {
                        "credential": "ringex_oauth",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /restapi/v1.0/account/~/extension/~",
                    "account": "{id}"
                },
                "actions": [
                    {
                        "name": "list_one_extension_phone_number",
                        "request": "GET /restapi/v1.0/account/~/extension/~/phone-number?page=1&perPage=1",
                        "summary": "Read one available phone number for the current extension. The number may be shared by the company."
                    }
                ]
            },
            "mcp": {
                "url": "https://mcp.labs.ringcentral.com/ringex/phone",
                "registration": "dynamic",
                "accepts": [
                    {
                        "credential": "phone_mcp"
                    }
                ]
            },
            "events": {
                "accepts": [
                    {
                        "credential": "verification_token"
                    }
                ],
                "verify": {
                    "type": "token",
                    "header": "Verification-Token"
                },
                "event_type": "{body.event}",
                "event_id": "{body.uuid}"
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.ringcentral.com/guide/authentication/tokens",
                    "https://developers.ringcentral.com/guide/authentication/auth-code-flow",
                    "https://developers.ringcentral.com/guide/basics/permissions"
                ],
                "quote": "Transmit the access token through the Authorization header with the HTTP Bearer authentication scheme"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.ringcentral.com/guide/account/extensions",
                    "https://netstorage.ringcentral.com/dpw/api-reference/rc-platform.yml"
                ]
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.ringcentral.com/mcp/servers/ringex-phone/",
                    "https://mcp.labs.ringcentral.com/ringex/phone/.well-known/oauth-protected-resource"
                ]
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.ringcentral.com/guide/notifications/webhooks/creating-webhooks",
                    "https://developers.ringcentral.com/guide/notifications/webhooks/receiving",
                    "https://developers.ringcentral.com/guide/notifications/event-filters/extension-info"
                ]
            }
        },
        "gaps": [
            {
                "surface": "events",
                "needs": "events.validation_token_echo",
                "detail": "The initial Validation-Token challenge requires an echo within three seconds. The subscription's separate Verification-Token authenticates deliveries by possession."
            }
        ]
    }
};
