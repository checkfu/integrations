declare const _default: {
    readonly format: 1;
    readonly id: "bird";
    readonly name: "Bird (MessageBird)";
    readonly reference: {
        readonly domain: "bird.com";
        readonly categories: readonly ["communications"];
        readonly settings: readonly [{
            readonly id: "workspace_id";
            readonly label: "Bird Engagement workspace ID";
            readonly pattern: "^[A-Za-z0-9_-]{1,128}$";
            readonly help: "Enter the workspace ID from the Engagement Platform at app.bird.com.";
        }];
        readonly credentials: {
            readonly workspace_key: {
                readonly type: "secret";
                readonly label: "Bird Engagement workspace access key";
                readonly permissions: "In the selected workspace, grant only the Developer permissions needed to view the channel list.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Workspace access key";
                    readonly secret: true;
                    readonly help: "In app.bird.com, open Workspace > Team > Access keys and create a scoped workspace access key.";
                }];
            };
            readonly mcp_login: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to Bird MCP";
                readonly discover: "https://mcp.bird.com";
                readonly registration: "dynamic";
                readonly permissions: "The hosted MCP server requests a separate Bird OAuth grant limited by the signed-in user's permissions and the scopes they approve.";
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://api.bird.com";
                readonly accepts: readonly [{
                    readonly credential: "workspace_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "AccessKey {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /workspaces/{workspace_id}/channels?limit=1";
                    readonly response_fields: readonly ["results"];
                };
                readonly actions: readonly [{
                    readonly name: "list_one_channel";
                    readonly request: "GET /workspaces/{workspace_id}/channels?limit=1";
                    readonly summary: "Read at most one configured channel from the selected Engagement workspace.";
                }];
            };
            readonly mcp: {
                readonly url: "https://mcp.bird.com";
                readonly registration: "dynamic";
                readonly accepts: readonly [{
                    readonly credential: "mcp_login";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://bird.com/docs/engagement-platform/api/api-access/api-authorization"];
                readonly quote: "Authorization: AccessKey <access-key>";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://bird.com/docs/engagement-platform/api/channels-api", "https://bird.com/docs/engagement-platform/api/channels-api/api-reference/channels-management"];
            };
            readonly api_namespaces: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://bird.com/docs/knowledge-base/account/coming-from-messagebird", "https://developers.messagebird.com/api/"];
                readonly quote: "A MessageBird access key works with the MessageBird API at rest.messagebird.com.";
            };
            readonly regional_credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://bird.com/docs/guides/authentication"];
                readonly quote: "Workspace API keys authenticate requests to the Bird API as bearer tokens.";
            };
            readonly regional_openapi: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://bird.com/openapi.json"];
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://bird.com/docs/ai/mcp-server", "https://mcp.bird.com/.well-known/oauth-protected-resource", "https://platform.bird.com/.well-known/oauth-authorization-server"];
                readonly quote: "Both hosted endpoints use Streamable HTTP and the same Bird OAuth sign-in";
            };
            readonly engagement_events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://bird.com/docs/engagement-platform/api/notifications-api/api-reference/webhook-subscriptions/create-a-webhook-subscription", "https://bird.com/docs/engagement-platform/api/notifications-api/api-reference/webhook-subscriptions/verifying-a-webhook-subscription"];
                readonly quote: "Create a SHA256 hash checksum of the request body as a binary result";
            };
            readonly regional_events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://bird.com/docs/guides/webhooks", "https://bird.com/explained/platform/how-do-i-verify-a-webhook-signature"];
                readonly quote: "Bird signs the event identifier, delivery-attempt timestamp and raw request body joined with periods.";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.bird_platform_namespaces";
            readonly detail: "Legacy Connectivity uses its own MessageBird access key at rest.messagebird.com. The regional Bird API uses bk_ Bearer keys at us1.platform.bird.com or eu1.platform.bird.com. Bird's published OpenAPI targets that regional API and includes writes. This definition exposes the bounded Engagement read at api.bird.com.";
        }, {
            readonly surface: "api";
            readonly needs: "api.bird_bound_action_projection";
            readonly detail: "The Engagement channel action uses the configured workspace and a fixed one-result limit. The direct named action preserves those bounds. The product OpenAPI projection cannot carry both constraints.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.bird_workspace_consent";
            readonly detail: "Public OAuth discovery advertises dynamic registration. Workspace consent and an authorized read tool call require a Bird account.";
        }, {
            readonly surface: "events";
            readonly needs: "events.bird_engagement_checksum";
            readonly detail: "Engagement documents POST /workspaces/{workspaceId}/webhook-subscriptions with a signingKey. Delivery verification needs the exact receiver URL and binary SHA256 body digest alongside the messagebird-request-timestamp header, joined by newlines before HMAC-SHA256. The current verifier does not support this input.";
        }, {
            readonly surface: "events";
            readonly needs: "events.bird_regional_signed_delivery";
            readonly detail: "The regional Bird API documents POST /v1/webhooks with webhooks:write and Standard Webhooks delivery signatures. It needs a Bird-signed delivery fixture and setup check for that separate credential namespace.";
        }];
    };
};
export default _default;
