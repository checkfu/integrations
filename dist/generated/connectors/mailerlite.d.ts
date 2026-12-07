declare const _default: {
    readonly name: "MailerLite";
    readonly mcp: {
        readonly url: "https://mcp.mailerlite.com/mcp";
        readonly registration: "dynamic";
        readonly accepts: readonly [{
            readonly credential: "mcp_sign_in";
        }];
    };
    readonly credentials: {
        readonly mcp_sign_in: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in to MailerLite";
            readonly permissions: "Authorizes the MCP client to read and manage MailerLite account data, including subscribers, campaigns, and groups. Available operations depend on account access.";
            readonly discover: "https://mcp.mailerlite.com/mcp";
            readonly registration: "dynamic";
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "MailerLite";
    readonly mcp: {
        readonly url: "https://mcp.mailerlite.com/mcp";
        readonly auth: readonly ["oauth"];
    };
};
