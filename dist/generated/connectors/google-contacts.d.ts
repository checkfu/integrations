declare const _default: {
    readonly name: "Google Contacts";
    readonly mcp: {
        readonly url: "https://people.googleapis.com/mcp/v1";
        readonly registration: "preregistered";
        readonly accepts: readonly [{
            readonly credential: "mcp_sign_in";
        }];
    };
    readonly credentials: {
        readonly mcp_sign_in: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in with your Google Cloud OAuth client";
            readonly discover: "https://people.googleapis.com/mcp/v1";
            readonly registration: "pre_registered";
            readonly permissions: "Request https://www.googleapis.com/auth/contacts.readonly to search the signed-in person's contacts.";
            readonly client: {
                readonly setup: readonly ["Enable People API and the People MCP server for the project.", "Create a web OAuth client and select Use this client for an AI-powered agent.", "Register this authorized redirect URI: {redirect_url}", "Select the scope https://www.googleapis.com/auth/contacts.readonly."];
            };
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "Google Contacts";
    readonly mcp: {
        readonly url: "https://people.googleapis.com/mcp/v1";
        readonly auth: readonly ["oauth"];
    };
};
