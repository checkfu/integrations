declare const _default: {
    readonly name: "UptimeRobot";
    readonly mcp: {
        readonly url: "https://mcp.uptimerobot.com/mcp";
        readonly registration: "dynamic";
        readonly accepts: readonly [{
            readonly credential: "mcp_sign_in";
        }, {
            readonly credential: "read_key";
            readonly send: {
                readonly header: "Authorization";
                readonly value: "Bearer {token}";
            };
        }];
    };
    readonly credentials: {
        readonly mcp_sign_in: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in to UptimeRobot MCP";
            readonly discover: "https://mcp.uptimerobot.com/mcp";
            readonly registration: "dynamic";
            readonly permissions: "Select mcp:read for monitoring queries.";
            readonly client: {
                readonly setup: readonly ["Select mcp:read to limit the connection to read access."];
            };
        };
        readonly read_key: {
            readonly type: "secret";
            readonly label: "UptimeRobot read-only API key";
            readonly permissions: "Read the account's monitoring status.";
            readonly fields: readonly [{
                readonly id: "token";
                readonly label: "Read-only API key";
                readonly secret: true;
            }];
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "UptimeRobot";
    readonly mcp: {
        readonly url: "https://mcp.uptimerobot.com/mcp";
        readonly auth: readonly ["bearer", "oauth"];
    };
};
