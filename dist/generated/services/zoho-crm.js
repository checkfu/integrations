export default {
    "format": 1,
    "id": "zoho-crm",
    "name": "Zoho CRM",
    "reference": {
        "domain": "zoho.com",
        "categories": [
            "crm"
        ],
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://{api_host}",
                "accepts": [
                    {
                        "credential": "sign_in",
                        "send": {
                            "header": "Authorization",
                            "value": "Zoho-oauthtoken {access_token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /crm/v8/users?type=CurrentUser"
                },
                "actions": [
                    {
                        "name": "get_current_user",
                        "request": "GET /crm/v8/users?type=CurrentUser",
                        "summary": "Retrieves the currently logged-in CRM user, including full_name and contact details such as email."
                    }
                ]
            },
            "events": {
                "accepts": [
                    {
                        "credential": "webhook_token"
                    }
                ],
                "requires": "An access token with the ZohoCRM.notifications scope and the API domain of the account; the watch request names the modules and operations to be notified of.",
                "setup": [
                    "Choose a notification token of up to 50 characters and enter it in the box below.",
                    "Send POST {api-domain}/crm/v8/actions/watch with a watch array holding one object per channel: a numeric channel_id, events such as Leads.create (module API name, a dot, then create, edit, delete or all), your token, notify_url and optionally channel_expiry.",
                    "Set notify_url to this address: {events_url}",
                    "Zoho sends a POST to the notify URL for each action, carrying your token and the channel_id. Channels expire after at most one week (one hour if no expiry is given), so send the update request (PUT) with a new channel_expiry before then. It replaces all of the channel's details, so repeat the rest of the body."
                ],
                "verify": {
                    "type": "token",
                    "body_field": "token"
                },
                "event_type": "{body.module}.{body.operation}"
            }
        },
        "settings": [
            {
                "id": "accounts_host",
                "label": "Zoho accounts host",
                "placeholder": "accounts.zoho.com",
                "help": "The accounts address of the data center your Zoho account is in, such as accounts.zoho.com (US) or accounts.zoho.eu (EU).",
                "host": {
                    "suffixes": [
                        "accounts.zoho.com",
                        "accounts.zoho.com.au",
                        "accounts.zoho.eu",
                        "accounts.zoho.in",
                        "accounts.zoho.com.cn",
                        "accounts.zoho.jp",
                        "accounts.zoho.sa",
                        "accounts.zohocloud.ca"
                    ]
                }
            },
            {
                "id": "api_host",
                "label": "Zoho API host",
                "placeholder": "www.zohoapis.com",
                "help": "The API domain of your data center. Zoho's pages give www.zohoapis.com (the sample api_domain), www.zohoapis.eu and www.zohoapis.com.cn; for another data center, use the api_domain Zoho returns with the token, if it is one of these.",
                "host": {
                    "suffixes": [
                        "www.zohoapis.com",
                        "www.zohoapis.eu",
                        "www.zohoapis.com.cn"
                    ]
                }
            }
        ],
        "credentials": {
            "sign_in": {
                "type": "oauth",
                "label": "Sign in with Zoho, using your own Zoho API Console client",
                "permissions": "Read the Zoho CRM users the signed-in person can see (ZohoCRM.users.READ). Access tokens last an hour and are renewed for you; the refresh token does not expire until the person revokes it. Choose the accounts host of your own data center.",
                "authorization_url": "https://{accounts_host}/oauth/v2/auth",
                "token_url": "https://{accounts_host}/oauth/v2/token",
                "authorization_params": {
                    "access_type": "offline"
                },
                "scope_separator": ",",
                "scopes": [
                    "ZohoCRM.users.READ"
                ],
                "refresh": {
                    "default_lifetime_seconds": 3600
                },
                "client": {
                    "setup": [
                        "In the Zoho Developer Console (API Console), click Get Started and choose the Server-based Applications client type.",
                        "Enter a client name and a homepage URL, and add this redirect URI: {redirect_url}",
                        "Create the client, then copy the Client ID and Client Secret from its Client Secret tab into the boxes below."
                    ]
                }
            },
            "webhook_token": {
                "type": "secret",
                "label": "Notification token",
                "permissions": "Proves a notification came from Zoho CRM for the channels you created with this token. Grants no access to Zoho CRM.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Notification token",
                        "secret": true,
                        "help": "The text you put in the token field (at most 50 characters) of the request that enables notifications. You choose it."
                    }
                ]
            }
        },
        "sources": {
            "brand": {
                "read": "2026-11-29",
                "from": [
                    "https://www.zoho.com/crm/",
                    "https://www.zoho.com/crm/developer/docs/api/v8/",
                    "https://www.zoho.com/crm/developer/",
                    "https://www.zoho.com/terms.html"
                ]
            },
            "credentials": {
                "read": "2026-11-30",
                "from": [
                    "https://www.zoho.com/crm/developer/docs/api/v8/auth-request.html",
                    "https://www.zoho.com/crm/developer/docs/api/v8/access-refresh.html",
                    "https://www.zoho.com/crm/developer/docs/api/v8/refresh.html",
                    "https://www.zoho.com/crm/developer/docs/api/v8/scopes.html",
                    "https://www.zoho.com/crm/developer/docs/api/v8/register-client.html",
                    "https://www.zoho.com/crm/developer/docs/api/v8/multi-dc.html"
                ]
            },
            "api": {
                "read": "2026-11-29",
                "from": [
                    "https://www.zoho.com/crm/developer/docs/api/v8/get-users.html"
                ]
            },
            "events": {
                "read": "2026-11-29",
                "from": [
                    "https://www.zoho.com/crm/developer/docs/api/v8/notifications/enable.html",
                    "https://www.zoho.com/crm/developer/docs/api/v8/notifications/overview.html",
                    "https://www.zoho.com/crm/developer/docs/api/v8/notifications/update-details.html",
                    "https://www.zoho.com/crm/developer/docs/api/v8/notifications/disable.html"
                ]
            },
            "mcp": {
                "read": "2026-11-29",
                "from": [
                    "https://www.zoho.com/crm/developer/docs/mcp/setup/claude.html",
                    "https://www.zoho.com/crm/developer/docs/mcp/overview.html"
                ]
            }
        }
    }
};
