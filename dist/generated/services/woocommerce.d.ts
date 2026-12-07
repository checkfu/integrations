declare const _default: {
    readonly format: 1;
    readonly id: "woocommerce";
    readonly name: "WooCommerce";
    readonly reference: {
        readonly domain: "woocommerce.com";
        readonly categories: readonly ["commerce"];
        readonly settings: readonly [{
            readonly id: "host";
            readonly label: "WooCommerce store hostname";
            readonly placeholder: "store.example.com";
            readonly help: "Use a store serving /wp-json at the site root. Select a WordPress permalink structure other than Plain.";
            readonly host: {
                readonly owner_named: true;
            };
        }];
        readonly credentials: {
            readonly read_key: {
                readonly type: "secret";
                readonly label: "WooCommerce REST API Read key";
                readonly permissions: "Read what the associated WordPress user can access. Create a Read key under WooCommerce Settings, Advanced, REST API.";
                readonly fields: readonly [{
                    readonly id: "consumer_key";
                    readonly label: "Consumer key";
                    readonly secret: true;
                }, {
                    readonly id: "consumer_secret";
                    readonly label: "Consumer secret";
                    readonly secret: true;
                }];
            };
            readonly webhook_secret: {
                readonly type: "secret";
                readonly label: "Webhook signing secret";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "Webhook secret";
                    readonly secret: true;
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://{host}";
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
                    readonly request: "GET /wp-json/wc/v3/products?per_page=1&status=publish&_fields=id";
                };
                readonly actions: readonly [{
                    readonly name: "list_published_products";
                    readonly request: "GET /wp-json/wc/v3/products?per_page=10&status=publish";
                    readonly summary: "List up to ten published products in this store.";
                }];
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "webhook_secret";
                }];
                readonly verify: {
                    readonly type: "hmac_sha256";
                    readonly encoding: "base64";
                    readonly header: "X-WC-Webhook-Signature";
                    readonly header_format: "{signature}";
                    readonly signed_content: "{body}";
                };
                readonly event_type: "{header.X-WC-Webhook-Topic}";
                readonly event_id: "{header.X-WC-Webhook-Delivery-ID}";
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developer.woocommerce.com/docs/apis/rest-api/authentication", "https://woocommerce.com/document/woocommerce-rest-api/"];
                readonly quote: "the REST API Consumer Key as the username and the REST API Consumer Secret as the password.";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developer.woocommerce.com/docs/apis/rest-api/", "https://developer.wordpress.org/reference/functions/get_rest_url/", "https://developer.woocommerce.com/docs/apis/rest-api/v3/products/", "https://developer.wordpress.org/rest-api/using-the-rest-api/global-parameters/"];
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developer.woocommerce.com/docs/apis/rest-api/v3/webhooks/", "https://woocommerce.com/document/webhooks/"];
                readonly quote: "a base64 encoded HMAC-SHA256 hash of the payload.";
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developer.woocommerce.com/docs/features/mcp/"];
                readonly quote: "Remote HTTP connections authenticate using a WordPress username and an Application Password.";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "events";
            readonly needs: "events.unsigned_activation_ping";
            readonly detail: "Store setup needs a response to the initial unsigned ping. Delivery verification awaits an independent vendor fixture with a known signing key.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.store_probe";
            readonly detail: "The developer-preview MCP endpoint needs the WordPress MCP Adapter and a configured store for qualification.";
        }];
    };
};
export default _default;
