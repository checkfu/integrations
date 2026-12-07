declare const _default: {
    readonly name: "Todoist";
    readonly mcp: {
        readonly url: "https://ai.todoist.net/mcp";
        readonly registration: "client_id_document";
        readonly accepts: readonly [{
            readonly credential: "sign_in";
        }];
    };
    readonly credentials: {
        readonly sign_in: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in with Todoist";
            readonly permissions: "What the signed-in person can see and do in Todoist, through any tool the MCP server offers. This sign-in works on the MCP server only, not on the API.";
            readonly discover: "https://ai.todoist.net/mcp";
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "Todoist";
    readonly mcp: {
        readonly url: "https://ai.todoist.net/mcp";
        readonly auth: readonly ["oauth"];
    };
};
