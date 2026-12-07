declare const _default: {
    readonly name: "Fathom";
    readonly mcp: {
        readonly url: "https://api.fathom.ai/mcp";
        readonly registration: "dynamic";
        readonly accepts: readonly [{
            readonly credential: "mcp_login";
        }];
    };
    readonly credentials: {
        readonly mcp_login: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in to Fathom MCP";
            readonly discover: "https://api.fathom.ai/mcp";
            readonly registration: "dynamic";
            readonly permissions: "OAuth uses the signed-in user's viewing permissions. Available tools can read meeting summaries, full transcripts, and action items. The hosted server is available on all Fathom plans for work-email accounts. The semantic meeting search tools require Teams in Fathom.";
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "Fathom";
    readonly mcp: {
        readonly url: "https://api.fathom.ai/mcp";
        readonly auth: readonly ["oauth"];
    };
};
