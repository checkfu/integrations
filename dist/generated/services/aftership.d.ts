declare const _default: {
    readonly format: 1;
    readonly id: "aftership";
    readonly name: "AfterShip";
    readonly reference: {
        readonly domain: "aftership.com";
        readonly categories: readonly ["commerce"];
        readonly settings: readonly [{
            readonly id: "courier";
            readonly label: "One AfterShip courier code";
            readonly placeholder: "ups-api";
            readonly pattern: "^[a-z0-9-]{1,64}$";
            readonly help: "Choose one carrier identifier. Comma-separated lists are excluded.";
        }];
        readonly credentials: {
            readonly tracking_key: {
                readonly type: "secret";
                readonly label: "AfterShip Tracking API key";
                readonly permissions: "Tracking API access is available on Premium, Enterprise, and eligible trials. Use a key restricted to Tracking and courier reads where configured. The request reads one carrier's metadata and asks whether it is active. The key can have wider API grants depending on its configuration.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Tracking API key";
                    readonly secret: true;
                    readonly help: "In AfterShip Tracking create a key using the API Key authentication mode for this read.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://api.aftership.com/tracking/2026-07";
                readonly url: "https://www.aftership.com/docs/tracking/ukw8ouy82dp1k-get-couriers";
                readonly headers: {
                    readonly "Content-Type": "application/json";
                };
                readonly accepts: readonly [{
                    readonly credential: "tracking_key";
                    readonly send: {
                        readonly header: "as-api-key";
                        readonly value: "{token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /couriers?active=true&slug={courier}";
                    readonly expect: {
                        readonly "meta.code": 200;
                    };
                    readonly response_fields: readonly ["data.total", "data.couriers"];
                };
                readonly actions: readonly [{
                    readonly name: "get_active_courier";
                    readonly request: "GET /couriers?active=true&slug={courier}";
                    readonly summary: "Look up one activated courier. The result contains carrier metadata, including supported languages and configuration field names when available. A successful lookup may return no matching courier.";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://www.aftership.com/docs/tracking/ukw8ouy82dp1k-get-couriers", "https://www.aftership.com/docs/tracking/fcd9acb5f448a-api-overview"];
                readonly quote: "get user activated couriers";
            };
            readonly authentication: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://www.aftership.com/docs/tracking/2026-07/quickstart/authentication", "https://support.aftership.com/en/tracking/articles/15441923-learn-more-about-aftership-api", "https://support.aftership.com/en/tracking/articles/15703637-which-aftership-tracking-plans-include-api-access-for-shipment-tracking"];
                readonly quote: "The API key retrieved from the developer portal";
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://www.aftership.com/docs/post-purchase-mcp/overview", "https://mcp.aftership.com/.well-known/oauth-protected-resource/post-purchase", "https://accounts.aftership.com/auth/realms/business/.well-known/openid-configuration"];
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://www.aftership.com/docs/tracking/2026-07/webhook/webhook-signature", "https://www.aftership.com/docs/tracking/2026-07/webhook/webhook-specifications", "https://www.aftership.com/docs/tracking/webhook/webhook-overview"];
                readonly quote: "Each webhook request includes a aftership-hmac-sha256 header.";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.aftership_owner_courier_receipt";
            readonly detail: "The anonymous active single-courier request returned HTTP 401 with meta code 401. A valid Tracking key and its 200 envelope remain owner checks. Empty courier lists can be valid and the form does not infer account identity. The broader OpenAPI document and shipment records are outside this action.";
        }, {
            readonly surface: "events";
            readonly needs: "events.aftership_signed_delivery_and_lifecycle";
            readonly detail: "The Tracking format documents an HMAC over the raw body and a signed event_id. Its published reference uses a placeholder signature. A full signed receipt, freshness and retry behavior, and API-based registration and removal remain unqualified.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.aftership_post_purchase_owner_consent";
            readonly detail: "The managed Post-Purchase server at https://mcp.aftership.com/post-purchase requires organization sign-in and access to the active products. Anonymous initialization returned 401. Its resource metadata identifies the AfterShip account issuer, whose OIDC metadata advertises S256. Available tools include shipment and customer reads and returns writes. Owner registration, consent, and tool policy remain unqualified.";
        }];
    };
};
export default _default;
