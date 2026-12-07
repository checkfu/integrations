export default {
    "format": 1,
    "id": "hacker-news",
    "name": "Hacker News",
    "reference": {
        "domain": "news.ycombinator.com",
        "categories": [
            "social"
        ],
        "credentials": {},
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://github.com/HackerNews/API",
                "base_url": "https://hacker-news.firebaseio.com/v0",
                "actions": [
                    {
                        "name": "get_item",
                        "request": "GET /item/{item_id}.json",
                        "summary": "Read one public Hacker News item by its numeric ID.",
                        "input": {
                            "item_id": {
                                "type": "integer",
                                "in": "path",
                                "required": true,
                                "description": "The Hacker News item ID. Use the number from the item URL."
                            }
                        }
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://github.com/HackerNews/API",
                    "https://raw.githubusercontent.com/HackerNews/API/master/README.md",
                    "https://hacker-news.firebaseio.com/v0/item/8863.json"
                ],
                "quote": "we're making the public Hacker News data available in near real time."
            }
        },
        "gaps": [
            {
                "surface": "poll",
                "needs": "poll.hacker_news_item_lookup",
                "detail": "The changed-items feed returns item IDs rather than dated item records. Polling needs a separate read to resolve an ID into an item and its timestamp."
            },
            {
                "surface": "mcp",
                "needs": "mcp.hacker_news_vendor_endpoint",
                "detail": "A first-party hosted MCP endpoint remains unverified."
            }
        ]
    }
};
