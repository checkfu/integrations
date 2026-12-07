declare const _default: {
    readonly name: "Supabase";
    readonly mcp: {
        readonly url: "https://mcp.supabase.com/mcp";
        readonly registration: "dynamic";
        readonly accepts: readonly [{
            readonly credential: "sign_in";
        }, {
            readonly credential: "access_token";
            readonly send: {
                readonly header: "Authorization";
                readonly value: "Bearer {token}";
            };
        }];
    };
    readonly credentials: {
        readonly sign_in: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in with Supabase";
            readonly permissions: "What the signed-in person can see and do in the Supabase organization they choose when they authorize, through the MCP tools. This sign-in works on the MCP server only.";
            readonly discover: "https://mcp.supabase.com/mcp";
            readonly registration: "dynamic";
        };
        readonly access_token: {
            readonly type: "secret";
            readonly label: "Personal access token";
            readonly permissions: "Everything the token's owner can do through the Supabase Management API and the MCP server, unless the token was created with narrower access.";
            readonly fields: readonly [{
                readonly id: "token";
                readonly label: "Personal access token";
                readonly secret: true;
                readonly placeholder: "sbp_...";
                readonly help: "Create one on the access tokens page of the Supabase dashboard.";
            }];
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "Supabase";
    readonly mcp: {
        readonly url: "https://mcp.supabase.com/mcp";
        readonly auth: readonly ["bearer", "oauth"];
    };
};
