declare const _default: {
    readonly name: "Mixpanel";
    readonly mcp: {
        readonly url: "https://{region.mcp}/mcp";
        readonly accepts: readonly [{
            readonly credential: "sign_in";
        }];
    };
    readonly credentials: {
        readonly sign_in: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in with Mixpanel";
            readonly permissions: "What the signed-in person can see and do in Mixpanel through the MCP server. Users sign in through a browser with their Mixpanel credentials.";
            readonly discover: "https://{region.mcp}/mcp";
        };
    };
    readonly settings: readonly [{
        readonly id: "region";
        readonly label: "Region";
        readonly choices: readonly [{
            readonly value: "us";
            readonly label: "US";
            readonly hosts: {
                readonly mcp: "mcp.mixpanel.com";
            };
        }, {
            readonly value: "eu";
            readonly label: "EU";
            readonly hosts: {
                readonly mcp: "mcp-eu.mixpanel.com";
            };
        }, {
            readonly value: "in";
            readonly label: "IN";
            readonly hosts: {
                readonly mcp: "mcp-in.mixpanel.com";
            };
        }];
    }];
};
export default _default;
export declare const preset: {
    readonly name: "Mixpanel";
    readonly mcp: {
        readonly url: "https://{region.mcp}/mcp";
        readonly auth: readonly ["oauth"];
    };
};
