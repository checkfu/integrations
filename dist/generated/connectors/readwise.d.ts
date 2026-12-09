declare const _default: {
    readonly name: "Readwise";
    readonly mcp: {
        readonly url: "https://mcp2.readwise.io/mcp";
        readonly registration: "dynamic";
        readonly accepts: readonly [{
            readonly credential: "sign_in";
        }];
    };
    readonly credentials: {
        readonly sign_in: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in to Readwise";
            readonly permissions: "Choose the access granted to your Readwise library and Reader documents during consent.";
            readonly discover: "https://mcp2.readwise.io/mcp";
            readonly registration: "dynamic";
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "Readwise";
    readonly mcp: {
        readonly url: "https://mcp2.readwise.io/mcp";
        readonly auth: readonly ["oauth"];
    };
};
