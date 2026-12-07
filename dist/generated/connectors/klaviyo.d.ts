declare const _default: {
    readonly name: "Klaviyo";
    readonly mcp: {
        readonly url: "https://mcp.klaviyo.com/mcp";
        readonly registration: "client_id_document";
        readonly accepts: readonly [{
            readonly credential: "sign_in";
        }];
    };
    readonly credentials: {
        readonly sign_in: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in with Klaviyo";
            readonly permissions: "What the signed-in person can see and do in Klaviyo. This sign-in works on the MCP server only, not on the API.";
            readonly discover: "https://mcp.klaviyo.com/mcp";
            readonly registration: "dynamic";
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "Klaviyo";
    readonly mcp: {
        readonly url: "https://mcp.klaviyo.com/mcp";
        readonly auth: readonly ["oauth"];
    };
};
