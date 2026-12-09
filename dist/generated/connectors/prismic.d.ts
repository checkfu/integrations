declare const _default: {
    readonly name: "Prismic";
    readonly mcp: {
        readonly url: "https://mcp.prismic.io/mcp";
        readonly registration: "dynamic";
        readonly accepts: readonly [{
            readonly credential: "sign_in";
        }, {
            readonly credential: "machine_token";
            readonly send: {
                readonly header: "Authorization";
                readonly value: "Bearer {token}";
            };
        }];
    };
    readonly credentials: {
        readonly sign_in: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in to Prismic";
            readonly permissions: "Access follows the signed-in user's repository memberships and roles.";
            readonly discover: "https://mcp.prismic.io/mcp";
            readonly registration: "dynamic";
        };
        readonly machine_token: {
            readonly type: "secret";
            readonly label: "Prismic machine user token";
            readonly permissions: "Access follows the machine user's role in the repository for which support has been enabled.";
            readonly fields: readonly [{
                readonly id: "token";
                readonly label: "Machine user token";
                readonly secret: true;
                readonly help: "Have a repository administrator enable non-interactive access and create a machine user token.";
            }];
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "Prismic";
    readonly mcp: {
        readonly url: "https://mcp.prismic.io/mcp";
        readonly auth: readonly ["bearer", "oauth"];
    };
};
