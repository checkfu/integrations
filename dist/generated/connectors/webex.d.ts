declare const _default: {
    readonly name: "Webex";
    readonly mcp: {
        readonly url: "https://mcp.webexapis.com/mcp/webex-messaging";
        readonly registration: "preregistered";
        readonly accepts: readonly [{
            readonly credential: "mcp_login";
        }];
    };
    readonly credentials: {
        readonly mcp_login: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in to Webex Messaging MCP";
            readonly permissions: "An organization administrator must enable the server in Control Hub. OAuth clients register spark:mcp and the required tool scopes up front. Messaging advertises read and write scopes for messages, rooms, memberships, and webhooks.";
            readonly discover: "https://mcp.webexapis.com/mcp/webex-messaging";
            readonly registration: "preregistered";
            readonly client: {
                readonly setup: readonly ["Register a Webex integration with your callback, spark:mcp, and the scopes needed for the selected tools. Enable the Messaging MCP server before connecting."];
            };
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "Webex";
    readonly mcp: {
        readonly url: "https://mcp.webexapis.com/mcp/webex-messaging";
        readonly auth: readonly ["oauth"];
    };
};
