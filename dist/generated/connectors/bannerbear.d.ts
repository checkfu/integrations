declare const _default: {
    readonly name: "Bannerbear";
    readonly mcp: {
        readonly url: "https://mcp.bannerbear.com/";
        readonly registration: "dynamic";
        readonly accepts: readonly [{
            readonly credential: "mcp_sign_in";
        }];
    };
    readonly credentials: {
        readonly mcp_sign_in: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in to Bannerbear";
            readonly permissions: "The default hosted profile includes tools to manage templates, publications, generation, and workflows. Review the requested access before connecting.";
            readonly discover: "https://mcp.bannerbear.com/";
            readonly registration: "dynamic";
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "Bannerbear";
    readonly mcp: {
        readonly url: "https://mcp.bannerbear.com/";
        readonly auth: readonly ["oauth"];
    };
};
