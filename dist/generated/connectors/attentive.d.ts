declare const _default: {
    readonly name: "Attentive";
    readonly mcp: {
        readonly url: "https://attentive-ui-mcp.attentivemobile.com/mcp";
        readonly registration: "dynamic";
        readonly accepts: readonly [{
            readonly credential: "mcp_login";
        }];
    };
    readonly credentials: {
        readonly mcp_login: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in to Attentive MCP";
            readonly discover: "https://attentive-ui-mcp.attentivemobile.com/mcp";
            readonly registration: "dynamic";
            readonly permissions: "Uses the vendor's default read-only business-data mode. The signed-in user's company access and enabled features govern the results. The server can switch among companies accessible to that user, and account reads can contain sensitive marketing data.";
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "Attentive";
    readonly mcp: {
        readonly url: "https://attentive-ui-mcp.attentivemobile.com/mcp";
        readonly auth: readonly ["oauth"];
    };
};
