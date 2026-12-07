declare const _default: {
    readonly name: "NocoDB";
    readonly mcp: {
        readonly url: "https://app.nocodb.com/mcp";
        readonly registration: "dynamic";
        readonly accepts: readonly [{
            readonly credential: "mcp_login";
        }];
    };
    readonly credentials: {
        readonly mcp_login: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in to NocoDB MCP";
            readonly discover: "https://app.nocodb.com/mcp";
            readonly registration: "dynamic";
            readonly permissions: "On the authorization screen, restrict access to the intended projects and select only the needed read tools.";
        };
    };
    readonly settings: readonly [{
        readonly id: "base_id";
        readonly label: "NocoDB base ID";
        readonly placeholder: "pfixture";
        readonly pattern: "^p_?[A-Za-z0-9]{1,63}$";
        readonly help: "Copy the base ID starting with p from the table URL.";
    }, {
        readonly id: "table_id";
        readonly label: "NocoDB table ID";
        readonly placeholder: "mfixture";
        readonly pattern: "^m[A-Za-z0-9]{1,63}$";
        readonly help: "Copy the table ID starting with m from the table URL.";
    }];
};
export default _default;
export declare const preset: {
    readonly name: "NocoDB";
    readonly mcp: {
        readonly url: "https://app.nocodb.com/mcp";
        readonly auth: readonly ["oauth"];
    };
};
