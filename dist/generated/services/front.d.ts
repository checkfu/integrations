declare const _default: {
    readonly format: 1;
    readonly id: "front";
    readonly name: "Front";
    readonly reference: {
        readonly domain: "frontapp.com";
        readonly categories: readonly ["customer-support"];
        readonly surfaces: {
            readonly mcp: {
                readonly url: "https://mcp.frontapp.com/mcp";
                readonly registration: "preregistered";
                readonly accepts: readonly [{
                    readonly credential: "mcp_oauth";
                }];
            };
            readonly api: {
                readonly type: "openapi";
                readonly description: "https://raw.githubusercontent.com/frontapp/front-api-specs/main/core-api/core-api.json";
                readonly document_operations: readonly ["api_token_details"];
                readonly base_url: "https://api2.frontapp.com";
                readonly accepts: readonly [{
                    readonly credential: "api_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }, {
                    readonly credential: "api_oauth";
                }];
                readonly check: {
                    readonly request: "GET /me";
                    readonly name: "name";
                };
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "webhook_key";
                }];
                readonly requires: "A company admin, who creates an app in Front's Developers area and adds the Webhook feature to it.";
                readonly setup: readonly ["In Front, open Settings, then Company, then Developers, and create an app (or open yours).", "On the Features tab choose Add feature, then Webhook.", "Set the Webhook URL to {events_url}. Front sends a validation request when it is saved, and the change cannot be saved if the validation fails.", "Select the events to subscribe to and save.", "Copy the webhook's token into the box below."];
                readonly handshake: {
                    readonly when: {
                        readonly values: {
                            readonly "{body.type}": "sync";
                        };
                    };
                    readonly verify: true;
                    readonly respond: {
                        readonly status: 200;
                        readonly headers: {
                            readonly "Content-Type": "application/json";
                        };
                        readonly body: "{\"challenge\":\"{header.x-front-challenge}\"}";
                    };
                };
                readonly verify: {
                    readonly type: "hmac_sha256";
                    readonly encoding: "base64";
                    readonly header: "x-front-signature";
                    readonly header_format: "{signature}";
                    readonly signed_content: "{header.x-front-request-timestamp}:{body}";
                };
                readonly event_type: "{body.type}";
                readonly by_hand: true;
                readonly types: readonly [{
                    readonly type: "inbound_received";
                    readonly summary: "Inbound messages.";
                }, {
                    readonly type: "conversation_moved";
                    readonly summary: "Conversation moved.";
                }, {
                    readonly type: "outbound_sent";
                    readonly summary: "Outbound messages.";
                }, {
                    readonly type: "message_delivery_failed";
                    readonly summary: "Message delivery failed.";
                }, {
                    readonly type: "conversation_archived";
                    readonly summary: "Conversation archived.";
                }, {
                    readonly type: "conversation_reopened";
                    readonly summary: "Conversation reopened.";
                }, {
                    readonly type: "conversation_deleted";
                    readonly summary: "Conversation deleted.";
                }, {
                    readonly type: "conversation_restored";
                    readonly summary: "Conversation restored.";
                }, {
                    readonly type: "conversation_snoozed";
                    readonly summary: "Conversation snoozed.";
                }, {
                    readonly type: "conversation_snooze_expired";
                    readonly summary: "Snooze expired.";
                }, {
                    readonly type: "new_comment_added";
                    readonly summary: "Comment added.";
                }, {
                    readonly type: "assignee_changed";
                    readonly summary: "Assignee changed.";
                }, {
                    readonly type: "tag_added";
                    readonly summary: "Tag added.";
                }, {
                    readonly type: "tag_removed";
                    readonly summary: "Tag removed.";
                }, {
                    readonly type: "link_added";
                    readonly summary: "Link added.";
                }, {
                    readonly type: "link_removed";
                    readonly summary: "Link removed.";
                }];
            };
        };
        readonly credentials: {
            readonly api_token: {
                readonly type: "secret";
                readonly label: "Front API token";
                readonly permissions: "What the token's scopes allow on Front's Core API, at company level and not for one teammate: features, namespaces (global, shared, private) and permissions (read, write, delete, send) chosen when the token was created. Does not work on the MCP server.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API token";
                    readonly secret: true;
                    readonly help: "In Front, open Settings, then Developers, then the API Tokens tab, and create an API token. Only an admin can. Copy it at once, it is not shown again.";
                }];
            };
            readonly api_oauth: {
                readonly type: "oauth";
                readonly label: "Sign in with Front, using your own Front app";
                readonly permissions: "What the app's OAuth feature was set up to allow on Front's Core API (its features, namespaces and permissions), for the Front company of the admin who authorizes it. Access tokens last 60 minutes; refresh tokens six months.";
                readonly authorization_url: "https://app.frontapp.com/oauth/authorize";
                readonly token_url: "https://app.frontapp.com/oauth/token";
                readonly client_auth: "client_secret_basic";
                readonly scopes: readonly [];
                readonly refresh: {
                    readonly default_lifetime_seconds: 3600;
                };
                readonly client: {
                    readonly setup: readonly ["In Front, open Settings, then Company, then Developers, and choose Create app (company admins only).", "On the app's Features tab choose Add feature, then OAuth, then Enable OAuth.", "Under Add Redirect URL, add this address: {redirect_url}", "Choose the features, namespaces and permissions the token needs, then save.", "Copy the client ID and client secret into the boxes below."];
                };
            };
            readonly mcp_oauth: {
                readonly type: "oauth";
                readonly label: "Sign in with Front, using your own Front app (MCP server)";
                readonly permissions: "What the signed-in teammate's Front role allows, limited by the read, write and send scopes of the app. This sign-in works on the MCP server only.";
                readonly authorization_url: "https://app.frontapp.com/oauth/authorize";
                readonly token_url: "https://app.frontapp.com/oauth/token";
                readonly client_auth: "client_secret_basic";
                readonly scopes: readonly ["feature:mcp"];
                readonly client: {
                    readonly setup: readonly ["In Front, open Settings, then Company, then Developer, and create an app.", "Add the Front MCP feature to the app and note its client ID and client secret.", "Add this redirect URL: {redirect_url}", "Request only the resource permissions the use needs.", "Copy the client ID and client secret into the boxes below."];
                };
            };
            readonly webhook_key: {
                readonly type: "secret";
                readonly label: "Application webhook signing key";
                readonly permissions: "Proves an event came from Front. Grants no access to Front.";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "Application webhook token";
                    readonly secret: true;
                    readonly help: "The token of the application webhook's configuration, which Front's page names as the key for the signature.";
                }];
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://front.com", "https://front.com/pricing", "https://front.com/about", "https://dev.frontapp.com/docs/welcome"];
            };
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://dev.frontapp.com/docs/authentication", "https://dev.frontapp.com/docs/oauth", "https://dev.frontapp.com/docs/create-and-manage-apps.md", "https://dev.frontapp.com/docs/create-and-revoke-api-tokens.md"];
            };
            readonly api: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://raw.githubusercontent.com/frontapp/front-api-specs/main/core-api/core-api.json", "https://dev.frontapp.com/docs/base-url.md", "https://dev.frontapp.com/reference/api-token-details.md"];
            };
            readonly events: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://dev.frontapp.com/docs/webhooks-1.md", "https://dev.frontapp.com/docs/application-webhooks.md", "https://dev.frontapp.com/docs/rule-webhooks.md", "https://dev.frontapp.com/docs/create-and-manage-apps.md"];
            };
            readonly mcp: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://dev.frontapp.com/docs/mcp-server", "https://dev.frontapp.com/docs/oauth"];
            };
        };
    };
};
export default _default;
