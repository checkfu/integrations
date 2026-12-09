declare const _default: {
    readonly name: "Strapi";
    readonly mcp: {
        readonly url: "https://strapi-docs.mcp.kapa.ai/";
        readonly registration: "dynamic";
        readonly accepts: readonly [{
            readonly credential: "docs_sign_in";
        }];
    };
    readonly credentials: {
        readonly docs_sign_in: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in to Strapi Docs MCP";
            readonly permissions: "Grants access to the hosted documentation search and carries no permission to your Strapi instance.";
            readonly discover: "https://strapi-docs.mcp.kapa.ai/";
            readonly registration: "dynamic";
        };
    };
    readonly settings: readonly [{
        readonly id: "host";
        readonly label: "Strapi instance host";
        readonly placeholder: "cms.example.com";
        readonly help: "Enter the public hostname of your Strapi installation.";
        readonly host: {
            readonly owner_named: true;
        };
    }];
};
export default _default;
export declare const preset: {
    readonly name: "Strapi";
    readonly mcp: {
        readonly url: "https://strapi-docs.mcp.kapa.ai/";
        readonly auth: readonly ["oauth"];
    };
};
