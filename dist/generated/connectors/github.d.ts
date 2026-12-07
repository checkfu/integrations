declare const _default: {
    readonly name: "GitHub";
    readonly mcp: {
        readonly url: "https://api.githubcopilot.com/mcp/";
        readonly registration: "preregistered";
        readonly accepts: readonly [{
            readonly credential: "token";
            readonly send: {
                readonly header: "Authorization";
                readonly value: "Bearer {token}";
            };
        }, {
            readonly credential: "app";
        }];
    };
    readonly credentials: {
        readonly token: {
            readonly type: "secret";
            readonly label: "Personal access token";
            readonly permissions: "Chosen when the token is created. A fine-grained token lists the repositories it can reach and read or write access for each area.";
            readonly fields: readonly [{
                readonly id: "token";
                readonly label: "Personal access token";
                readonly secret: true;
                readonly placeholder: "github_pat_...";
                readonly help: "Create a fine-grained token at github.com/settings/personal-access-tokens.";
            }];
        };
        readonly app: {
            readonly type: "oauth";
            readonly label: "Sign in with your GitHub App";
            readonly permissions: "Set on the GitHub App itself, not requested at sign-in. The person signing in can only grant what both they and the app are allowed to do.";
            readonly authorization_url: "https://github.com/login/oauth/authorize";
            readonly token_url: "https://github.com/login/oauth/access_token";
            readonly scopes: readonly [];
            readonly client: {
                readonly setup: readonly ["Register a GitHub App at github.com/settings/apps/new.", "Set its callback URL to: {redirect_url}", "Choose the repository and account permissions the agent should have.", "Generate a client secret, then copy the client ID and secret into the boxes below."];
            };
            readonly refresh: {
                readonly rotates: true;
            };
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "GitHub";
    readonly mcp: {
        readonly url: "https://api.githubcopilot.com/mcp/";
        readonly auth: readonly ["bearer"];
    };
};
