declare const _default: {
    readonly name: "Airtable";
    readonly mcp: {
        readonly url: "https://mcp.airtable.com/mcp";
        readonly registration: "client_id_document";
        readonly accepts: readonly [{
            readonly credential: "sign_in";
        }];
    };
    readonly credentials: {
        readonly sign_in: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in with Airtable";
            readonly permissions: "What the signed-in person can already do in Airtable, narrowed to the scopes they approve. Owners, Creators and Editors can read and update records; Commenters and read-only users can only read. This sign-in works on the MCP server only.";
            readonly discover: "https://mcp.airtable.com/mcp";
            readonly registration: "dynamic";
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "Airtable";
    readonly mcp: {
        readonly url: "https://mcp.airtable.com/mcp";
        readonly auth: readonly ["oauth"];
    };
};
