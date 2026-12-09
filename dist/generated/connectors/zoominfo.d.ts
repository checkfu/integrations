declare const _default: {
    readonly name: "ZoomInfo";
    readonly mcp: {
        readonly url: "https://mcp.zoominfo.com/mcp";
        readonly registration: "dynamic";
        readonly accepts: readonly [{
            readonly credential: "sign_in";
        }];
    };
    readonly credentials: {
        readonly sign_in: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in to ZoomInfo";
            readonly permissions: "Access depends on the signed-in account and its ZoomInfo GTM.AI entitlements.";
            readonly discover: "https://mcp.zoominfo.com/mcp";
            readonly registration: "dynamic";
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "ZoomInfo";
    readonly mcp: {
        readonly url: "https://mcp.zoominfo.com/mcp";
        readonly auth: readonly ["oauth"];
    };
};
