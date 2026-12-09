declare const _default: {
    readonly format: 1;
    readonly id: "medium";
    readonly name: "Medium";
    readonly reference: {
        readonly domain: "medium.com";
        readonly categories: readonly ["cms", "social"];
        readonly credentials: {};
        readonly surfaces: {
            readonly api: {
                readonly type: "discovery";
                readonly url: "https://help.medium.com/hc/en-us/articles/213480228-API-Importing";
            };
        };
        readonly sources: {
            readonly lifecycle: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://help.medium.com/hc/en-us/articles/213480228-API-Importing"];
                readonly quote: "All existing tokens will continue to work.";
            };
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://github.com/Medium/medium-api-docs"];
                readonly quote: "The Medium API is no longer supported.";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.medium_existing_entitlement";
            readonly detail: "Medium no longer issues integration tokens or accepts new API integrations. Its archived API documents a bearer-protected current-user read. Anonymous GET /v1/me still returned HTTP 401, and Medium says existing tokens will continue to work. Keep this as legacy API evidence pending a retained owner's receipt. The help center offers public RSS as an outbound option.";
        }];
    };
};
export default _default;
