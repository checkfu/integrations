declare const _default: {
    readonly format: 1;
    readonly id: "mattermost";
    readonly name: "Mattermost";
    readonly reference: {
        readonly domain: "mattermost.com";
        readonly categories: readonly ["chat"];
        readonly surfaces: {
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
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://{host}";
                readonly accepts: readonly [{
                    readonly credential: "personal_access_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }, {
                    readonly credential: "app";
                }];
                readonly actions: readonly [{
                    readonly name: "GetUser";
                    readonly request: "GET /api/v4/users/me";
                    readonly summary: "Get the signed-in user. Sensitive information is sanitized out.";
                }, {
                    readonly name: "GetTeamsForUser";
                    readonly request: "GET /api/v4/users/{user_id}/teams";
                    readonly summary: "Get a list of teams that a user is on.";
                }, {
                    readonly name: "GetChannelsForTeamForUser";
                    readonly request: "GET /api/v4/users/{user_id}/teams/{team_id}/channels";
                    readonly summary: "Get all the channels on a team for a user.";
                    readonly input: {
                        readonly include_deleted: {
                            readonly type: "boolean";
                            readonly description: "Defines if deleted channels should be returned or not.";
                        };
                        readonly last_delete_at: {
                            readonly type: "integer";
                            readonly description: "Filters the deleted channels by this time in epoch format. Does not have any effect if include_deleted is set to false.";
                        };
                    };
                }, {
                    readonly name: "GetPostsForChannel";
                    readonly request: "GET /api/v4/channels/{channel_id}/posts";
                    readonly summary: "Get a page of posts in a channel. since must not be used with before, after, page or per_page.";
                    readonly input: {
                        readonly page: {
                            readonly type: "integer";
                            readonly description: "The page to select.";
                        };
                        readonly per_page: {
                            readonly type: "integer";
                            readonly description: "The number of posts per page.";
                        };
                        readonly since: {
                            readonly type: "integer";
                            readonly description: "Provide a non-zero value in Unix time milliseconds to select posts modified after that time.";
                        };
                        readonly before: {
                            readonly type: "string";
                            readonly description: "A post id to select the posts that came before this one.";
                        };
                        readonly after: {
                            readonly type: "string";
                            readonly description: "A post id to select the posts that came after this one.";
                        };
                    };
                }, {
                    readonly name: "GetPostThread";
                    readonly request: "GET /api/v4/posts/{post_id}/thread";
                    readonly summary: "Get a post and the rest of the posts in the same thread.";
                }, {
                    readonly name: "CreatePost";
                    readonly request: "POST /api/v4/posts";
                    readonly summary: "Create a new post in a channel. To create the post as a comment on another post, provide root_id.";
                    readonly input: {
                        readonly channel_id: {
                            readonly type: "string";
                            readonly required: true;
                            readonly description: "The channel ID to post in.";
                        };
                        readonly message: {
                            readonly type: "string";
                            readonly required: true;
                            readonly description: "The message contents, can be formatted with Markdown.";
                        };
                        readonly root_id: {
                            readonly type: "string";
                            readonly description: "The post ID to comment on.";
                        };
                    };
                }];
                readonly check: {
                    readonly request: "GET /api/v4/users/me";
                    readonly account: "{username}";
                };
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
        readonly credentials: {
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
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with Mattermost";
                readonly permissions: "What the person who signs in can do in Mattermost, through the MCP server's tools. Channel, team and role permissions apply to every call. This sign-in is used on the MCP server only.";
                readonly discover: "https://{host}/plugins/mattermost-ai/mcp-server/mcp";
            };
            readonly app: {
                readonly type: "oauth";
                readonly label: "Sign in with your Mattermost OAuth 2.0 application";
                readonly permissions: "Any action the person who signs in has permission for, through the REST API. Mattermost OAuth 2.0 has no scopes. This sign-in is used on the API only.";
                readonly authorization_url: "https://{host}/oauth/authorize";
                readonly token_url: "https://{host}/oauth/access_token";
                readonly scopes: readonly [];
                readonly client: {
                    readonly setup: readonly ["A System Admin first sets Enable OAuth 2.0 Service Provider to True in System Console > Integrations > Integration Management.", "On your Mattermost server, go to Product menu > Integrations, select OAuth 2.0 Applications, then choose Add OAuth 2.0 Application.", "Leave Is Public Client set to No. Enter a Display Name, a Description and a Homepage.", "Under Callback URLs, enter: {redirect_url}", "Select Save, then copy the Client ID and Client Secret into the boxes below."];
                };
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-30";
                readonly from: readonly ["https://mattermost.com/", "https://mattermost.com/newsroom/"];
            };
            readonly settings: {
                readonly read: "2026-11-30";
                readonly from: readonly ["https://docs.mattermost.com/agents/docs/mcp_server", "https://raw.githubusercontent.com/mattermost/mattermost/master/api/v4/source/introduction.yaml"];
            };
            readonly mcp: {
                readonly read: "2026-11-30";
                readonly from: readonly ["https://docs.mattermost.com/agents/docs/mcp_server"];
            };
            readonly credentials: {
                readonly read: "2026-11-30";
                readonly from: readonly ["https://docs.mattermost.com/developers/integrate/reference/personal-access-token", "https://docs.mattermost.com/developers/integrate/reference/bot-accounts", "https://docs.mattermost.com/developers/integrate/apps/authentication/oauth2"];
            };
            readonly api: {
                readonly read: "2026-11-30";
                readonly from: readonly ["https://docs.mattermost.com/api", "https://raw.githubusercontent.com/mattermost/mattermost/master/api/v4/source/introduction.yaml", "https://raw.githubusercontent.com/mattermost/mattermost/master/api/v4/source/users.yaml", "https://raw.githubusercontent.com/mattermost/mattermost/master/api/v4/source/teams.yaml", "https://raw.githubusercontent.com/mattermost/mattermost/master/api/v4/source/channels.yaml", "https://raw.githubusercontent.com/mattermost/mattermost/master/api/v4/source/posts.yaml"];
            };
            readonly events: {
                readonly read: "2026-11-30";
                readonly from: readonly ["https://docs.mattermost.com/developers/integrate/slash-commands/custom", "https://docs.mattermost.com/developers/integrate/webhooks/outgoing", "https://raw.githubusercontent.com/mattermost/mattermost/master/api/v4/source/commands.yaml", "https://raw.githubusercontent.com/mattermost/mattermost/master/api/v4/source/definitions.yaml", "https://docs.mattermost.com/developers/integrate/reference/bot-accounts"];
            };
            readonly channel: {
                readonly read: "2026-11-30";
                readonly from: readonly ["https://docs.mattermost.com/developers/integrate/slash-commands/custom", "https://raw.githubusercontent.com/mattermost/mattermost/master/api/v4/source/posts.yaml", "https://raw.githubusercontent.com/mattermost/mattermost/master/api/v4/source/definitions.yaml"];
            };
        };
    };
};
export default _default;
