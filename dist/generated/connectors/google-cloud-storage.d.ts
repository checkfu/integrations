declare const _default: {
    readonly name: "Google Cloud Storage";
    readonly mcp: {
        readonly url: "https://storage.googleapis.com/storage/mcp";
        readonly registration: "preregistered";
        readonly accepts: readonly [{
            readonly credential: "mcp_login";
        }];
    };
    readonly credentials: {
        readonly mcp_login: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in to Cloud Storage MCP";
            readonly discover: "https://storage.googleapis.com/storage/mcp";
            readonly registration: "preregistered";
            readonly permissions: "Requires the Cloud Storage API, roles/mcp.toolUser in the Google Cloud project, and the permissions for the chosen operation. Review the consent scope and use an identity with only the intended operation permissions.";
            readonly client: {
                readonly setup: readonly ["Create a Google OAuth client for the MCP host.", "Register the MCP host callback in that client: {redirect_url}"];
            };
        };
    };
    readonly settings: readonly [{
        readonly id: "bucket";
        readonly label: "Cloud Storage bucket name";
        readonly pattern: "^(?=[a-z0-9])(?=.{3,222}$)(?:[a-z0-9_-]{1,63}\\.)*[a-z0-9_-]{0,62}[a-z0-9]$";
        readonly help: "Enter the bucket name shown in the Cloud Storage console, without gs:// or an object path.";
    }];
};
export default _default;
export declare const preset: {
    readonly name: "Google Cloud Storage";
    readonly mcp: {
        readonly url: "https://storage.googleapis.com/storage/mcp";
        readonly auth: readonly ["oauth"];
    };
};
