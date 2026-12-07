declare const _default: {
    readonly name: "Cal.com";
    readonly mcp: {
        readonly url: "https://mcp.cal.com/mcp";
        readonly registration: "client_id_document";
        readonly accepts: readonly [{
            readonly credential: "sign_in";
        }];
    };
    readonly credentials: {
        readonly sign_in: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in with Cal.com";
            readonly permissions: "What the signed-in person grants on Cal.com's consent screen, which the MCP page says also asks for team, organization and contact scopes. This sign-in works on the MCP server only.";
            readonly discover: "https://mcp.cal.com/mcp";
            readonly registration: "dynamic";
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "Cal.com";
    readonly mcp: {
        readonly url: "https://mcp.cal.com/mcp";
        readonly auth: readonly ["oauth"];
    };
};
