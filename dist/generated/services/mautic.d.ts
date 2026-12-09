declare const _default: {
    readonly format: 1;
    readonly id: "mautic";
    readonly name: "Mautic";
    readonly reference: {
        readonly domain: "mautic.org";
        readonly categories: readonly ["marketing"];
        readonly settings: readonly [{
            readonly id: "host";
            readonly label: "Mautic hostname";
            readonly placeholder: "mautic.example.com";
            readonly help: "Enter the hostname of your HTTPS Mautic site with the REST API enabled at /api.";
            readonly host: {
                readonly owner_named: true;
            };
        }];
        readonly credentials: {
            readonly access_token: {
                readonly type: "secret";
                readonly label: "Mautic OAuth access token";
                readonly permissions: "Use a dedicated non-admin user with View access to the needed segments. API webhook registration also needs View Own, Create, Publish Own, and Delete Own for webhooks created by this user.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "OAuth access token";
                    readonly secret: true;
                    readonly help: "Enable the API in Mautic and use the OAuth authorization code flow while signed in as the dedicated user. Paste the access token from the exchange. Replace it when it expires.";
                }];
            };
            readonly webhook_secret: {
                readonly type: "secret";
                readonly label: "Mautic webhook signing secret";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "Webhook signing secret";
                    readonly secret: true;
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://{host}";
                readonly accepts: readonly [{
                    readonly credential: "access_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /api/users/self";
                    readonly account: "{id}";
                    readonly response_fields: readonly ["username"];
                };
                readonly actions: readonly [{
                    readonly name: "get_segment";
                    readonly request: "GET /api/segments/{segment_id}";
                    readonly summary: "Read the details of one contact segment by ID.";
                    readonly input: {
                        readonly segment_id: {
                            readonly type: "integer";
                            readonly description: "The Mautic segment ID.";
                            readonly required: true;
                        };
                    };
                }];
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "webhook_secret";
                }];
                readonly setup: readonly ["Open Webhooks in Mautic and choose New.", "Enter a name, set the Webhook POST URL to {events_url}, and select the events to deliver.", "Copy the webhook signing secret and save this configuration."];
                readonly verify: {
                    readonly type: "hmac_sha256";
                    readonly encoding: "base64";
                    readonly header: "Webhook-Signature";
                    readonly header_format: "{signature}";
                    readonly signed_content: "{body}";
                };
                readonly types: readonly [{
                    readonly type: "mautic.lead_post_save_new";
                    readonly summary: "A contact was identified.";
                }, {
                    readonly type: "mautic.lead_post_save_update";
                    readonly summary: "A contact was updated.";
                }];
                readonly subscribe: {
                    readonly credential: "access_token";
                    readonly request: "POST /api/hooks/new";
                    readonly inputs: readonly [{
                        readonly id: "name";
                        readonly label: "Webhook name";
                    }];
                    readonly body: {
                        readonly name: "{name}";
                        readonly webhookUrl: "{events_url}";
                        readonly triggers: "{types}";
                        readonly secret: "{secret}";
                        readonly isPublished: true;
                    };
                    readonly secret: {
                        readonly generate: true;
                    };
                    readonly expect: {
                        readonly "hook.isPublished": true;
                    };
                    readonly id: "{hook.id}";
                    readonly unsubscribe: "DELETE /api/hooks/{subscription_id}/delete";
                    readonly response_example: {
                        readonly source: "https://devdocs.mautic.org/en/7.3/rest_api/webhooks.html";
                        readonly request_url: "https://example.com/hooks/mautic";
                        readonly request_events: readonly ["mautic.lead_post_save_new"];
                        readonly request: {
                            readonly method: "POST";
                            readonly url: "https://mautic.example.com/api/hooks/new";
                            readonly settings: {
                                readonly host: "mautic.example.com";
                            };
                            readonly inputs: {
                                readonly name: "Contact updates";
                            };
                            readonly secret: "fixture-signing-secret";
                            readonly body: {
                                readonly name: "Contact updates";
                                readonly webhookUrl: "https://example.com/hooks/mautic";
                                readonly triggers: readonly ["mautic.lead_post_save_new"];
                                readonly secret: "fixture-signing-secret";
                                readonly isPublished: true;
                            };
                        };
                        readonly cleanup_request: {
                            readonly method: "DELETE";
                            readonly url: "https://mautic.example.com/api/hooks/2/delete";
                        };
                        readonly body: {
                            readonly hook: {
                                readonly id: 2;
                                readonly isPublished: true;
                            };
                        };
                    };
                };
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://devdocs.mautic.org/en/7.3/rest_api/authentication.html#authorization-header", "https://docs.mautic.org/en/7.3/users_roles/managing_roles.html", "https://docs.mautic.org/en/7.2/configuration/settings.html#api-settings"];
                readonly quote: "Authorization: Bearer ACCESS_TOKEN";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://devdocs.mautic.org/en/7.3/rest_api/getting_started.html", "https://devdocs.mautic.org/en/7.3/rest_api/users.html#get-current-user", "https://devdocs.mautic.org/en/7.3/rest_api/segments.html#get-segment", "https://devdocs.mautic.org/en/7.3/rest_api/api_v2.html"];
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://devdocs.mautic.org/en/7.3/webhooks/getting_started.html#securing-a-webhook", "https://devdocs.mautic.org/en/7.3/webhooks/example_scripts.html", "https://devdocs.mautic.org/en/7.3/rest_api/webhooks.html", "https://raw.githubusercontent.com/mautic/mautic/7.2/app/bundles/WebhookBundle/Security/Permissions/WebhookPermissions.php", "https://raw.githubusercontent.com/mautic/mautic/7.2/app/bundles/ApiBundle/Controller/CommonApiController.php"];
                readonly quote: "a base64 encoded HMAC-SHA256 signature based on the request’s raw body";
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://mautic.org/features/integrations-and-api/"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "sign-in";
            readonly needs: "credentials.mautic_token_refresh";
            readonly detail: "Mautic defaults to a 60-minute access token lifetime. This manually supplied OAuth token requires replacement when it expires.";
        }, {
            readonly surface: "api";
            readonly needs: "api.vendor_openapi";
            readonly detail: "Mautic documents a separate API v2 at each signed-in installation. A public vendor OpenAPI document for the /api routes in this entry remains unverified.";
        }, {
            readonly surface: "events";
            readonly needs: "events.vendor_signed_fixture";
            readonly detail: "The documented signature recipe still needs a Mautic-generated delivery with a known signing secret for qualification.";
        }, {
            readonly surface: "events";
            readonly needs: "events.keyed_batches";
            readonly detail: "A delivery can contain multiple arrays keyed by event type. Canonical event metadata needs support for unpacking that signed envelope.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.vendor_endpoint";
            readonly detail: "Mautic documents its API and webhooks. A first-party MCP server remains unverified.";
        }];
    };
};
export default _default;
