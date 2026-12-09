declare const _default: {
    readonly name: "SignNow";
    readonly mcp: {
        readonly url: "https://mcp-server.signnow.com/mcp";
        readonly registration: "client_id_document";
        readonly accepts: readonly [{
            readonly credential: "mcp_sign_in";
        }];
    };
    readonly credentials: {
        readonly mcp_sign_in: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in to SignNow MCP";
            readonly permissions: "The hosted tools act within the authorized SignNow account and include reading documents and sending invites. Review the consent before connecting.";
            readonly discover: "https://mcp-server.signnow.com/mcp";
            readonly registration: "client_id_document";
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "SignNow";
    readonly mcp: {
        readonly url: "https://mcp-server.signnow.com/mcp";
        readonly auth: readonly ["oauth"];
    };
};
