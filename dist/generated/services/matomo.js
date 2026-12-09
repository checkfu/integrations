export default {
    "format": 1,
    "id": "matomo",
    "name": "Matomo",
    "reference": {
        "domain": "matomo.org",
        "categories": [
            "analytics"
        ],
        "credentials": {},
        "surfaces": {
            "api": {
                "type": "discovery",
                "url": "https://developer.matomo.org/guides/reporting-api"
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://developer.matomo.org/guides/reporting-api",
                    "https://developer.matomo.org/guides/querying-the-reporting-api"
                ]
            },
            "credentials": {
                "read": "2026-12-08",
                "from": [
                    "https://developer.matomo.org/guides/reporting-api",
                    "https://developer.matomo.org/guides/oauth2",
                    "https://matomo.org/faq/how-to/set-up-oauth-2-0-authentication-for-the-matomo-api/"
                ],
                "quote": "create tokens that are only valid for POST requests"
            },
            "mcp": {
                "read": "2026-12-08",
                "from": [
                    "https://matomo.org/faq/how-to/how-to-configure-the-matomo-mcp-server/",
                    "https://matomo.org/faq/how-to/integrate-the-matomo-mcp-server-with-a-third-party-mcp-client/"
                ],
                "quote": "Copy the MCP server endpoint URL"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.matomo_owner_reporting_receipt",
                "detail": "The Reporting API is hosted by the account or installation owner. Matomo recommends a POST-only token_auth inside the form body. Bearer access uses Matomo's optional OAuth 2.0 plugin. An owner deployment and a minimal protected, positive metadata response are required to validate either setup. Public demo reports do not establish credential validity."
            },
            {
                "surface": "mcp",
                "needs": "mcp.matomo_owner_resource_discovery",
                "detail": "An administrator must enable the MCP server and copy the exact endpoint from their installation. Matomo Cloud includes the server. On-premise installations need the MCP plugin. Qualify the chosen resource, authentication, and granted tools with an owner deployment."
            }
        ]
    }
};
