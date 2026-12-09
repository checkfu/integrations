declare const _default: {
    readonly format: 1;
    readonly id: "x";
    readonly name: "X";
    readonly reference: {
        readonly domain: "x.com";
        readonly categories: readonly ["social"];
        readonly surfaces: {
            readonly mcp: {
                readonly url: "https://api.x.com/mcp";
                readonly registration: "preregistered";
                readonly accepts: readonly [{
                    readonly credential: "mcp_sign_in";
                }, {
                    readonly credential: "app_bearer";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
            };
            readonly api: {
                readonly type: "openapi";
                readonly description: "https://docs.x.com/openapi.json";
                readonly document_operations: readonly ["getUsersMe"];
                readonly document_response_schemas: false;
                readonly base_url: "https://api.x.com";
                readonly accepts: readonly [{
                    readonly credential: "oauth_app";
                }];
                readonly check: {
                    readonly request: "GET /2/users/me";
                    readonly account: "{data.username}";
                };
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "webhook_secret";
                }];
                readonly requires: "An X app with OAuth 2.0 enabled, and an Account Activity subscription for the user whose events are wanted.";
                readonly setup: readonly ["Register the webhook with POST /2/webhooks, sending a JSON body with the url set to {events_url}, using the app's Bearer token.", "X sends a GET with a crc_token query value, and expects JSON holding response_token, the base64 HMAC-SHA256 of the crc_token under the client secret, prefixed with sha256=. This catalog cannot answer it yet, so see the gap on events.", "Subscribe the user to the webhook with POST /2/account_activity/webhooks/:webhook_id/subscriptions/all, which needs the user's OAuth 1.0a tokens.", "Copy the app's OAuth 2.0 client secret into the box below."];
                readonly verify: {
                    readonly type: "hmac_sha256";
                    readonly encoding: "base64";
                    readonly header: "X-Twitter-Webhooks-Signature-OAuth2";
                    readonly header_format: "sha256={signature}";
                    readonly signed_content: "{body}";
                };
                readonly type_from_key: {
                    readonly in: "body";
                    readonly keys: readonly ["tweet_create_events", "favorite_events", "follow_events", "unfollow_events", "block_events", "unblock_events", "mute_events", "unmute_events", "user_event", "direct_message_events", "direct_message_indicate_typing_events", "direct_message_mark_read_events", "tweet_delete_events"];
                };
                readonly types: readonly [{
                    readonly type: "tweet_create_events";
                    readonly summary: "Post status for Posts, Retweets, Replies, @mentions, Quote Tweets, or Retweet of Quote Tweets.";
                }, {
                    readonly type: "favorite_events";
                    readonly summary: "Like event with user and target.";
                }, {
                    readonly type: "follow_events";
                    readonly summary: "Follow event with user and target.";
                }, {
                    readonly type: "unfollow_events";
                    readonly summary: "Unfollow event with user and target.";
                }, {
                    readonly type: "block_events";
                    readonly summary: "Block event with user and target.";
                }, {
                    readonly type: "unblock_events";
                    readonly summary: "Unblock event with user and target.";
                }, {
                    readonly type: "mute_events";
                    readonly summary: "Mute event with user and target.";
                }, {
                    readonly type: "unmute_events";
                    readonly summary: "Unmute event with user and target.";
                }, {
                    readonly type: "user_event";
                    readonly summary: "Revoke events when a user removes app authorization (subscription auto-deleted).";
                }, {
                    readonly type: "direct_message_events";
                    readonly summary: "DM status for sent or received messages.";
                }, {
                    readonly type: "direct_message_indicate_typing_events";
                    readonly summary: "DM typing event with user and target.";
                }, {
                    readonly type: "direct_message_mark_read_events";
                    readonly summary: "DM read event with user and target.";
                }, {
                    readonly type: "tweet_delete_events";
                    readonly summary: "Notice of deleted Posts for compliance.";
                }];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "events";
            readonly needs: "events.handshake_computed_response";
            readonly detail: "X sends a GET with a crc_token and expects response_token, the base64 HMAC-SHA256 of it under the client secret, prefixed with sha256=. A handshake cannot compute one, so X never validates the address.";
        }, {
            readonly surface: "events";
            readonly needs: "events.subscribe_several_ways";
            readonly detail: "A webhook is registered with POST /2/webhooks, but users are then subscribed through a separate Account Activity request that needs OAuth 1.0a tokens, and the delete request was not read, so no subscribe is written.";
        }];
        readonly credentials: {
            readonly mcp_sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with your X app (MCP server)";
                readonly permissions: "What the signed-in X account can do through the tools the MCP server offers, limited to the scopes the sign-in is granted. X keeps one live grant per app and user, so signing in from a second client with the same app revokes the first client's tokens. This sign-in works on the MCP server only.";
                readonly discover: "https://api.x.com/mcp";
                readonly registration: "pre_registered";
                readonly client: {
                    readonly setup: readonly ["In the X Developer Console, create an app (or open an existing one).", "In the app's authentication settings, turn on OAuth 2.0.", "Add this callback URL: {redirect_url}", "Copy the app's OAuth 2.0 Client ID (and, for a confidential app, its Client Secret) into the boxes below."];
                };
            };
            readonly oauth_app: {
                readonly type: "oauth";
                readonly label: "Sign in with your own X app";
                readonly permissions: "Access to X as the person who signs in, limited to the scopes granted. With offline.access the pass can be renewed without asking again. This sign-in works on the API only.";
                readonly authorization_url: "https://x.com/i/oauth2/authorize";
                readonly token_url: "https://api.x.com/2/oauth2/token";
                readonly scopes: readonly ["tweet.read", "tweet.write", "tweet.moderate.write", "users.read", "users.email", "follows.read", "follows.write", "offline.access", "space.read", "mute.read", "mute.write", "like.read", "like.write", "list.read", "list.write", "block.read", "block.write", "bookmark.read", "bookmark.write", "dm.read", "dm.write", "media.write", "broadcast.read", "broadcast.write"];
                readonly client_auth: "client_secret_basic";
                readonly client: {
                    readonly setup: readonly ["In the X Developer Console, create an app (or open an existing one).", "In the app's authentication settings, turn on OAuth 2.0 and choose the app type (a confidential app gets a client secret).", "Add this callback URL: {redirect_url}", "Copy the app's OAuth 2.0 Client ID and Client Secret into the boxes below."];
                };
            };
            readonly app_bearer: {
                readonly type: "secret";
                readonly label: "App-only Bearer token";
                readonly permissions: "Read access to publicly available information on X as the app, with no user context. It cannot act as any account. On the MCP server it gives read-only access.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Bearer token";
                    readonly secret: true;
                    readonly help: "Generated for your app in the X Developer Console.";
                }];
            };
            readonly webhook_secret: {
                readonly type: "secret";
                readonly label: "App client secret (webhook signing)";
                readonly permissions: "The app's OAuth 2.0 client secret signs every webhook delivery and the CRC response. Anyone holding it can also sign in as the app, so treat it as the app's own secret. It is not the App-only Bearer token.";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "OAuth 2.0 client secret";
                    readonly secret: true;
                    readonly help: "Shown in the X Developer Console under your app's keys and tokens. The OAuth 1.0 consumer secret signs the legacy header instead.";
                }];
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://docs.x.com/overview", "https://docs.x.com/x-api/introduction.md", "https://docs.x.com/x-api/getting-started/pricing.md", "https://docs.x.com/make-your-first-request.md", "https://docs.x.com/changelog"];
            };
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://docs.x.com/fundamentals/authentication/oauth-2-0/authorization-code.md", "https://docs.x.com/tools/mcp.md", "https://docs.x.com/fundamentals/authentication/overview.md"];
            };
            readonly mcp: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://docs.x.com/tools/mcp.md"];
            };
            readonly api: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://docs.x.com/openapi.json", "https://docs.x.com/x-api/users/get-my-user", "https://docs.x.com/x-api/users/get-my-user.md", "https://docs.x.com/x-api/webhooks/create-webhook.md"];
            };
            readonly events: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://docs.x.com/x-api/webhooks/introduction.md", "https://docs.x.com/x-api/webhooks/quickstart.md", "https://docs.x.com/x-api/account-activity/introduction.md"];
            };
        };
    };
};
export default _default;
