declare const _default: {
    readonly name: "Respond.io";
    readonly mcp: {
        readonly url: "https://mcp.respond.io/mcp";
        readonly registration: "dynamic";
        readonly accepts: readonly [{
            readonly credential: "sign_in";
        }];
    };
    readonly credentials: {
        readonly sign_in: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in to Respond.io";
            readonly permissions: "Authorize one workspace. The hosted server uses the signed-in user's workspace role.";
            readonly discover: "https://mcp.respond.io/mcp";
            readonly registration: "dynamic";
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "Respond.io";
    readonly mcp: {
        readonly url: "https://mcp.respond.io/mcp";
        readonly auth: readonly ["oauth"];
    };
};
