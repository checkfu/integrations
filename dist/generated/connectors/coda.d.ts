declare const _default: {
    readonly name: "Coda";
    readonly mcp: {
        readonly url: "https://docs.superhuman.com/apis/mcp";
        readonly registration: "dynamic";
        readonly accepts: readonly [{
            readonly credential: "token";
            readonly send: {
                readonly header: "Authorization";
                readonly value: "Bearer {token}";
            };
        }];
    };
    readonly credentials: {
        readonly token: {
            readonly type: "secret";
            readonly label: "Personal access token";
            readonly permissions: "Acts as the account the token was made for, with the access the token was given (the help page says to select the MCP option when generating it).";
            readonly fields: readonly [{
                readonly id: "token";
                readonly label: "Personal access token";
                readonly secret: true;
                readonly help: "Generate it from your Superhuman Docs account page with the MCP option selected.";
            }];
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "Coda";
    readonly mcp: {
        readonly url: "https://docs.superhuman.com/apis/mcp";
        readonly auth: readonly ["bearer"];
    };
};
