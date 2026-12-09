declare const _default: {
    readonly name: "Teamwork";
    readonly mcp: {
        readonly url: "https://mcp.ai.teamwork.com/project-manager";
        readonly registration: "dynamic";
        readonly accepts: readonly [{
            readonly credential: "sign_in";
        }];
    };
    readonly credentials: {
        readonly sign_in: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in to Teamwork Project Manager";
            readonly permissions: "Acts as the signed-in user on Projects. Review the requested permissions before connecting.";
            readonly discover: "https://mcp.ai.teamwork.com/project-manager";
            readonly registration: "dynamic";
        };
    };
    readonly settings: readonly [{
        readonly id: "host";
        readonly label: "Teamwork site hostname";
        readonly placeholder: "example.teamwork.com";
        readonly host: {
            readonly suffixes: readonly ["teamwork.com"];
        };
        readonly help: "Use the Teamwork hostname of the site that authorized the REST token.";
    }];
};
export default _default;
export declare const preset: {
    readonly name: "Teamwork";
    readonly mcp: {
        readonly url: "https://mcp.ai.teamwork.com/project-manager";
        readonly auth: readonly ["oauth"];
    };
};
