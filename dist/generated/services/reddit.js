export default {
    "format": 1,
    "id": "reddit",
    "name": "Reddit",
    "reference": {
        "domain": "reddit.com",
        "categories": [
            "social"
        ],
        "credentials": {},
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://www.reddit.com/dev/api/oauth"
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://support.reddithelp.com/hc/en-us/articles/42728983564564-Responsible-Builder-Policy",
                    "https://support.reddithelp.com/hc/en-us/articles/16160319875092-Reddit-Data-API-Wiki"
                ],
                "quote": "You must request access and get explicit approval before accessing any Reddit data through our API"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://www.reddit.com/dev/api/oauth",
                    "https://github.com/reddit-archive/reddit/wiki/OAuth2"
                ]
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.reddit.com/docs/next/guides/ai"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.reddit_approval",
                "detail": "External Data API access requires Reddit approval and an authorized application. Approved clients can check the signed-in account with the identity scope."
            },
            {
                "surface": "mcp",
                "needs": "mcp.general_data_endpoint",
                "detail": "Reddit documents local Devvit tooling for documentation and app logs."
            }
        ]
    }
};
