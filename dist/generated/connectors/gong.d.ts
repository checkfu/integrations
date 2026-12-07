declare const _default: {
    readonly name: "Gong";
    readonly mcp: {
        readonly url: "https://mcp.gong.io/mcp";
        readonly registration: "dynamic";
        readonly accepts: readonly [{
            readonly credential: "sign_in";
        }];
    };
    readonly credentials: {
        readonly sign_in: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in with Gong";
            readonly permissions: "Lets the agent use the Gong MCP server as the person who signs in: find calls, read call transcripts and get AI-generated insights about accounts, deals and contacts. Gong says the server is read-only. With personal access it sees only what that person may view in Gong; with shared access it sees all the company's Gong data, through fewer tools.";
            readonly discover: "https://mcp.gong.io/mcp";
        };
    };
    readonly settings: readonly [{
        readonly id: "host";
        readonly label: "Gong API host";
        readonly placeholder: "company-17.api.gong.io";
        readonly help: "The host of your company's API base address, shown in Gong at https://app.gong.io/company/api-authentication?currentTab=MY_API_TAB (a technical administrator can open it). If the base URL is https://company-17.api.gong.io, enter company-17.api.gong.io.";
        readonly host: {
            readonly suffixes: readonly ["api.gong.io"];
        };
    }];
};
export default _default;
export declare const preset: {
    readonly name: "Gong";
    readonly mcp: {
        readonly url: "https://mcp.gong.io/mcp";
        readonly auth: readonly ["oauth"];
    };
};
