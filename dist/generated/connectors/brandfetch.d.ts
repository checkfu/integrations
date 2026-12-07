declare const _default: {
    readonly name: "Brandfetch";
    readonly mcp: {
        readonly url: "https://mcp.brandfetch.io/mcp";
        readonly registration: "dynamic";
        readonly accepts: readonly [{
            readonly credential: "mcp_sign_in";
        }];
    };
    readonly credentials: {
        readonly mcp_sign_in: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in to Brandfetch";
            readonly discover: "https://mcp.brandfetch.io/mcp";
            readonly registration: "dynamic";
            readonly token_url: "https://developers.brandfetch.com/api/oauth/token";
            readonly permissions: "Brandfetch issues the read scope. Some tools consume credits from the selected API key, and send_feedback sends feedback to Brandfetch.";
            readonly client: {
                readonly setup: readonly ["Create an API key and public client ID in Keys and MCP if the Brandfetch workspace needs them.", "In Brandfetch's consent screen, choose the workspace's existing API key and client ID and approve access."];
            };
        };
    };
    readonly settings: readonly [{
        readonly id: "brand_domain";
        readonly label: "Brand domain";
        readonly placeholder: "brandfetch.com";
        readonly pattern: "^(?=.{1,253}$)(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\\.)+[A-Za-z](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?$";
        readonly help: "Enter one fully qualified domain, such as brandfetch.com. Use the ASCII form for an internationalized domain.";
    }];
};
export default _default;
export declare const preset: {
    readonly name: "Brandfetch";
    readonly mcp: {
        readonly url: "https://mcp.brandfetch.io/mcp";
        readonly auth: readonly ["oauth"];
    };
};
