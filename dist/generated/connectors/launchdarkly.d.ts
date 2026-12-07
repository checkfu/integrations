declare const _default: {
    readonly name: "LaunchDarkly";
    readonly mcp: {
        readonly url: "https://mcp.launchdarkly.com/mcp";
        readonly registration: "client_id_document";
        readonly accepts: readonly [{
            readonly credential: "sign_in";
        }];
    };
    readonly credentials: {
        readonly sign_in: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in with LaunchDarkly";
            readonly permissions: "Acts in your LaunchDarkly account as you, through the hosted MCP server, with whatever your member role allows. LaunchDarkly says the toolsets and writes options only narrow which tools your AI client sees and do not limit what the connection can do; use a limited member role for that. The pass lasts two hours and is renewed for you; you re-authorize every 90 days. It works on the MCP server only.";
            readonly discover: "https://mcp.launchdarkly.com/mcp";
        };
    };
    readonly settings: readonly [{
        readonly id: "host";
        readonly label: "LaunchDarkly instance";
        readonly placeholder: "app.launchdarkly.com";
        readonly help: "The host of your LaunchDarkly instance, which is the base URI of its REST API; app.launchdarkly.com for the commercial instance, app.eu.launchdarkly.com for the EU instance or app.launchdarkly.us for the federal instance. The hosted MCP server is not available on the EU and federal instances.";
        readonly host: {
            readonly suffixes: readonly ["app.launchdarkly.com", "app.eu.launchdarkly.com", "app.launchdarkly.us"];
        };
    }];
};
export default _default;
export declare const preset: {
    readonly name: "LaunchDarkly";
    readonly mcp: {
        readonly url: "https://mcp.launchdarkly.com/mcp";
        readonly auth: readonly ["oauth"];
    };
};
