declare const _default: {
    readonly format: 1;
    readonly id: "coda";
    readonly name: "Coda";
    readonly reference: {
        readonly domain: "coda.io";
        readonly categories: readonly ["documents"];
        readonly surfaces: {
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
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://coda.io/", "https://help.coda.io/", "https://status.coda.io/"];
            };
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://help.superhuman.com/hc/en-us/articles/46210076980365-Connect-to-the-Coda-MCP"];
            };
            readonly mcp: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://help.superhuman.com/hc/en-us/articles/46210076980365-Connect-to-the-Coda-MCP"];
            };
        };
    };
};
export default _default;
