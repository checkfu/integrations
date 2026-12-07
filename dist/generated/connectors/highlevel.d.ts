declare const _default: {
    readonly name: "HighLevel";
    readonly mcp: {
        readonly url: "https://services.leadconnectorhq.com/mcp/openai/v2";
        readonly registration: "dynamic";
        readonly accepts: readonly [{
            readonly credential: "mcp_sign_in";
        }];
    };
    readonly credentials: {
        readonly mcp_sign_in: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in to HighLevel MCP";
            readonly discover: "https://services.leadconnectorhq.com/mcp/openai/v2";
            readonly registration: "dynamic";
        };
    };
    readonly settings: readonly [{
        readonly id: "location_id";
        readonly label: "Sub-account location ID";
        readonly help: "Find the Location ID in the sub-account's Business Profile settings.";
    }];
};
export default _default;
export declare const preset: {
    readonly name: "HighLevel";
    readonly mcp: {
        readonly url: "https://services.leadconnectorhq.com/mcp/openai/v2";
        readonly auth: readonly ["oauth"];
    };
};
