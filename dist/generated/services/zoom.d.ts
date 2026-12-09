declare const _default: {
    readonly format: 1;
    readonly id: "zoom";
    readonly name: "Zoom";
    readonly reference: {
        readonly domain: "zoom.us";
        readonly categories: readonly ["video-conferencing"];
        readonly surfaces: {
            readonly mcp: {
                readonly url: "https://{region.mcp}/mcp/zoom/streamable";
                readonly accepts: readonly [{
                    readonly credential: "oauth_app";
                }];
            };
            readonly api: {
                readonly type: "openapi";
                readonly description: "https://developers.zoom.us/api/zoap/meetings/methods/";
                readonly document_base_url: "https://{region.api}/v2";
                readonly document_operations: readonly ["meetings"];
                readonly more_descriptions: readonly ["https://developers.zoom.us/api/zoap/users/methods/", "https://developers.zoom.us/api/zoap/accounts/methods/", "https://developers.zoom.us/api/zoap/chat/methods/", "https://developers.zoom.us/api/zoap/phone/methods/", "https://developers.zoom.us/api/zoap/calendar/methods/", "https://developers.zoom.us/api/zoap/mail/methods/", "https://developers.zoom.us/api/zoap/scheduler/methods/", "https://developers.zoom.us/api/zoap/whiteboard/methods/", "https://developers.zoom.us/api/zoap/tasks/methods/"];
                readonly base_url: "https://{region.api}";
                readonly accepts: readonly [{
                    readonly credential: "oauth_app";
                }];
                readonly check: {
                    readonly request: "GET /v2/users/me";
                };
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "webhook_secret";
                }];
                readonly requires: "A Zoom app with Event Subscriptions enabled.";
                readonly setup: readonly ["In the Zoom App Marketplace, open your app and choose Features, then Access.", "Under General Features, turn on Event Subscriptions and add a new subscription.", "Choose the events to send.", "Event notification endpoint URL: {events_url}", "Copy the secret token shown on the Features page into the box below.", "Zoom sends an endpoint.url_validation request that must be answered before it validates the address. This catalog cannot answer it yet, so see the gap on events."];
                readonly verify: {
                    readonly type: "hmac_sha256";
                    readonly encoding: "hex";
                    readonly header: "x-zm-signature";
                    readonly header_format: "v0={signature}";
                    readonly signed_content: "v0:{header.x-zm-request-timestamp}:{body}";
                };
                readonly event_type: "{body.event}";
            };
        };
        readonly settings: readonly [{
            readonly id: "region";
            readonly label: "Region";
            readonly choices: readonly [{
                readonly value: "global";
                readonly label: "Global";
                readonly hosts: {
                    readonly mcp: "mcp.zoom.us";
                    readonly api: "api.zoom.us";
                };
            }, {
                readonly value: "au";
                readonly label: "Australia";
                readonly hosts: {
                    readonly mcp: "mcp-au.zoom.us";
                    readonly api: "api-au.zoom.us";
                };
            }, {
                readonly value: "ca";
                readonly label: "Canada";
                readonly hosts: {
                    readonly mcp: "mcp-ca.zoom.us";
                    readonly api: "api-ca.zoom.us";
                };
            }, {
                readonly value: "eu";
                readonly label: "European Union";
                readonly hosts: {
                    readonly mcp: "mcp-eu.zoom.us";
                    readonly api: "api-eu.zoom.us";
                };
            }, {
                readonly value: "in";
                readonly label: "India";
                readonly hosts: {
                    readonly mcp: "mcp-in.zoom.us";
                    readonly api: "api-in.zoom.us";
                };
            }, {
                readonly value: "sa";
                readonly label: "Saudi Arabia";
                readonly hosts: {
                    readonly mcp: "mcp-sa.zoom.us";
                    readonly api: "api-sa.zoom.us";
                };
            }, {
                readonly value: "sg";
                readonly label: "Singapore";
                readonly hosts: {
                    readonly mcp: "mcp-sg.zoom.us";
                    readonly api: "api-sg.zoom.us";
                };
            }, {
                readonly value: "us";
                readonly label: "United States";
                readonly hosts: {
                    readonly mcp: "mcp-us.zoom.us";
                    readonly api: "api-us.zoom.us";
                };
            }, {
                readonly value: "uk";
                readonly label: "UK";
                readonly hosts: {
                    readonly api: "api-uk.zoom.us";
                };
                readonly surfaces: readonly ["api", "events"];
            }];
        }];
        readonly gaps: readonly [{
            readonly surface: "events";
            readonly needs: "events.handshake_computed_response";
            readonly detail: "Zoom asks for endpoint.url_validation, answered with the plainToken and an encryptedToken that is its HMAC-SHA-256 under the secret token. A handshake can echo a value but not compute one, so the address cannot be validated by Zoom's own check.";
        }, {
            readonly surface: "events";
            readonly needs: "events.subscribe_secret_from_credential";
            readonly detail: "Zoom's POST /v2/marketplace/app/event_subscription returns only event_subscription_id; events are signed with the app's own secret token, which already exists, so the subscription cannot be written. It also needs an app token from the client_credentials grant (see the sign-in gap), so webhooks are still created by hand.";
        }];
        readonly credentials: {
            readonly oauth_app: {
                readonly type: "oauth";
                readonly label: "Sign in with your own Zoom app";
                readonly permissions: "Access to Zoom as the person who signs in, limited to the scopes added to the app in the Zoom App Marketplace. Zoom's authorization address carries no scope list, so what the app may do is what its Scopes page grants. This sign-in works on both the MCP server and the API.";
                readonly authorization_url: "https://zoom.us/oauth/authorize";
                readonly token_url: "https://zoom.us/oauth/token";
                readonly scopes: readonly [];
                readonly client_auth: "client_secret_basic";
                readonly refresh: {
                    readonly rotates: true;
                };
                readonly client: {
                    readonly setup: readonly ["In the Zoom App Marketplace, choose Develop, then Build app, choose General app and create it.", "Under Basic Information, open OAuth Information and add {redirect_url} as the OAuth redirect URL.", "Under Scopes, add the scopes for the Zoom tools and API operations the agent will use.", "Copy the app's client ID and client secret into the boxes below."];
                };
            };
            readonly webhook_secret: {
                readonly type: "secret";
                readonly label: "Webhook secret token";
                readonly permissions: "Proves an event came from Zoom. Grants no access to Zoom.";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "Secret token";
                    readonly secret: true;
                    readonly help: "Shown on the Features page of your app in the Zoom App Marketplace, under Event Subscriptions. Zoom lets you regenerate it there.";
                }];
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://www.zoom.com/en/about/media-kit/", "https://www.zoom.com/", "https://www.zoom.com/en/trust/terms/", "https://developers.zoom.us/", "https://developers.zoom.us/changelog/", "https://www.zoomstatus.com/"];
            };
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developers.zoom.us/docs/integrations/oauth.md", "https://developers.zoom.us/docs/api/webhooks/", "https://developers.zoom.us/docs/mcp/servers/connect-to-zoom-mcp-servers.md"];
            };
            readonly mcp: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developers.zoom.us/docs/mcp.md", "https://developers.zoom.us/docs/mcp/servers/connect-to-zoom-mcp-servers.md", "https://developers.zoom.us/.well-known/mcp/server-card.json"];
            };
            readonly api: {
                readonly read: "2026-12-09";
                readonly from: readonly ["https://developers.zoom.us/docs/api/meetings/", "https://developers.zoom.us/.well-known/api-catalog.json", "https://developers.zoom.us/api/zoap/meetings/methods/", "https://developers.zoom.us/api/zoap/users/methods/", "https://developers.zoom.us/api/zoap/accounts/methods/", "https://developers.zoom.us/api/zoap/chat/methods/", "https://developers.zoom.us/api/zoap/phone/methods/", "https://developers.zoom.us/api/zoap/calendar/methods/", "https://developers.zoom.us/api/zoap/mail/methods/", "https://developers.zoom.us/api/zoap/scheduler/methods/", "https://developers.zoom.us/api/zoap/whiteboard/methods/", "https://developers.zoom.us/api/zoap/tasks/methods/", "https://developers.zoom.us/docs/api/using-zoom-apis/", "https://developers.zoom.us/docs/integrations/oauth.md"];
            };
            readonly settings: {
                readonly read: "2026-11-30";
                readonly from: readonly ["https://developers.zoom.us/docs/mcp.md", "https://developers.zoom.us/docs/api/using-zoom-apis/"];
            };
            readonly events: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developers.zoom.us/docs/api/webhooks/", "https://developers.zoom.us/docs/api/marketplace/"];
            };
        };
    };
};
export default _default;
