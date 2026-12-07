declare const _default: {
    readonly format: 1;
    readonly id: "jotform";
    readonly name: "Jotform";
    readonly reference: {
        readonly domain: "jotform.com";
        readonly categories: readonly ["forms"];
        readonly surfaces: {
            readonly mcp: {
                readonly url: "https://mcp.jotform.com";
                readonly registration: "dynamic";
                readonly accepts: readonly [{
                    readonly credential: "sign_in";
                }];
            };
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with Jotform";
                readonly permissions: "What you approve on Jotform's consent screen: access to your forms and submissions for the assistant you connect, governed by scopes. Protected health information is reachable only on a HIPAA-enabled plan, and only when the scopes granted include it. You can review or end each connection in your account under Connected Apps, Jotform MCP, Clients.";
                readonly discover: "https://mcp.jotform.com";
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://www.jotform.com", "https://www.jotform.com/resources/", "https://www.jotform.com/terms/", "https://www.jotform.com/developers/", "https://www.jotform.com/help/", "https://api.jotform.com/docs/", "https://status.jotform.com/", "https://www.jotform.com/pricing/", "https://www.jotform.com/contact/"];
            };
            readonly mcp: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://www.jotform.com/developers/mcp/?format=md", "https://api.jotform.com/mcp/documentation/servers/default"];
            };
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://www.jotform.com/developers/mcp/?format=md"];
            };
            readonly events: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://api.jotform.com/docs/", "https://www.jotform.com/help/245-how-to-send-submission-data-via-a-webhook/"];
            };
        };
    };
};
export default _default;
