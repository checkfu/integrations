export default {
    "format": 1,
    "id": "mixpanel",
    "name": "Mixpanel",
    "reference": {
        "domain": "mixpanel.com",
        "categories": [
            "analytics"
        ],
        "surfaces": {
            "mcp": {
                "url": "https://{region.mcp}/mcp",
                "accepts": [
                    {
                        "credential": "sign_in"
                    }
                ]
            }
        },
        "settings": [
            {
                "id": "region",
                "label": "Region",
                "choices": [
                    {
                        "value": "us",
                        "label": "US",
                        "hosts": {
                            "mcp": "mcp.mixpanel.com"
                        }
                    },
                    {
                        "value": "eu",
                        "label": "EU",
                        "hosts": {
                            "mcp": "mcp-eu.mixpanel.com"
                        }
                    },
                    {
                        "value": "in",
                        "label": "IN",
                        "hosts": {
                            "mcp": "mcp-in.mixpanel.com"
                        }
                    }
                ]
            }
        ],
        "gaps": [
            {
                "surface": "api",
                "needs": "settings.choices",
                "detail": "The entry has no api surface yet, so there is nothing to apply a region setting to. When one is written, its regional servers differ in the host name (api.mixpanel.com, api-eu.mixpanel.com, api-in.mixpanel.com; the query description uses a host variable with mixpanel, eu.mixpanel and in.mixpanel), so each option of the region setting will need an api host quoted from the pages."
            }
        ],
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with Mixpanel",
                "permissions": "What the signed-in person can see and do in Mixpanel through the MCP server. Users sign in through a browser with their Mixpanel credentials.",
                "discover": "https://{region.mcp}/mcp"
            }
        },
        "sources": {
            "brand": {
                "read": "2026-11-29",
                "from": [
                    "https://mixpanel.com/home/",
                    "https://docs.mixpanel.com/docs/what-is-mixpanel",
                    "https://mixpanel.com/pricing/",
                    "https://docs.mixpanel.com/changelogs",
                    "https://mixpanel.com/legal/terms-of-use/"
                ]
            },
            "credentials": {
                "read": "2026-11-29",
                "from": [
                    "https://docs.mixpanel.com/docs/mcp",
                    "https://docs.mixpanel.com/reference/service-accounts"
                ]
            },
            "mcp": {
                "read": "2026-11-29",
                "from": [
                    "https://docs.mixpanel.com/docs/mcp"
                ]
            },
            "api": {
                "read": "2026-11-29",
                "from": [
                    "https://docs.mixpanel.com/llms.txt",
                    "https://docs.mixpanel.com/openapi/query.openapi.yaml",
                    "https://docs.mixpanel.com/openapi/service-accounts.openapi.yaml",
                    "https://docs.mixpanel.com/reference/overview"
                ]
            },
            "settings": {
                "read": "2026-11-30",
                "from": [
                    "https://docs.mixpanel.com/docs/mcp"
                ]
            },
            "events": {
                "read": "2026-11-29",
                "from": [
                    "https://docs.mixpanel.com/docs/cohort-sync/webhooks.md",
                    "https://docs.mixpanel.com/docs/real-time-event-streams/setup.md"
                ]
            }
        }
    }
};
