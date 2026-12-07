declare const _default: {
    readonly format: 1;
    readonly id: "hacker-news";
    readonly name: "Hacker News";
    readonly reference: {
        readonly domain: "news.ycombinator.com";
        readonly categories: readonly ["social"];
        readonly credentials: {};
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://github.com/HackerNews/API";
                readonly base_url: "https://hacker-news.firebaseio.com/v0";
                readonly actions: readonly [{
                    readonly name: "get_item";
                    readonly request: "GET /item/{item_id}.json";
                    readonly summary: "Read one public Hacker News item by its numeric ID.";
                    readonly input: {
                        readonly item_id: {
                            readonly type: "integer";
                            readonly in: "path";
                            readonly required: true;
                            readonly description: "The Hacker News item ID. Use the number from the item URL.";
                        };
                    };
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://github.com/HackerNews/API", "https://raw.githubusercontent.com/HackerNews/API/master/README.md", "https://hacker-news.firebaseio.com/v0/item/8863.json"];
                readonly quote: "we're making the public Hacker News data available in near real time.";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "poll";
            readonly needs: "poll.hacker_news_item_lookup";
            readonly detail: "The changed-items feed returns item IDs rather than dated item records. Polling needs a separate read to resolve an ID into an item and its timestamp.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.hacker_news_vendor_endpoint";
            readonly detail: "A first-party hosted MCP endpoint remains unverified.";
        }];
    };
};
export default _default;
