declare const _default: {
    readonly name: "Outreach";
    readonly mcp: {
        readonly url: "https://api.outreach.io/mcp";
        readonly registration: "dynamic";
        readonly accepts: readonly [{
            readonly credential: "sign_in";
        }];
    };
    readonly credentials: {
        readonly sign_in: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in to Outreach";
            readonly permissions: "Tools act with the signed-in user's permissions. The organization must enable the MCP server and have Amplify with active credits. The user needs a licensed seat.";
            readonly discover: "https://api.outreach.io/mcp";
            readonly registration: "dynamic";
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "Outreach";
    readonly mcp: {
        readonly url: "https://api.outreach.io/mcp";
        readonly auth: readonly ["oauth"];
    };
};
