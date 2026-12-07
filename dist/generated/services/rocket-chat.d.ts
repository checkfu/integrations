declare const _default: {
    readonly format: 1;
    readonly id: "rocket-chat";
    readonly name: "Rocket.Chat";
    readonly reference: {
        readonly domain: "rocket.chat";
        readonly categories: readonly ["messaging", "customer-support"];
        readonly settings: readonly [{
            readonly id: "host";
            readonly label: "Rocket.Chat workspace host";
            readonly host: {
                readonly owner_named: true;
            };
        }];
        readonly credentials: {
            readonly personal_access_token: {
                readonly type: "secret";
                readonly label: "Rocket.Chat personal access token";
                readonly permissions: "Acts as the user who created it and inherits that user's permissions.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Personal access token";
                    readonly secret: true;
                }, {
                    readonly id: "user_id";
                    readonly label: "User ID";
                    readonly secret: false;
                }];
            };
            readonly omnichannel_secret: {
                readonly type: "secret";
                readonly label: "Omnichannel webhook secret";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "Secret Token";
                    readonly secret: true;
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://{host}";
                readonly accepts: readonly [{
                    readonly credential: "personal_access_token";
                    readonly send: {
                        readonly header: "X-Auth-Token";
                        readonly value: "{token}";
                        readonly headers: {
                            readonly "X-User-Id": "{user_id}";
                        };
                    };
                }];
                readonly check: {
                    readonly request: "GET /api/v1/me";
                    readonly expect: {
                        readonly success: true;
                    };
                    readonly account: "{_id}";
                };
                readonly actions: readonly [{
                    readonly name: "get_first_joined_channel";
                    readonly request: "GET /api/v1/channels.list.joined?count=1";
                    readonly summary: "Read one channel the signed-in user has joined.";
                }];
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "omnichannel_secret";
                }];
                readonly requires: "The workspace's Omnichannel feature and permission to manage its webhook.";
                readonly verify: {
                    readonly type: "token";
                    readonly header: "X-RocketChat-Livechat-Token";
                };
                readonly event_type: "{body.type}";
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developer.rocket.chat/apidocs/authenticate-a-rest-client", "https://developer.rocket.chat/apidocs/authentication-api"];
                readonly quote: "Send the token as the X-Auth-Token header and your user ID as the X-User-Id header";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developer.rocket.chat/apidocs/get-profile-information", "https://developer.rocket.chat/apidocs/get-list-of-joined-channels", "https://github.com/RocketChat/Rocket.Chat-Open-API"];
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.rocket.chat/docs/mcp-server"];
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.rocket.chat/v1/docs/webhooks", "https://docs.rocket.chat/docs/integrations"];
                readonly quote: "This token is sent in the request header X-RocketChat-Livechat-Token";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.split_openapi_import";
            readonly detail: "Rocket.Chat publishes separate OpenAPI documents by resource. Verify import and workspace-specific routing before exposing the full documents.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.workspace_entitlement";
            readonly detail: "The alpha Streamable HTTP endpoint is https://{host}/api/v1/mcp. It needs Rocket.Chat 8.8 or newer, the AI add-on, MCP enabled, and access-mcp permission. Dynamic registration is separately opt-in from 9.0.0. A qualifying workspace is needed to verify the connection.";
        }, {
            readonly surface: "events";
            readonly needs: "events.omnichannel_payload_normalization";
            readonly detail: "Omnichannel callbacks can carry a visitor token in the payload. Establish safe payload normalization and delivery identity before turning this receiver on. Outgoing workspace integrations use a separate contract.";
        }];
    };
};
export default _default;
