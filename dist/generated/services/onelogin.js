export default {
    "format": 1,
    "id": "onelogin",
    "name": "OneLogin",
    "reference": {
        "domain": "onelogin.com",
        "categories": [
            "authentication"
        ],
        "settings": [
            {
                "id": "tenant",
                "label": "OneLogin subdomain",
                "placeholder": "my-company",
                "pattern": "^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?$",
                "help": "Use the subdomain from your tenant's onelogin.com sign-in address."
            },
            {
                "id": "role_id",
                "label": "OneLogin role ID",
                "placeholder": "123",
                "pattern": "^[1-9][0-9]*$",
                "help": "Use the ID of one existing role in this tenant."
            }
        ],
        "credentials": {
            "access_token": {
                "type": "secret",
                "label": "OneLogin API bearer token",
                "permissions": "Use an API credential pair with the Read Users scope to generate the token.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Bearer access token",
                        "secret": true,
                        "help": "In the selected tenant, create API credentials under Developers, then API Credentials. Exchange the client ID and secret at the tenant's OAuth 2.0 v2 token endpoint and paste the access token. OneLogin documents a ten-hour token lifetime."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://developers.onelogin.com/api-docs/2/roles/get-role/",
                "base_url": "https://{tenant}.onelogin.com/api/2",
                "headers": {
                    "Accept": "application/json"
                },
                "accepts": [
                    {
                        "credential": "access_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /roles/{role_id}",
                    "response_fields": [
                        "id",
                        "name"
                    ]
                },
                "actions": [
                    {
                        "name": "get_role",
                        "request": "GET /roles/{role_id}",
                        "response_media_type": "application/json",
                        "summary": "Read the selected OneLogin role's base object."
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://developers.onelogin.com/api-docs/2/roles/get-role/"
                ],
                "quote": "Use this API to return the base role object."
            },
            "credentials": {
                "read": "2026-12-08",
                "from": [
                    "https://developers.onelogin.com/api-docs/2/getting-started/working-with-api-credentials/",
                    "https://developers.onelogin.com/api-docs/2/oauth20-tokens/generate-tokens-2/"
                ],
                "quote": "/auth/oauth2/v2/token"
            },
            "events": {
                "read": "2026-12-08",
                "from": [
                    "https://developers.onelogin.com/api-docs/1/events/webhooks/"
                ],
                "quote": "you have the opportunity to specify custom headers that will be sent along with each request"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.onelogin_owner_role",
                "detail": "Verify a positive role read against an existing role with an owner-provided Read Users token. The receipt confirms access to the selected role and carries no account identity. Managed token exchange and the full OpenAPI import are unqualified."
            },
            {
                "surface": "events",
                "needs": "events.onelogin_broadcaster",
                "detail": "The documented Event Broadcaster uses the admin portal and can send a configured shared header value. Owner-side delivery and authentication evidence are required before adding support."
            }
        ]
    }
};
