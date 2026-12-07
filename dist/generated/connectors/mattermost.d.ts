declare const _default: {
    readonly name: "Mattermost";
    readonly mcp: {
        readonly url: "https://{host}/plugins/mattermost-ai/mcp-server/mcp";
        readonly accepts: readonly [{
            readonly credential: "sign_in";
        }, {
            readonly credential: "personal_access_token";
            readonly send: {
                readonly header: "Authorization";
                readonly value: "Bearer {token}";
            };
        }];
    };
    readonly credentials: {
        readonly sign_in: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in with Mattermost";
            readonly permissions: "What the person who signs in can do in Mattermost, through the MCP server's tools. Channel, team and role permissions apply to every call. This sign-in is used on the MCP server only.";
            readonly discover: "https://{host}/plugins/mattermost-ai/mcp-server/mcp";
        };
        readonly personal_access_token: {
            readonly type: "secret";
            readonly label: "Personal access token";
            readonly permissions: "Everything the Mattermost account it belongs to can do through the REST API and the MCP server, until it is revoked. A token made for a System Admin account has System Admin privileges.";
            readonly fields: readonly [{
                readonly id: "token";
                readonly label: "Personal access token";
                readonly secret: true;
                readonly help: "A System Admin first enables personal access tokens in System Console > Integrations > Integration Management; by default only System Admins may create them. Sign in as the account the agent should act as, go to Profile > Security > Personal Access Tokens, select Create Token, enter a description and select Save. Copy the token now: Mattermost does not show it again. A bot account's access token, copied when the bot is created under Integrations > Bot Accounts, works the same way.";
            }];
        };
    };
    readonly settings: readonly [{
        readonly id: "host";
        readonly label: "Mattermost host";
        readonly placeholder: "chat.example.com";
        readonly help: "The host name of your Mattermost server's Site URL, without https:// and without a path.";
        readonly host: {
            readonly owner_named: true;
        };
    }];
};
export default _default;
export declare const preset: {
    readonly name: "Mattermost";
    readonly mcp: {
        readonly url: "https://{host}/plugins/mattermost-ai/mcp-server/mcp";
        readonly auth: readonly ["bearer", "oauth"];
    };
};
