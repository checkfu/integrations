declare const _default: {
    readonly format: 1;
    readonly id: "launchdarkly";
    readonly name: "LaunchDarkly";
    readonly reference: {
        readonly domain: "launchdarkly.com";
        readonly categories: readonly ["feature-flags"];
        readonly surfaces: {
            readonly mcp: {
                readonly url: "https://mcp.launchdarkly.com/mcp";
                readonly registration: "client_id_document";
                readonly accepts: readonly [{
                    readonly credential: "sign_in";
                }];
            };
            readonly api: {
                readonly type: "openapi";
                readonly description: "https://app.launchdarkly.com/api/v2/openapi.json";
                readonly document_operations: readonly ["getCallerIdentity"];
                readonly base_url: "https://{host}";
                readonly accepts: readonly [{
                    readonly credential: "api_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "{token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /api/v2/caller-identity";
                };
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "webhook_secret";
                }];
                readonly requires: "A webhook with Sign this webhook checked, so that LaunchDarkly sends the X-LD-Signature header. Without signing nothing in a delivery can be verified.";
                readonly setup: readonly ["In LaunchDarkly, click the gear icon in the left sidebar, open Integrations and find the Webhooks integration.", "Click Add integration to open the Create a webhook panel.", "Enter this as the URL: {events_url}", "Check Sign this webhook, and copy the secret (auto-generated, or one you enter yourself) into the box below.", "Optionally add a policy to select and filter the events. By default a webhook receives all flag change events in the production environment.", "Accept the Integration Terms and Conditions and click Save settings."];
                readonly subscribe: {
                    readonly credential: "api_token";
                    readonly request: "POST /api/v2/webhooks";
                    readonly body: {
                        readonly url: "{events_url}";
                        readonly sign: true;
                        readonly on: true;
                    };
                    readonly secret: {
                        readonly from_response: "{secret}";
                    };
                    readonly id: "{_id}";
                    readonly unsubscribe: "DELETE /api/v2/webhooks/{subscription_id}";
                    readonly response_callback_url: "url";
                    readonly response_example: {
                        readonly source: "https://launchdarkly.com/docs/api/webhooks/creates-a-webhook";
                        readonly request_url: "https://example.com/webhooks";
                        readonly request_events: readonly [];
                        readonly request: {
                            readonly method: "POST";
                            readonly url: "https://app.launchdarkly.com/api/v2/webhooks";
                            readonly settings: {
                                readonly host: "app.launchdarkly.com";
                            };
                            readonly body: {
                                readonly url: "https://example.com/webhooks";
                                readonly sign: true;
                                readonly on: true;
                            };
                        };
                        readonly cleanup_request: {
                            readonly method: "DELETE";
                            readonly url: "https://app.launchdarkly.com/api/v2/webhooks/57be1db38b75bf0772d11384";
                        };
                        readonly body: {
                            readonly _id: "57be1db38b75bf0772d11384";
                            readonly url: "https://example.com/webhooks";
                            readonly on: true;
                            readonly secret: "fixture-signing-secret";
                        };
                    };
                };
                readonly verify: {
                    readonly type: "hmac_sha256";
                    readonly encoding: "hex";
                    readonly header: "X-LD-Signature";
                    readonly header_format: "{signature}";
                    readonly signed_content: "{body}";
                };
                readonly event_type: "{body.kind}";
                readonly event_id: "{body._id}";
            };
        };
        readonly settings: readonly [{
            readonly id: "host";
            readonly label: "LaunchDarkly instance";
            readonly placeholder: "app.launchdarkly.com";
            readonly help: "The host of your LaunchDarkly instance, which is the base URI of its REST API; app.launchdarkly.com for the commercial instance, app.eu.launchdarkly.com for the EU instance or app.launchdarkly.us for the federal instance. The hosted MCP server is not available on the EU and federal instances.";
            readonly host: {
                readonly suffixes: readonly ["app.launchdarkly.com", "app.eu.launchdarkly.com", "app.launchdarkly.us"];
            };
        }];
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with LaunchDarkly";
                readonly permissions: "Acts in your LaunchDarkly account as you, through the hosted MCP server, with whatever your member role allows. LaunchDarkly says the toolsets and writes options only narrow which tools your AI client sees and do not limit what the connection can do; use a limited member role for that. The pass lasts two hours and is renewed for you; you re-authorize every 90 days. It works on the MCP server only.";
                readonly discover: "https://mcp.launchdarkly.com/mcp";
            };
            readonly api_token: {
                readonly type: "secret";
                readonly label: "API access token";
                readonly permissions: "A personal or service access token. A personal token is linked to a member's account; a service token is independent of the account that created it and its permissions are fixed once created. Either reaches what the role, custom role or inline policy chosen for the token allows. It works on the REST API.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API access token";
                    readonly secret: true;
                    readonly help: "In LaunchDarkly, create a personal or service access token and use its Role menu to set what it may do. LaunchDarkly suggests a separate token for each agent or workflow.";
                }];
            };
            readonly webhook_secret: {
                readonly type: "secret";
                readonly label: "Webhook secret";
                readonly permissions: "Proves a delivery came from LaunchDarkly for your webhook. Grants no access to LaunchDarkly.";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "Webhook secret";
                    readonly secret: true;
                    readonly help: "The secret of a webhook that has Sign this webhook checked. LaunchDarkly can generate it or you can supply your own when you create or edit the webhook.";
                }];
            };
        };
        readonly sources: {
            readonly settings: {
                readonly read: "2026-11-30";
                readonly from: readonly ["https://launchdarkly.com/docs/api/overview", "https://launchdarkly.com/docs/home/infrastructure/eu", "https://launchdarkly.com/docs/home/infrastructure/federal"];
            };
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://launchdarkly.com/docs/home/getting-started/mcp-hosted.md", "https://launchdarkly.com/docs/home/account/api.md", "https://launchdarkly.com/docs/api/overview"];
            };
            readonly mcp: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://launchdarkly.com/docs/home/getting-started/mcp.md", "https://launchdarkly.com/docs/home/getting-started/mcp-hosted.md", "https://launchdarkly.com/docs/home/getting-started/mcp-local.md"];
            };
            readonly api: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://launchdarkly.com/docs/api/overview", "https://launchdarkly.com/docs/api/access-tokens.md", "https://launchdarkly.com/docs/api/other/identify-the-caller.md"];
            };
            readonly events: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://launchdarkly.com/docs/home/infrastructure/webhooks", "https://launchdarkly.com/docs/api/webhooks", "https://launchdarkly.com/docs/api/webhooks/creates-a-webhook.md", "https://launchdarkly.com/docs/api/webhooks/delete-webhook.md"];
            };
        };
    };
};
export default _default;
