declare const _default: {
    readonly name: "Google Cloud Pub/Sub";
    readonly mcp: {
        readonly url: "https://pubsub.googleapis.com/mcp";
        readonly registration: "preregistered";
        readonly accepts: readonly [{
            readonly credential: "sign_in";
        }];
    };
    readonly credentials: {
        readonly sign_in: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in with your own Google OAuth client";
            readonly permissions: "Allows tool calls with mcp.tools.call. Pub/Sub IAM permissions determine which calls can read or change topics, subscriptions and snapshots, or publish messages.";
            readonly discover: "https://pubsub.googleapis.com/mcp";
            readonly registration: "pre_registered";
            readonly client: {
                readonly setup: readonly ["Enable the Pub/Sub API in the project. Ask its administrator for MCP Tool User and only the Pub/Sub IAM permissions needed for the intended operations.", "Create a Web application OAuth client in Google Auth Platform and configure consent for the Google account and Pub/Sub scope.", "Register this authorized redirect URI: {redirect_url}", "Copy the client ID and client secret into the boxes below."];
            };
        };
    };
    readonly settings: readonly [{
        readonly id: "project";
        readonly label: "Google Cloud project identifier";
        readonly pattern: "^(?:[a-z][a-z0-9-]{4,28}[a-z0-9]|[0-9]{6,30})$";
        readonly placeholder: "example-project";
    }, {
        readonly id: "topic";
        readonly label: "Topic ID";
        readonly pattern: "^(?!goog)[A-Za-z][A-Za-z0-9._~+-]{2,254}$";
        readonly placeholder: "example-topic";
        readonly help: "Enter one topic ID without the project or path prefix. This setup uses IDs without literal percent signs.";
    }];
};
export default _default;
export declare const preset: {
    readonly name: "Google Cloud Pub/Sub";
    readonly mcp: {
        readonly url: "https://pubsub.googleapis.com/mcp";
        readonly auth: readonly ["oauth"];
    };
};
