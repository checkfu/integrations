export default {
    "format": 1,
    "id": "loom",
    "name": "Loom",
    "reference": {
        "domain": "loom.com",
        "categories": [
            "video"
        ],
        "credentials": {},
        "surfaces": {
            "api": {
                "type": "discovery",
                "url": "https://support.atlassian.com/loom/docs/does-loom-have-an-open-api/"
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://support.atlassian.com/loom/docs/does-loom-have-an-open-api/",
                    "https://support.atlassian.com/loom/docs/loomsdk-faq/"
                ],
                "quote": "Loom does not offer a open API at this time."
            },
            "mcp": {
                "read": "2026-12-08",
                "from": [
                    "https://support.atlassian.com/loom/docs/loom-mcp-tools/",
                    "https://support.atlassian.com/atlassian-ai-gateway/docs/supported-tools"
                ],
                "quote": "Your Loom workspace must be linked to an Atlassian Cloud site."
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.loom_supported_rest_contract",
                "detail": "Loom documents a browser recording and embed SDK. It does not offer an open REST API for retrieving a protected account or the user's recordings."
            },
            {
                "surface": "mcp",
                "needs": "mcp.loom_linked_workspace_receipt",
                "detail": "Loom tools are offered through the existing Atlassian server at https://mcp.atlassian.com/v2/mcp. A linked site unlocks Loom's read and write permission groups. Verify read_loom consent and a protected tool receipt through the shared Atlassian connection. Keep Loom write permissions separate."
            }
        ]
    }
};
