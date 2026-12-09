declare const _default: {
    readonly format: 1;
    readonly id: "loom";
    readonly name: "Loom";
    readonly reference: {
        readonly domain: "loom.com";
        readonly categories: readonly ["video"];
        readonly credentials: {};
        readonly surfaces: {
            readonly api: {
                readonly type: "discovery";
                readonly url: "https://support.atlassian.com/loom/docs/does-loom-have-an-open-api/";
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://support.atlassian.com/loom/docs/does-loom-have-an-open-api/", "https://support.atlassian.com/loom/docs/loomsdk-faq/"];
                readonly quote: "Loom does not offer a open API at this time.";
            };
            readonly mcp: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://support.atlassian.com/loom/docs/loom-mcp-tools/", "https://support.atlassian.com/atlassian-ai-gateway/docs/supported-tools"];
                readonly quote: "Your Loom workspace must be linked to an Atlassian Cloud site.";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.loom_supported_rest_contract";
            readonly detail: "Loom documents a browser recording and embed SDK. It does not offer an open REST API for retrieving a protected account or the user's recordings.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.loom_linked_workspace_receipt";
            readonly detail: "Loom tools are offered through the existing Atlassian server at https://mcp.atlassian.com/v2/mcp. A linked site unlocks Loom's read and write permission groups. Verify read_loom consent and a protected tool receipt through the shared Atlassian connection. Keep Loom write permissions separate.";
        }];
    };
};
export default _default;
