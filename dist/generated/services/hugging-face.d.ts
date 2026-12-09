declare const _default: {
    readonly format: 1;
    readonly id: "hugging-face";
    readonly name: "Hugging Face";
    readonly surfaces: {
        readonly webhook: {
            readonly setup: "import";
        };
    };
    readonly reference: {
        readonly domain: "huggingface.co";
        readonly categories: readonly ["infrastructure", "documentation"];
        readonly credentials: {
            readonly hub_token: {
                readonly type: "secret";
                readonly label: "Hugging Face Hub read token";
                readonly permissions: "Use a read or fine-grained token limited to the repositories you need.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "User access token";
                    readonly secret: true;
                }];
            };
            readonly webhook_secret: {
                readonly type: "secret";
                readonly label: "Hub webhook secret";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Webhook secret";
                    readonly secret: true;
                    readonly help: "Choose a random ASCII secret without spaces or commas and enter it in your Hub webhook settings.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "openapi";
                readonly description: "https://huggingface.co/.well-known/openapi.json";
                readonly document_operations: readonly ["get_api_models_namespace_repo_refs"];
                readonly base_url: "https://huggingface.co";
                readonly accepts: readonly [{
                    readonly credential: "hub_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /api/whoami-v2";
                    readonly expect: {
                        readonly type: "user";
                    };
                    readonly account: "{name}";
                };
                readonly actions: readonly [{
                    readonly name: "list_model_refs";
                    readonly request: "GET /api/models/{namespace}/{repo}/refs";
                    readonly summary: "Read branch and tag references for one model repository.";
                }];
            };
            readonly mcp: {
                readonly url: "https://huggingface.co/mcp";
                readonly accepts: readonly [{
                    readonly credential: "hub_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "webhook_secret";
                }];
                readonly requires: "A Hub account that can create a webhook for the repositories you want to watch.";
                readonly setup: readonly ["Open Webhooks in your Hugging Face account settings and choose New webhook.", "Enter this address as the target URL: {events_url}", "Select the repositories or owners and event types to watch. Enter the same secret in the webhook's Secret field and save."];
                readonly verify: {
                    readonly type: "token";
                    readonly header: "X-Webhook-Secret";
                };
                readonly event_type: "{body.event.action}.{body.event.scope}";
                readonly event_id: "{header.Webhook-Id}";
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://huggingface.co/docs/hub/en/security-tokens"];
                readonly quote: "User Access Tokens are the preferred way to authenticate";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://huggingface.co/docs/huggingface_hub/guides/cli#hf-auth-whoami", "https://huggingface.co/.well-known/openapi.json"];
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://huggingface.co/docs/hub/en/agents-overview", "https://huggingface.co/.well-known/oauth-protected-resource/mcp", "https://huggingface.co/.well-known/oauth-authorization-server"];
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://huggingface.co/docs/hub/en/webhooks#webhook-secret", "https://huggingface.co/docs/hub/en/webhooks#event", "https://huggingface.co/docs/hub/en/webhooks#delivery-and-retries"];
                readonly quote: "it will be sent along as an X-Webhook-Secret HTTP header on every request";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "mcp";
            readonly needs: "mcp.oauth_query_url";
            readonly detail: "The documented interactive OAuth setup uses the login query flag. The catalog address uses a Hub access token when sign-in is required.";
        }, {
            readonly surface: "events";
            readonly needs: "events.delivery_from_hub";
            readonly detail: "The header proves possession of the secret. The body and delivery ID are unsigned claims.";
        }];
    };
};
export default _default;
