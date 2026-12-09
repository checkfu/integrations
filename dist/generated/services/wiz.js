export default {
    "format": 1,
    "id": "wiz",
    "name": "Wiz",
    "reference": {
        "domain": "wiz.io",
        "categories": [
            "infrastructure",
            "monitoring"
        ],
        "credentials": {},
        "surfaces": {
            "api": {
                "type": "discovery",
                "url": "https://docs.wiz.io/docs/set-up-wiz-mcp-server"
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://www.wiz.io/blog/introducing-mcp-server-for-wiz",
                    "https://www.wiz.io/blog/wiz-mcp-server-now-available-in-the-new-aws-marketplace-ai-agents-and-tools-categ"
                ]
            }
        },
        "gaps": [
            {
                "surface": "mcp",
                "needs": "mcp.owner_tenant_setup",
                "detail": "Wiz documents customer-managed setup in its integration portal. Obtain the supported transport, endpoint and credentials from an authorized tenant before offering MCP setup."
            },
            {
                "surface": "api",
                "needs": "api.owner_tenant_graphql_receipt",
                "detail": "Obtain the GraphQL endpoint, supported tenant authentication and a bounded read example from an authorized tenant before enabling requests."
            }
        ]
    }
};
