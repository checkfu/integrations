export default {
    "format": 1,
    "id": "getresponse",
    "name": "GetResponse",
    "reference": {
        "domain": "getresponse.com",
        "categories": [
            "email",
            "marketing"
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "GetResponse API key",
                "permissions": "Create a dedicated key for this integration. The catalog uses it to read the connected account ID and contact-list metadata.",
                "fields": [
                    {
                        "id": "key",
                        "label": "API key",
                        "secret": true,
                        "help": "In the GetResponse API tab, select Generate API key, give the key a name, and copy it before closing the dialog. Regenerate a key that expired after 90 days without use."
                    }
                ]
            },
            "mcp_login": {
                "type": "oauth_discovered",
                "label": "Sign in to GetResponse MCP",
                "discover": "https://mcp.getresponse.com/",
                "registration": "dynamic",
                "permissions": "MCP actions run with the permissions of the GetResponse account you authorize. The server includes tools that can create or update account data."
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://api.getresponse.com/v3",
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "X-Auth-Token",
                            "value": "api-key {key}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /accounts?fields=accountId",
                    "account": "{accountId}"
                },
                "actions": [
                    {
                        "name": "list_one_contact_list",
                        "request": "GET /campaigns?perPage=1&fields=campaignId,name",
                        "summary": "Read the ID and name of at most one GetResponse contact list."
                    }
                ]
            },
            "mcp": {
                "url": "https://mcp.getresponse.com/",
                "registration": "dynamic",
                "accepts": [
                    {
                        "credential": "mcp_login"
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://apidocs.getresponse.com/v3/quick-start",
                    "https://www.getresponse.com/help/where-do-i-find-the-api-key.html"
                ],
                "quote": "X-Auth-Token: api-key YOUR_API_KEY"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://apireference.getresponse.com/",
                    "https://apireference.getresponse.com/open-api.json"
                ]
            },
            "max": {
                "read": "2026-12-07",
                "from": [
                    "https://apidocs.getresponse.com/v3/authentication",
                    "https://apidocs.getresponse.com/v3/case-study/smb-vs-mx"
                ],
                "quote": "All requests have to be sent with an X-Domain header that contains the client's domain."
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://apidocs.getresponse.com/v3/mcp",
                    "https://apidocs.getresponse.com/v3/mcp/configuration",
                    "https://apidocs.getresponse.com/v3/mcp/endpoints",
                    "https://mcp.getresponse.com/.well-known/oauth-protected-resource/sse",
                    "https://mcp.getresponse.com/.well-known/oauth-authorization-server"
                ],
                "quote": "The GetResponse MCP server uses Streamable HTTP and OAuth 2.0."
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://apidocs.getresponse.com/v3/webhooks",
                    "https://apidocs.getresponse.com/v3/payloads",
                    "https://www.getresponse.com/help/how-to-create-a-webhook.html"
                ],
                "quote": "you can add your own query string parameter at the end of your webhook URL."
            },
            "callbacks": {
                "read": "2026-12-07",
                "from": [
                    "https://apidocs.getresponse.com/v3/callbacks",
                    "https://apireference.getresponse.com/open-api.json"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.getresponse_bounded_spec_projection",
                "detail": "The vendor OpenAPI includes writes and exceeds the host's compiled tool limit when imported as a whole. A two-operation import leaves the field and page size controls to the caller. The named read keeps both fixed."
            },
            {
                "surface": "api",
                "needs": "api.getresponse_max_routing",
                "detail": "GetResponse MAX uses api3.getresponse360.com or api3.getresponse360.pl and requires an additional X-Domain header for the customer's GetResponse domain. This definition uses the standard GetResponse API host."
            },
            {
                "surface": "mcp",
                "needs": "mcp.getresponse_consent_and_max",
                "detail": "Public discovery confirms dynamic OAuth registration for the standard endpoint. Account consent and an authorized tool call remain unverified. MAX has separate account-specific MCP hosts under mcp.getresponse360.com and mcp.getresponse360.pl."
            },
            {
                "surface": "events",
                "needs": "events.getresponse_query_secret",
                "detail": "The Webhooks UI creates, edits and deletes HTTPS JSON POST destinations with optional batching. Reply with HTTP 200 and a JSON object whose status is OK within five seconds. GetResponse retries an unacknowledged 2xx, a timeout, HTTP 429 or 5xx. The configured URL query secret proves possession and does not cover the event bytes. The receiver has no query token verifier."
            },
            {
                "surface": "events",
                "needs": "events.getresponse_legacy_callback_proof",
                "detail": "GET, POST and DELETE /accounts/callbacks manage a separate legacy account callback. The delivery example includes activity data in URL query parameters. The documentation gives no delivery proof for this callback."
            }
        ]
    }
};
