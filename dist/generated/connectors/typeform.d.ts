declare const _default: {
    readonly name: "Typeform";
    readonly mcp: {
        readonly url: "https://api.typeform.com/mcp";
        readonly registration: "client_id_document";
        readonly accepts: readonly [{
            readonly credential: "sign_in";
        }];
    };
    readonly credentials: {
        readonly sign_in: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in with Typeform";
            readonly permissions: "What the signed-in person can see and do in their Typeform accounts through the MCP tools: forms, pages, themes, response insights, automations and contacts. Typeform says the person cannot choose scopes and must grant all of them. This sign-in works on the MCP server only.";
            readonly discover: "https://api.typeform.com/mcp";
            readonly registration: "metadata_document";
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "Typeform";
    readonly mcp: {
        readonly url: "https://api.typeform.com/mcp";
        readonly auth: readonly ["oauth"];
    };
};
