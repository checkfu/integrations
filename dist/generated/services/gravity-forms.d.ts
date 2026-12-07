declare const _default: {
    readonly format: 1;
    readonly id: "gravity-forms";
    readonly name: "Gravity Forms";
    readonly reference: {
        readonly domain: "gravityforms.com";
        readonly categories: readonly ["forms"];
        readonly settings: readonly [{
            readonly id: "host";
            readonly label: "WordPress host";
            readonly placeholder: "forms.example.org";
            readonly host: {
                readonly owner_named: true;
            };
        }, {
            readonly id: "form_id";
            readonly label: "Existing form ID";
            readonly placeholder: "1";
            readonly pattern: "^[0-9]+$";
        }];
        readonly credentials: {
            readonly read_key: {
                readonly type: "secret";
                readonly label: "Gravity Forms REST API Read key";
                readonly permissions: "Select Read when creating the key. Form reads require gravityforms_edit_forms by default for the assigned WordPress user.";
                readonly fields: readonly [{
                    readonly id: "consumer_key";
                    readonly label: "Consumer Key";
                    readonly secret: true;
                }, {
                    readonly id: "consumer_secret";
                    readonly label: "Consumer Secret";
                    readonly secret: true;
                }];
            };
            readonly app_password: {
                readonly type: "secret";
                readonly label: "WordPress Application Password";
                readonly fields: readonly [{
                    readonly id: "username";
                    readonly label: "WordPress username";
                    readonly secret: false;
                }, {
                    readonly id: "password";
                    readonly label: "Application Password";
                    readonly secret: true;
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://{host}/wp-json/gf/v2";
                readonly accepts: readonly [{
                    readonly credential: "read_key";
                    readonly send: {
                        readonly basic: {
                            readonly username: "{consumer_key}";
                            readonly password: "{consumer_secret}";
                        };
                    };
                }];
                readonly check: {
                    readonly request: "GET /forms/{form_id}?_fields=id&_envelope=1";
                    readonly expect: {
                        readonly status: 200;
                    };
                    readonly response_fields: readonly ["body.id"];
                };
                readonly actions: readonly [{
                    readonly name: "get_form";
                    readonly request: "GET /forms/{form_id}";
                    readonly summary: "Read the configured form and its field definitions.";
                }];
            };
            readonly mcp: {
                readonly url: "https://{host}/wp-json/mcp/gravityforms";
                readonly accepts: readonly [{
                    readonly credential: "app_password";
                    readonly send: {
                        readonly basic: {
                            readonly username: "{username}";
                            readonly password: "{password}";
                        };
                    };
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.gravityforms.com/rest-api-v2-authentication/", "https://docs.gravityforms.com/gravity-forms-rest-api-settings/"];
                readonly quote: "Basic Authentication is supported only over HTTPS.";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.gravityforms.com/getting-forms-with-the-rest-api-v2/", "https://developer.wordpress.org/rest-api/using-the-rest-api/global-parameters/"];
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.gravityforms.com/connecting-to-the-mcp-server/", "https://docs.gravityforms.com/gravity-forms-mcp-server-overview/"];
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.gravityforms.com/managing-add-on-feeds-with-rest-api-v2/", "https://docs.gravityforms.com/webhooks-feed-meta/"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "mcp";
            readonly needs: "mcp.site_requirements";
            readonly detail: "Enable the Gravity Forms MCP server on self-hosted WordPress 6.9 or newer. The documented version uses an Application Password for authentication.";
        }, {
            readonly surface: "events";
            readonly needs: "events.configured_bearer";
            readonly detail: "A webhook feed can carry a receiver-chosen Authorization header. Feed creation needs a separate write-capable credential.";
        }];
    };
};
export default _default;
