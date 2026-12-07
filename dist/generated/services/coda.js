export default {
    "format": 1,
    "id": "coda",
    "name": "Coda",
    "reference": {
        "domain": "coda.io",
        "categories": [
            "documents"
        ],
        "surfaces": {
            "mcp": {
                "url": "https://docs.superhuman.com/apis/mcp",
                "registration": "dynamic",
                "accepts": [
                    {
                        "credential": "token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ]
            }
        },
        "credentials": {
            "token": {
                "type": "secret",
                "label": "Personal access token",
                "permissions": "Acts as the account the token was made for, with the access the token was given (the help page says to select the MCP option when generating it).",
                "fields": [
                    {
                        "id": "token",
                        "label": "Personal access token",
                        "secret": true,
                        "help": "Generate it from your Superhuman Docs account page with the MCP option selected."
                    }
                ]
            }
        },
        "sources": {
            "brand": {
                "read": "2026-11-29",
                "from": [
                    "https://coda.io/",
                    "https://help.coda.io/",
                    "https://status.coda.io/"
                ]
            },
            "credentials": {
                "read": "2026-11-29",
                "from": [
                    "https://help.superhuman.com/hc/en-us/articles/46210076980365-Connect-to-the-Coda-MCP"
                ]
            },
            "mcp": {
                "read": "2026-11-29",
                "from": [
                    "https://help.superhuman.com/hc/en-us/articles/46210076980365-Connect-to-the-Coda-MCP"
                ]
            }
        }
    }
};
