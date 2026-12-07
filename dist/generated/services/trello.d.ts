declare const _default: {
    readonly format: 1;
    readonly id: "trello";
    readonly name: "Trello";
    readonly reference: {
        readonly domain: "trello.com";
        readonly categories: readonly ["project-management"];
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://api.trello.com";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "OAuth oauth_consumer_key=\"{key}\", oauth_token=\"{token}\"";
                    };
                }];
                readonly check: {
                    readonly request: "GET /1/members/me";
                    readonly account: "{username}";
                };
                readonly actions: readonly [{
                    readonly name: "get_me";
                    readonly request: "GET /1/members/me";
                    readonly summary: "Get the member the token belongs to.";
                }];
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "app_secret";
                }];
                readonly setup: readonly ["Create a webhook with POST /1/tokens/{token}/webhooks (your key and token), or POST /1/webhooks with an OAuth 2.0 bearer token, sending this address as callbackURL, the id of the model to watch as idModel and an optional description. Trello first sends a HEAD request to the address and creates the webhook only if it answers 200 over a valid SSL certificate.", "Callback address: {events_url}", "Paste your application's secret into the box below.", "Trello deletes the webhook if the address answers 410 Gone."];
                readonly verify: {
                    readonly type: "hmac_sha1";
                    readonly encoding: "base64";
                    readonly header: "X-Trello-Webhook";
                    readonly header_format: "{signature}";
                    readonly signed_content: "{body}{url}";
                };
                readonly event_type: "{body.action.type}";
                readonly event_id: "{body.action.id}";
            };
        };
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "API key and token";
                readonly permissions: "Whatever the person who authorized the token can do on Trello, narrowed to the scope chosen when the token was created (read, write, account) and to its expiration. The key identifies the Power-Up; the token carries the access.";
                readonly fields: readonly [{
                    readonly id: "key";
                    readonly label: "API key";
                    readonly help: "Open trello.com/apps/admin, choose your Power-Up, open its Trello Auth tab and choose Generate a new API Key if it has none.";
                }, {
                    readonly id: "token";
                    readonly label: "Token";
                    readonly secret: true;
                    readonly help: "Open trello.com/1/authorize?expiration=1day&scope=read&response_type=token&key=YOUR_KEY (change expiration and scope as needed, for example scope=read,write), choose Allow, and copy the token shown.";
                }];
            };
            readonly app_secret: {
                readonly type: "secret";
                readonly label: "Application secret";
                readonly permissions: "Proves a notification came from Trello. Grants no access to Trello.";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "Application secret";
                    readonly secret: true;
                    readonly help: "On trello.com/apps/admin, open your Power-Up and its Trello Auth tab. Trello signs webhooks with the application's secret.";
                }];
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://support.atlassian.com/trello/docs/trellos-trademark/", "https://developer.atlassian.com/cloud/trello/", "https://trello.com/pricing", "https://trello.com/"];
            };
            readonly api: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developer.atlassian.com/cloud/trello/guides/rest-api/authorization/"];
            };
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developer.atlassian.com/cloud/trello/guides/rest-api/authorization/"];
            };
            readonly events: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developer.atlassian.com/cloud/trello/guides/rest-api/webhooks/", "https://developer.atlassian.com/cloud/trello/guides/rest-api/action-types/"];
            };
        };
    };
};
export default _default;
