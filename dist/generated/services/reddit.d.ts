declare const _default: {
    readonly format: 1;
    readonly id: "reddit";
    readonly name: "Reddit";
    readonly reference: {
        readonly domain: "reddit.com";
        readonly categories: readonly ["social"];
        readonly credentials: {};
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://www.reddit.com/dev/api/oauth";
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://support.reddithelp.com/hc/en-us/articles/42728983564564-Responsible-Builder-Policy", "https://support.reddithelp.com/hc/en-us/articles/16160319875092-Reddit-Data-API-Wiki"];
                readonly quote: "You must request access and get explicit approval before accessing any Reddit data through our API";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://www.reddit.com/dev/api/oauth", "https://github.com/reddit-archive/reddit/wiki/OAuth2"];
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.reddit.com/docs/next/guides/ai"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.reddit_approval";
            readonly detail: "External Data API access requires Reddit approval and an authorized application. Approved clients can check the signed-in account with the identity scope.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.general_data_endpoint";
            readonly detail: "Reddit documents local Devvit tooling for documentation and app logs.";
        }];
    };
};
export default _default;
