export default {
    "format": 1,
    "id": "microsoft-excel",
    "name": "Microsoft Excel",
    "reference": {
        "domain": "microsoft.com",
        "categories": [
            "spreadsheets"
        ],
        "settings": [
            {
                "id": "workbook_item_id",
                "label": "Workbook drive item ID",
                "help": "Use an .xlsx workbook in your OneDrive for Business."
            }
        ],
        "credentials": {
            "entra_app": {
                "type": "oauth",
                "label": "Sign in with your Microsoft Entra app",
                "permissions": "Microsoft Graph grants read, create, update, and delete access to the signed-in person's files. The catalog action reads worksheet metadata.",
                "authorization_url": "https://login.microsoftonline.com/organizations/oauth2/v2.0/authorize",
                "token_url": "https://login.microsoftonline.com/organizations/oauth2/v2.0/token",
                "client_auth": "client_secret_post",
                "scopes": [
                    "Files.ReadWrite",
                    "offline_access"
                ],
                "client": {
                    "setup": [
                        "Register an organizational web app in Microsoft Entra.",
                        "Register this web redirect URI: {redirect_url}",
                        "Create a client secret and add the delegated Microsoft Graph Files.ReadWrite permission."
                    ]
                }
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://graph.microsoft.com/v1.0",
                "accepts": [
                    {
                        "credential": "entra_app",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "headers": {
                    "Accept": "application/json"
                },
                "check": {
                    "request": "GET /me/drive/items/{workbook_item_id}/workbook/worksheets?$select=id&$top=1"
                },
                "actions": [
                    {
                        "name": "list_worksheets",
                        "request": "GET /me/drive/items/{workbook_item_id}/workbook/worksheets?$select=id,name",
                        "summary": "List worksheet IDs and names in the selected workbook."
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://learn.microsoft.com/en-us/graph/permissions-reference#filesreadwrite",
                    "https://learn.microsoft.com/en-us/graph/auth-v2-user"
                ],
                "quote": "Allows the app to read, create, update and delete the signed-in user's files."
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://learn.microsoft.com/en-us/graph/api/worksheet-list?view=graph-rest-1.0",
                    "https://learn.microsoft.com/en-us/graph/api/resources/excel?view=graph-rest-1.0"
                ],
                "quote": "Bearer {token}. Required."
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.excel_openapi_subset",
                "detail": "The Microsoft Graph OpenAPI document describes the whole Graph API. Importing it as Excel requires an operation filter."
            }
        ]
    }
};
