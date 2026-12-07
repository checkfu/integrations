declare const _default: {
    readonly format: 1;
    readonly id: "facebook-lead-ads";
    readonly name: "Facebook Lead Ads";
    readonly reference: {
        readonly domain: "facebook.com";
        readonly categories: readonly ["marketing"];
        readonly credentials: {};
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://developers.facebook.com/documentation/ads-commerce/marketing-api/guides/lead-ads/retrieving";
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.facebook.com/documentation/ads-commerce/marketing-api/guides/lead-ads/retrieving", "https://developers.facebook.com/documentation/development/graph-api/changelog", "https://github.com/fbsamples/lead-ads-webhook-sample/blob/main/postman/FB%20Lead%20Ads%20%28Part%201%20-%20The%20Webhook%29.postman_collection.json"];
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.facebook.com/docs/graph-api/webhooks/getting-started/webhooks-for-leadgen/", "https://developers.facebook.com/docs/graph-api/webhooks/getting-started", "https://developers.facebook.com/documentation/ads-commerce/conversions-api/conversion-leads-integration/crm-integration/1-connecting-your-crm-with-lead-ads"];
                readonly quote: "include the signature in the request's X-Hub-Signature-256 header, preceded with sha256=.";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.lead_permission_fixture";
            readonly detail: "The Page webhook workflow uses a Page token and a configured Lead Ads form to qualify leads_retrieval. A qualified user token can also read leads. Reading the Page identity only checks the token.";
        }, {
            readonly surface: "events";
            readonly needs: "events.lead_identifier_precision";
            readonly detail: "Example notifications encode lead IDs as JSON numbers. Meta documents 15 to 17 digit lead IDs. Validate lossless IDs and signed deliveries before activating this source.";
        }];
    };
};
export default _default;
