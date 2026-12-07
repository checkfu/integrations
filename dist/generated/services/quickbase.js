export default {
    "format": 1,
    "id": "quickbase",
    "name": "Quickbase",
    "reference": {
        "domain": "quickbase.com",
        "categories": [
            "databases"
        ],
        "settings": [
            {
                "id": "region",
                "label": "Quickbase hosting instance",
                "choices": [
                    {
                        "value": "com",
                        "label": "United States (.com)",
                        "hosts": {
                            "api": "api.quickbase.com"
                        },
                        "surfaces": [
                            "api"
                        ]
                    },
                    {
                        "value": "eu",
                        "label": "European Union (.eu)",
                        "hosts": {
                            "api": "api.quickbase.eu"
                        },
                        "surfaces": [
                            "api"
                        ]
                    }
                ]
            },
            {
                "id": "realm",
                "label": "Quickbase realm name",
                "pattern": "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$",
                "help": "For a realm such as example.quickbase.com, enter example and select the United States hosting instance."
            },
            {
                "id": "app_id",
                "label": "Quickbase app ID",
                "pattern": "^[A-Za-z0-9][A-Za-z0-9_]{0,127}$",
                "help": "Enter the app's DBID from the app URL."
            },
            {
                "id": "table_id",
                "label": "Quickbase table ID",
                "pattern": "^[A-Za-z0-9][A-Za-z0-9_]{0,127}$",
                "help": "Enter the table's DBID from the table URL."
            }
        ],
        "credentials": {
            "user_token": {
                "type": "secret",
                "label": "Quickbase user token",
                "permissions": "Assign the token to the selected app only. It acts with the issuing user's permissions, so use a user role limited to the intended read access.",
                "fields": [
                    {
                        "id": "token",
                        "label": "User token",
                        "secret": true,
                        "help": "In My Preferences, go to Manage my user tokens for your realm, then choose New user token and assign it to the selected app. Ask a realm or account administrator for token creation access if that choice is unavailable."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://{region.api}/v1",
                "headers": {
                    "QB-Realm-Hostname": "{realm}.quickbase.{region}"
                },
                "accepts": [
                    {
                        "credential": "user_token",
                        "send": {
                            "header": "Authorization",
                            "value": "QB-USER-TOKEN {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /tables/{table_id}?appId={app_id}",
                    "response_fields": [
                        "id",
                        "name"
                    ]
                },
                "actions": [
                    {
                        "name": "get_table_metadata",
                        "request": "GET /tables/{table_id}?appId={app_id}",
                        "summary": "Read metadata for the configured table in the configured app."
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://developer.quickbase.com/auth/operation/exchangeSsoToken",
                    "https://help.quickbase.com/quickbase-extensions/docs/en/image-resizer-rotator-api-and-pipelines"
                ],
                "quote": "Authorization: QB-USER-TOKEN <your user token>"
            },
            "credential_scope": {
                "read": "2026-12-07",
                "from": [
                    "https://help.quickbase.com/docs/create-and-use-user-tokens",
                    "https://help.quickbase.com/docs/managing-who-can-create-user-tokens",
                    "https://help.quickbase.com/docs/understand-integrations"
                ],
                "quote": "The scope of action is limited to just the apps you've assigned the user token to."
            },
            "realm_header": {
                "read": "2026-12-07",
                "from": [
                    "https://help.quickbase.com/docs/json-handler-details"
                ],
                "quote": "you need to specify this header QB-Realm-Hostname and set your realm hostname."
            },
            "hosting": {
                "read": "2026-12-07",
                "from": [
                    "https://help.quickbase.com/docs/hosting-instances",
                    "https://developer.quickbase.eu/operation/getTable"
                ],
                "quote": "Quickbase EU is completely independent of Quickbase US."
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://developer.quickbase.com/operation/getTable",
                    "https://help.quickbase.com/quickbase-extensions/docs/en/find-client-id-table-ids-field-ids",
                    "https://developer.quickbase.com/",
                    "https://ui-features.quickbase.com/api-docs/0.1.722/main.51a5a26eae984afda15e.js"
                ]
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://help.quickbase.com/llms.txt",
                    "https://help.quickbase.com/docs/understand-integrations"
                ]
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://help.quickbase.com/docs/create-and-manage-webhooks",
                    "https://help.quickbase.com/docs/configure-a-webhook",
                    "https://help.quickbase.com/docs/api-webhooks-create",
                    "https://help.quickbase.com/docs/api-webhooks-edit",
                    "https://help.quickbase.com/docs/api-webhooks-activate",
                    "https://help.quickbase.com/docs/api-webhooks-deactivate"
                ],
                "quote": "Enter a list of up to 10 name/value pairs"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.quickbase_realm_bound_import",
                "detail": "The vendor portal bundles an OpenAPI export with writes. The raw getTable import takes the realm header and table and app identifiers as tool inputs. The named action instead takes those values from connector setup and uses the selected instance's API host."
            },
            {
                "surface": "mcp",
                "needs": "mcp.quickbase_first_party_endpoint",
                "detail": "The vendor integration guide and support documentation index give no first-party Quickbase MCP endpoint or authentication contract."
            },
            {
                "surface": "events",
                "needs": "events.quickbase_shared_header_delivery",
                "detail": "App admins can configure table webhooks with custom HTTP headers and JSON bodies. A configured shared secret header can authenticate the sender but cannot sign event payload bytes. The vendor documentation gives no delivery signature or callback fixture for that setup."
            },
            {
                "surface": "events",
                "needs": "events.quickbase_legacy_xml_lifecycle",
                "detail": "Quickbase documents API_Webhooks_Create, API_Webhooks_Edit, API_Webhooks_Activate, and API_Webhooks_Deactivate on the realm's legacy table XML API. The incoming webhook registration host needs that XML lifecycle before it can offer setup. The table settings UI also supports deletion."
            }
        ]
    }
};
