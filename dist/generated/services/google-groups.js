export default {
    "format": 1,
    "id": "google-groups",
    "name": "Google Groups",
    "reference": {
        "domain": "google.com",
        "categories": [
            "communications"
        ],
        "settings": [
            {
                "id": "group_id",
                "label": "Google Workspace group ID",
                "pattern": "^[A-Za-z0-9]{1,128}$",
                "placeholder": "01a2b3c4d5",
                "help": "Use the group's unique Directory API ID."
            }
        ],
        "credentials": {
            "api_token": {
                "type": "secret",
                "label": "Google Workspace OAuth access token",
                "permissions": "Use a delegated Workspace administrator whose token has the admin.directory.group.readonly scope and permission to read the configured group.",
                "fields": [
                    {
                        "id": "token",
                        "label": "OAuth access token",
                        "secret": true
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://admin.googleapis.com",
                "accepts": [
                    {
                        "credential": "api_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /admin/directory/v1/groups/{group_id}",
                    "response_fields": [
                        "id"
                    ]
                },
                "actions": [
                    {
                        "name": "get_group",
                        "request": "GET /admin/directory/v1/groups/{group_id}",
                        "summary": "Read the configured group's properties, including its name, email, description, aliases and direct member count."
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.google.com/workspace/admin/directory/reference/rest/v1/groups/get",
                    "https://developers.google.com/workspace/admin/directory/reference/rest/v1/groups",
                    "https://developers.google.com/workspace/admin/directory/v1/guides/authorizing"
                ],
                "quote": "https://www.googleapis.com/auth/admin.directory.group.readonly"
            },
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.google.com/identity/protocols/oauth2/web-server#callinganapi"
                ],
                "quote": "Authorization: Bearer access_token"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.google_groups_owner_read",
                "detail": "Verify the Directory API read with an authorized Workspace administrator and a known group."
            }
        ]
    }
};
