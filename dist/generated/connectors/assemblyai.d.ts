declare const _default: {
    readonly name: "AssemblyAI";
    readonly mcp: {
        readonly url: "https://mcp.assemblyai.com/mcp";
        readonly registration: "dynamic";
        readonly accepts: readonly [{
            readonly credential: "mcp_login";
        }, {
            readonly credential: "api_key";
            readonly send: {
                readonly header: "Authorization";
                readonly value: "Bearer {token}";
            };
        }];
    };
    readonly credentials: {
        readonly mcp_login: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in to AssemblyAI MCP";
            readonly discover: "https://mcp.assemblyai.com/mcp";
            readonly registration: "dynamic";
            readonly permissions: "Sign in to an AssemblyAI account and approve the app. Calls can read transcripts, submit paid processing or delete transcripts under the account's permissions.";
        };
        readonly api_key: {
            readonly type: "secret";
            readonly label: "AssemblyAI API key";
            readonly permissions: "Use a key from the intended AssemblyAI project. Hosted MCP can read full transcripts, submit paid processing and delete transcripts. Tools should be allowed for each task.";
            readonly fields: readonly [{
                readonly id: "token";
                readonly label: "API key";
                readonly secret: true;
                readonly help: "Copy a key for the intended project from the AssemblyAI dashboard.";
            }];
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "AssemblyAI";
    readonly mcp: {
        readonly url: "https://mcp.assemblyai.com/mcp";
        readonly auth: readonly ["bearer", "oauth"];
    };
};
