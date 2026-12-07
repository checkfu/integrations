declare const _default: {
    readonly name: "Kit";
    readonly mcp: {
        readonly url: "https://app.kit.com/mcp";
        readonly registration: "dynamic";
        readonly accepts: readonly [{
            readonly credential: "mcp_sign_in";
        }];
    };
    readonly credentials: {
        readonly mcp_sign_in: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in to Kit";
            readonly permissions: "Reads and changes account data within the signed-in Kit user's permissions. Kit documents tool execution on Creator and Pro plans.";
            readonly discover: "https://app.kit.com/mcp";
            readonly registration: "dynamic";
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "Kit";
    readonly mcp: {
        readonly url: "https://app.kit.com/mcp";
        readonly auth: readonly ["oauth"];
    };
};
