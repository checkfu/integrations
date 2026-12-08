declare const _default: {
    readonly format: 1;
    readonly id: "crisp";
    readonly name: "Crisp";
    readonly reference: {
        readonly domain: "crisp.chat";
        readonly categories: readonly ["customer-support"];
        readonly settings: readonly [{
            readonly id: "website_id";
            readonly label: "Website ID";
            readonly pattern: "^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$";
            readonly placeholder: "c388506d-84c9-4c84-a150-e6cb474e1315";
            readonly help: "Enter the website identifier for an installation of your Crisp plugin.";
        }];
        readonly credentials: {
            readonly plugin_token: {
                readonly type: "secret";
                readonly label: "Crisp plugin token";
                readonly permissions: "The token reaches websites where the plugin is installed, within its approved scopes. The declared read retrieves website metadata.";
                readonly two_secrets: {
                    readonly fields: readonly ["identifier", "key"];
                    readonly reason: "Crisp uses the plugin token identifier and key as the HTTP Basic username and password.";
                    readonly join: "basic_pair";
                };
                readonly fields: readonly [{
                    readonly id: "identifier";
                    readonly label: "Token identifier";
                    readonly secret: true;
                }, {
                    readonly id: "key";
                    readonly label: "Token key";
                    readonly secret: true;
                    readonly help: "Copy the keypair from Tokens in the Crisp Marketplace plugin settings.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://docs.crisp.chat/references/rest-api/v1/#get-a-website";
                readonly base_url: "https://api.crisp.chat/v1";
                readonly headers: {
                    readonly "X-Crisp-Tier": "plugin";
                };
                readonly accepts: readonly [{
                    readonly credential: "plugin_token";
                    readonly send: {
                        readonly basic: {
                            readonly username: "{identifier}";
                            readonly password: "{key}";
                        };
                    };
                }];
                readonly check: {
                    readonly request: "GET /website/{website_id}";
                    readonly expect: {
                        readonly error: false;
                    };
                    readonly account: "{data.website_id}";
                };
                readonly actions: readonly [{
                    readonly name: "get_website";
                    readonly request: "GET /website/{website_id}";
                    readonly summary: "Read the configured website's ID, name, domain, custom logo URL, and verification and institutional flags.";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.crisp.chat/guides/rest-api/authentication/plugin-token/"];
                readonly quote: "Authorization: Basic BASE64(identifier:key)";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.crisp.chat/references/rest-api/v1/", "https://docs.crisp.chat/guides/rest-api/authentication/plugin-token/"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.crisp_owner_read_receipt";
            readonly detail: "A live read needs a valid plugin keypair and a website where that plugin is installed.";
        }];
    };
};
export default _default;
