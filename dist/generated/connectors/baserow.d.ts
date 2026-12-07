declare const _default: {
    readonly name: "Baserow";
    readonly mcp: {
        readonly url: "https://api.baserow.io/mcp";
        readonly registration: "client_id_document";
        readonly accepts: readonly [{
            readonly credential: "mcp_login";
        }];
    };
    readonly credentials: {
        readonly mcp_login: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in to Baserow MCP";
            readonly discover: "https://api.baserow.io/mcp";
            readonly registration: "client_id_document";
            readonly permissions: "Choose one workspace and grant only the needed tools. The documented direct integrations select read tools by default.";
        };
    };
    readonly settings: readonly [{
        readonly id: "table_id";
        readonly label: "Baserow table ID";
        readonly placeholder: "12345";
        readonly pattern: "^[1-9][0-9]{0,18}$";
        readonly help: "Enter the table ID shown in the table URL or API documentation.";
    }];
};
export default _default;
export declare const preset: {
    readonly name: "Baserow";
    readonly mcp: {
        readonly url: "https://api.baserow.io/mcp";
        readonly auth: readonly ["oauth"];
    };
};
