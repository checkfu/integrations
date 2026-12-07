declare const _default: {
    readonly name: "Checkr";
    readonly mcp: {
        readonly url: "https://mcp.checkr.com/customer/";
        readonly registration: "client_id_document";
        readonly accepts: readonly [{
            readonly credential: "sign_in";
        }];
    };
    readonly credentials: {
        readonly sign_in: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in with Checkr";
            readonly permissions: "What the signed-in person can see through the Customer MCP server: report and candidate details with full SSN, date of birth, address and record-level detail redacted.";
            readonly discover: "https://mcp.checkr.com/customer/";
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "Checkr";
    readonly mcp: {
        readonly url: "https://mcp.checkr.com/customer/";
        readonly auth: readonly ["oauth"];
    };
};
