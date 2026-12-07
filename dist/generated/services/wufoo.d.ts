declare const _default: {
    readonly format: 1;
    readonly id: "wufoo";
    readonly name: "Wufoo";
    readonly reference: {
        readonly domain: "wufoo.com";
        readonly categories: readonly ["forms"];
        readonly settings: readonly [{
            readonly id: "subdomain";
            readonly label: "Wufoo account subdomain";
            readonly pattern: "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$";
            readonly help: "Enter your Wufoo account label before .wufoo.com without a scheme or path.";
        }];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Wufoo API key";
                readonly permissions: "Wufoo API keys inherit their user's permissions. Use a sub-user who can see the intended forms. The named action reads one form's metadata.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "In Wufoo Forms, open the intended form's More menu and select API Information to find the key.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://wufoo.github.io/docs/";
                readonly base_url: "https://{subdomain}.wufoo.com/api/v3";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly basic: {
                            readonly username: "{token}";
                            readonly password: "wufoo";
                        };
                    };
                }];
                readonly check: {
                    readonly request: "GET /forms.json?limit=1&page=1";
                    readonly response_fields: readonly ["Forms"];
                };
                readonly actions: readonly [{
                    readonly name: "get_form";
                    readonly request: "GET /forms/{form_hash}.json";
                    readonly summary: "Read metadata for one form by its Wufoo form hash.";
                    readonly input: {
                        readonly form_hash: {
                            readonly type: "string";
                            readonly required: true;
                            readonly description: "The form hash shown in its API Information page.";
                        };
                    };
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://wufoo.github.io/docs/#authentication", "https://help.surveymonkey.com/en/wufoo/integrations/wufoo-api/"];
                readonly quote: "Each sub-user on your account has their own API Key.";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://wufoo.github.io/docs/#forms", "https://wufoo.github.io/docs/#form"];
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://wufoo.github.io/docs/#webhooks", "https://wufoo.github.io/docs/#add-webhook", "https://wufoo.github.io/docs/#remove-webhook", "https://help.surveymonkey.com/en/wufoo/integrations/wufoo-api/", "https://www.wufoo.com/guides/how-to-send-a-file-attachment/"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.wufoo_live_forms";
            readonly detail: "The check reads at most one accessible form and accepts an empty Forms collection. A live sub-user key check is pending. The action surface omits the users endpoint, whose documented response includes users' API keys.";
        }, {
            readonly surface: "events";
            readonly needs: "events.wufoo_body_handshake_and_registration";
            readonly detail: "Form submissions POST data with a static HandshakeKey in the form fields when configured. The API sets a callback and handshake by form using idempotent PUT and returns the webhook Hash for DELETE. A body-signature contract is unverified. Host form parsing, replay identity and owner lifecycle checks remain pending.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.wufoo_first_party_endpoint";
            readonly detail: "Wufoo documents an account-specific REST API. A first-party Wufoo MCP setup and endpoint are unverified.";
        }];
    };
};
export default _default;
