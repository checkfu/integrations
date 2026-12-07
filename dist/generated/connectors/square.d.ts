declare const _default: {
    readonly name: "Square";
    readonly mcp: {
        readonly url: "https://mcp.squareup.com/mcp";
        readonly registration: "dynamic";
        readonly accepts: readonly [{
            readonly credential: "sign_in";
        }];
    };
    readonly credentials: {
        readonly sign_in: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in with Square";
            readonly permissions: "The Square permissions you approve on Square's sign-in page, for the seller account you sign in to. This sign-in works on the MCP server only, not on the API. Square's hosted server reaches production data only, never the sandbox.";
            readonly discover: "https://mcp.squareup.com/mcp";
            readonly registration: "dynamic";
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "Square";
    readonly mcp: {
        readonly url: "https://mcp.squareup.com/mcp";
        readonly auth: readonly ["oauth"];
    };
};
