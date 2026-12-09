declare const _default: {
    readonly format: 1;
    readonly id: "calendly";
    readonly name: "Calendly";
    readonly surfaces: {
        readonly webhook: {
            readonly setup: "import";
        };
    };
    readonly reference: {
        readonly domain: "calendly.com";
        readonly categories: readonly ["scheduling"];
        readonly surfaces: {
            readonly mcp: {
                readonly url: "https://mcp.calendly.com";
                readonly registration: "dynamic";
                readonly accepts: readonly [{
                    readonly credential: "mcp";
                }];
            };
            readonly api: {
                readonly type: "openapi";
                readonly description: "https://developer.calendly.com/openapi/calendly-api.yaml";
                readonly document_operations: readonly ["users_get_current_user"];
                readonly base_url: "https://api.calendly.com";
                readonly accepts: readonly [{
                    readonly credential: "token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }, {
                    readonly credential: "oauth_app";
                }];
                readonly check: {
                    readonly request: "GET /users/me";
                    readonly account: "{resource.name}";
                };
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "signing_secret";
                }];
                readonly requires: "A webhook subscription made with the API (or an OAuth app, which has a signing key). The token or app needs the webhooks:write scope, and each event type needs its own read scope. Meeting recap and routing form submission events are paid plan features.";
                readonly setup: readonly ["Create the webhook with a POST to /webhook_subscriptions holding url ({events_url}), events, organization, scope (organization, user or group) and, for a personal access token, a signing_key you choose.", "Copy the signing key (the one you sent, or the one shown when the OAuth app was created) into the box below."];
                readonly by_hand: true;
                readonly verify: {
                    readonly type: "hmac_sha256";
                    readonly encoding: "hex";
                    readonly header: "Calendly-Webhook-Signature";
                    readonly header_format: "t={timestamp},v1={signature}";
                    readonly signed_content: "{timestamp}.{body}";
                    readonly timestamp: {
                        readonly unit: "s";
                        readonly tolerance_seconds: 180;
                    };
                };
                readonly event_type: "{body.event}";
                readonly occurred_at: {
                    readonly value: "{body.created_at}";
                    readonly unit: "iso";
                };
                readonly examples: readonly [{
                    readonly name: "Invitee notification signed with a per-subscription key";
                    readonly source: "https://developer.calendly.com/docs/webhooks/overview.md";
                    readonly at: "2026-12-08T03:00:00Z";
                    readonly secret: "fixture-calendly-signing-secret";
                    readonly headers: {
                        readonly "Calendly-Webhook-Signature": "t=1796698800,v1=b9633968a5932a31ce9c6baef583f41d6c6cd101ba566b63e042ee9649529ee7";
                    };
                    readonly body: "{\"event\":\"invitee.created\",\"created_at\":\"2026-12-08T03:00:00Z\",\"created_by\":\"https://api.calendly.com/users/00000000-0000-4000-8000-000000000001\",\"payload\":{\"uri\":\"https://api.calendly.com/scheduled_events/00000000-0000-4000-8000-000000000002/invitees/00000000-0000-4000-8000-000000000003\",\"name\":\"Café Example\",\"status\":\"active\"}}";
                    readonly expected: {
                        readonly proof: "signature";
                        readonly event: "invitee.created";
                        readonly id: null;
                        readonly account: null;
                    };
                }];
                readonly types: readonly [{
                    readonly type: "invitee.created";
                    readonly summary: "An invitee schedules an event.";
                }, {
                    readonly type: "invitee.canceled";
                    readonly summary: "An invitee cancels an event.";
                }, {
                    readonly type: "invitee_no_show.created";
                    readonly summary: "An invitee is marked as a no-show.";
                }, {
                    readonly type: "invitee_no_show.deleted";
                    readonly summary: "An invitee's no-show mark is removed.";
                }, {
                    readonly type: "event_type.created";
                    readonly summary: "An event type is created.";
                }, {
                    readonly type: "event_type.updated";
                    readonly summary: "An event type is updated.";
                }, {
                    readonly type: "event_type.deleted";
                    readonly summary: "An event type is deleted.";
                }, {
                    readonly type: "meeting_recap.created";
                    readonly summary: "A meeting recap is created (user scope only; a paid plan feature).";
                }, {
                    readonly type: "meeting_recap.updated";
                    readonly summary: "A meeting recap is updated (user scope only; a paid plan feature).";
                }, {
                    readonly type: "meeting_recap.deleted";
                    readonly summary: "A meeting recap is deleted (user scope only; a paid plan feature).";
                }, {
                    readonly type: "routing_form_submission.created";
                    readonly summary: "A routing form is submitted (organization scope only; a paid plan feature).";
                }, {
                    readonly type: "contact.created";
                    readonly summary: "A contact is created.";
                }, {
                    readonly type: "contact.updated";
                    readonly summary: "A contact is updated.";
                }, {
                    readonly type: "contact.deleted";
                    readonly summary: "A contact is deleted.";
                }];
            };
        };
        readonly credentials: {
            readonly mcp: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with Calendly";
                readonly permissions: "What the signed-in person can see and do in Calendly scheduling through the MCP tools, limited to the scopes mcp:scheduling:read and mcp:scheduling:write. This sign-in works on the MCP server only, not on the API.";
                readonly discover: "https://mcp.calendly.com";
                readonly registration: "dynamic";
            };
            readonly token: {
                readonly type: "secret";
                readonly label: "Personal access token";
                readonly permissions: "Access to Calendly through the API as the person who created the token, within the scopes chosen when it was created. Calendly says an organization admin's token gives access to Calendly data for everyone in the organization, and that tokens are meant for internal or private applications. This works on the API only, not on the MCP server.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Personal access token";
                    readonly secret: true;
                    readonly help: "In Calendly, open the Profile menu, then Developer, then Personal access tokens, choose Create personal access token, pick at least one scope and copy the token when it is shown (it is shown once). Creating webhooks needs the webhooks:write scope and the users:read scope is needed to connect.";
                }];
            };
            readonly oauth_app: {
                readonly type: "oauth";
                readonly label: "Sign in with your own Calendly OAuth app";
                readonly permissions: "Access to Calendly through the API as the person who signs in, within the scopes chosen when the app was created. Calendly requires PKCE with S256 for every OAuth app.";
                readonly authorization_url: "https://auth.calendly.com/oauth/authorize";
                readonly token_url: "https://auth.calendly.com/oauth/token";
                readonly scopes: readonly [];
                readonly client_auth: "client_secret_basic";
                readonly client: {
                    readonly setup: readonly ["In Calendly, open the Profile menu and choose Developer (or go to the developer site and sign in).", "On the OAuth apps tab, choose Create OAuth app.", "Enter a name (letters, numbers, hyphens and spaces only), an environment type and one redirect URI.", "Use this as the redirect URI: {redirect_url}", "Choose at least one scope (webhooks:write and users:read are needed for webhooks and to connect), then create the app.", "Copy the client ID and client secret into the boxes below. Calendly shows the secret and the webhook signing key once, so save the signing key as well."];
                };
            };
            readonly signing_secret: {
                readonly type: "secret";
                readonly label: "Webhook signing key";
                readonly permissions: "Shows that an event came from your Calendly webhook. Grants no access to Calendly. Anyone who holds the key can send events that are accepted.";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "Webhook signing key";
                    readonly secret: true;
                    readonly help: "For a webhook created through the API with a personal access token, this is the signing_key you sent when creating it. For an OAuth app, Calendly generates one when the app is created and shows it once.";
                }];
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://calendly.com", "https://calendly.com/newsroom", "https://calendly.com/legal", "https://calendly.com/pricing", "https://calendly.com/release-notes", "https://developer.calendly.com/docs/getting-started/overview", "https://calendlystatus.com/"];
            };
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developer.calendly.com/docs/authentication/creating-an-oauth-app.md", "https://developer.calendly.com/docs/authentication/how-to-authenticate-with-personal-access-tokens.md", "https://developer.calendly.com/docs/authentication/scopes.md", "https://developer.calendly.com/api-docs/calendly-o-auth/o-auth/post-oauth-refresh-token.md", "https://developer.calendly.com/api-docs/calendly-api/users/get-current-user.md"];
            };
            readonly mcp: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developer.calendly.com/docs/mcp/calendly-mcp-server.md"];
            };
            readonly api: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developer.calendly.com/openapi/calendly-api.yaml", "https://developer.calendly.com/api-docs/calendly-api/users/get-current-user.md"];
            };
            readonly events: {
                readonly read: "2026-12-08";
                readonly quote: "Hash the raw bytes, exactly as received";
                readonly from: readonly ["https://developer.calendly.com/docs/webhooks/overview.md", "https://developer.calendly.com/api-docs/calendly-api/webhooks/create-webhook-subscription.md", "https://developer.calendly.com/api-docs/calendly-api/webhooks/delete-webhook-subscription.md", "https://developer.calendly.com/api-docs/calendly-api/webhooks/get-sample-webhook-data.md"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "events";
            readonly needs: "events.calendly_scoped_delivery";
            readonly detail: "Verify signed delivery and registration with an eligible account. The creator URI identifies the subscription creator. The payload identity differs by event family.";
        }];
    };
};
export default _default;
