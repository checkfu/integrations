declare const _default: {
    readonly format: 1;
    readonly id: "google-cloud-pubsub";
    readonly name: "Google Cloud Pub/Sub";
    readonly reference: {
        readonly domain: "cloud.google.com";
        readonly categories: readonly ["infrastructure"];
        readonly settings: readonly [{
            readonly id: "project";
            readonly label: "Google Cloud project identifier";
            readonly pattern: "^(?:[a-z][a-z0-9-]{4,28}[a-z0-9]|[0-9]{6,30})$";
            readonly placeholder: "example-project";
        }, {
            readonly id: "topic";
            readonly label: "Topic ID";
            readonly pattern: "^(?!goog)[A-Za-z][A-Za-z0-9._~+-]{2,254}$";
            readonly placeholder: "example-topic";
            readonly help: "Enter one topic ID without the project or path prefix. This setup uses IDs without literal percent signs.";
        }];
        readonly credentials: {
            readonly api_token: {
                readonly type: "secret";
                readonly label: "Google Cloud OAuth access token";
                readonly permissions: "The Pub/Sub OAuth scope allows management operations according to IAM. This credential check needs pubsub.topics.get on the configured topic and serviceusage.services.use on the quota project.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "OAuth access token";
                    readonly secret: true;
                }];
            };
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with your own Google OAuth client";
                readonly permissions: "Allows tool calls with mcp.tools.call. Pub/Sub IAM permissions determine which calls can read or change topics, subscriptions and snapshots, or publish messages.";
                readonly discover: "https://pubsub.googleapis.com/mcp";
                readonly registration: "pre_registered";
                readonly client: {
                    readonly setup: readonly ["Enable the Pub/Sub API in the project. Ask its administrator for MCP Tool User and only the Pub/Sub IAM permissions needed for the intended operations.", "Create a Web application OAuth client in Google Auth Platform and configure consent for the Google account and Pub/Sub scope.", "Register this authorized redirect URI: {redirect_url}", "Copy the client ID and client secret into the boxes below."];
                };
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://pubsub.googleapis.com";
                readonly headers: {
                    readonly "X-Goog-User-Project": "{project}";
                };
                readonly accepts: readonly [{
                    readonly credential: "api_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /v1/projects/{project}/topics/{topic}";
                    readonly response_fields: readonly ["name"];
                };
                readonly actions: readonly [{
                    readonly name: "get_topic";
                    readonly request: "GET /v1/projects/{project}/topics/{topic}";
                    readonly summary: "Read the configured topic, including its labels, retention, key and schema references, and ingestion and transform settings.";
                }];
            };
            readonly mcp: {
                readonly url: "https://pubsub.googleapis.com/mcp";
                readonly registration: "preregistered";
                readonly accepts: readonly [{
                    readonly credential: "sign_in";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.cloud.google.com/pubsub/docs/reference/rest/v1/projects.topics/get", "https://docs.cloud.google.com/pubsub/docs/reference/rest/v1/projects.topics", "https://docs.cloud.google.com/pubsub/docs/access-control", "https://docs.cloud.google.com/pubsub/docs/pubsub-basics", "https://docs.cloud.google.com/docs/authentication/rest#set-quota-project"];
                readonly quote: "https://www.googleapis.com/auth/pubsub";
            };
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.google.com/identity/protocols/oauth2/web-server#callinganapi"];
                readonly quote: "Authorization: Bearer access_token";
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.cloud.google.com/pubsub/docs/use-pubsub-mcp", "https://docs.cloud.google.com/mcp/set-up-authentication-mcp-servers", "https://pubsub.googleapis.com/.well-known/oauth-protected-resource/mcp"];
                readonly quote: "mcp.tools.call";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.cloud.google.com/pubsub/docs/authenticate-push-subscriptions"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.pubsub_owner_read";
            readonly detail: "Verify the live topic read and quota project with an authorized Cloud principal.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.pubsub_owner_consent";
            readonly detail: "Public discovery and tool listing work. Verify a registered client's consent and an IAM-authorized tool call.";
        }, {
            readonly surface: "events";
            readonly needs: "events.pubsub_authenticated_push";
            readonly detail: "Authenticated push uses a Google-issued JWT with an expected audience and service account. That verification flow is pending.";
        }];
    };
};
export default _default;
