export default {
    "format": 1,
    "id": "autotask",
    "name": "Autotask",
    "reference": {
        "domain": "autotask.net",
        "categories": [
            "customer-support"
        ],
        "settings": [
            {
                "id": "zone_host",
                "label": "Autotask REST zone host",
                "placeholder": "webservices3.autotask.net",
                "pattern": "^webservices[1-9][0-9]?\\.autotask\\.net$",
                "host": {
                    "suffixes": [
                        "autotask.net"
                    ]
                },
                "help": "Copy the numbered webservices host for your account from Autotask's zone table. Enter only the host."
            }
        ],
        "credentials": {
            "api_user": {
                "type": "secret",
                "label": "Autotask API user credentials",
                "permissions": "Create a dedicated API-only user with a custom security level limited to the necessary module and read access. The default API User (system) level has broad administrator access through the API. The check reads currency entity capabilities and the API user's access levels without listing currency records.",
                "fields": [
                    {
                        "id": "username",
                        "label": "API username",
                        "secret": true
                    },
                    {
                        "id": "secret",
                        "label": "API secret",
                        "secret": true
                    },
                    {
                        "id": "integration_code",
                        "label": "API integration code",
                        "secret": true
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://www.autotask.net/help/Developerhelp/Content/APIs/REST/API_Calls/REST_EntityInformationCall.htm",
                "base_url": "https://{zone_host}/ATServicesRest/V1.0",
                "accepts": [
                    {
                        "credential": "api_user",
                        "send": {
                            "header": "UserName",
                            "value": "{username}",
                            "headers": {
                                "Secret": "{secret}",
                                "ApiIntegrationCode": "{integration_code}"
                            }
                        }
                    }
                ],
                "check": {
                    "request": "GET /Currencies/entityInformation",
                    "response_fields": [
                        "info.name",
                        "info.canQuery",
                        "info.userAccessForQuery"
                    ]
                }
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://www.autotask.net/help/DeveloperHelp/Content/APIs/REST/General_Topics/REST_Security_Auth.htm",
                    "https://www.autotask.net/help/DeveloperHelp/Content/APIs/REST/General_Topics/REST_BestPractices.htm"
                ],
                "quote": "the user name, password, and integration key combination"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://www.autotask.net/help/Developerhelp/Content/APIs/REST/API_Calls/REST_EntityInformationCall.htm",
                    "https://webservices.autotask.net/help/developerhelp/Content/APIs/REST/API_Calls/REST_ZoneInformation.htm",
                    "https://ww14.autotask.net/help/developerhelp/content/apis/REST/Entities/CurrenciesEntity.htm",
                    "https://webservices3.autotask.net/ATServicesRest/swagger/docs/v1"
                ],
                "quote": "/V1.0/Currencies/entityInformation"
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://www.autotask.net/help/developerhelp/content/apis/Webhooks/SecretKeyPayloadVerification.htm",
                    "https://www.autotask.net/help/Developerhelp/Content/APIs/Webhooks/REST_WebhooksEntity.htm",
                    "https://autotask.net/help/Developerhelp/Content/APIs/Webhooks/WEBHOOKS.htm"
                ],
                "quote": "X-Hook-Signature: sha1="
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://www.kaseya.com/platform/innovations/autotask-mcp-server-and-skills/",
                    "https://github.com/kaseya/mcp-servers",
                    "https://raw.githubusercontent.com/kaseya/mcp-servers/main/GENERATING-API-KEYS.md"
                ],
                "quote": "https://mcpX.autotask.net/mcp"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.autotask_zone_owner_receipt",
                "detail": "The live regional Swagger uses Currencies. The older entity-information example uses Currency, which returned 404. Currencies returned 401 without credentials on three documented numbered zones. The receiver expects a currency-entity capability document and returns no account identity. The request planner supports the three headers, while guided API setup requires a single secret. An owner receipt, non-numbered zones and broader Swagger import remain unqualified."
            },
            {
                "surface": "events",
                "needs": "events.autotask_signed_delivery_and_owner_lifecycle",
                "detail": "Autotask documents a Base64 HMAC-SHA1 over the request body with a pre-shared per-webhook key and the sha1= prefix in X-Hook-Signature. The published signature lacks the key and exact body needed for a reproducible fixture. Entity webhooks are managed through REST by an API-only user with the explicit permission enabled. An authenticated registration, signed receipt and removal remain unqualified."
            },
            {
                "surface": "mcp",
                "needs": "mcp.autotask_zone_api_user_and_tool_access",
                "detail": "The early-access MCP server takes zone-specific API user credentials and the Autotask - MCP tracking identifier. Kaseya officially supports Claude Desktop and Claude Code. The US and UK examples returned 401 anonymously. Supported operations can expose customer data and change or delete selected records. Host credential setup and owner-authorized tool access remain unverified."
            }
        ]
    }
};
