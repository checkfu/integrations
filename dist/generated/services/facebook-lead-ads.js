export default {
    "format": 1,
    "id": "facebook-lead-ads",
    "name": "Facebook Lead Ads",
    "reference": {
        "domain": "facebook.com",
        "categories": [
            "marketing"
        ],
        "credentials": {},
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://developers.facebook.com/documentation/ads-commerce/marketing-api/guides/lead-ads/retrieving"
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.facebook.com/documentation/ads-commerce/marketing-api/guides/lead-ads/retrieving",
                    "https://developers.facebook.com/documentation/development/graph-api/changelog",
                    "https://github.com/fbsamples/lead-ads-webhook-sample/blob/main/postman/FB%20Lead%20Ads%20%28Part%201%20-%20The%20Webhook%29.postman_collection.json"
                ]
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.facebook.com/docs/graph-api/webhooks/getting-started/webhooks-for-leadgen/",
                    "https://developers.facebook.com/docs/graph-api/webhooks/getting-started",
                    "https://developers.facebook.com/documentation/ads-commerce/conversions-api/conversion-leads-integration/crm-integration/1-connecting-your-crm-with-lead-ads"
                ],
                "quote": "include the signature in the request's X-Hub-Signature-256 header, preceded with sha256=."
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.lead_permission_fixture",
                "detail": "The Page webhook workflow uses a Page token and a configured Lead Ads form to qualify leads_retrieval. A qualified user token can also read leads. Reading the Page identity only checks the token."
            },
            {
                "surface": "events",
                "needs": "events.lead_identifier_precision",
                "detail": "Example notifications encode lead IDs as JSON numbers. Meta documents 15 to 17 digit lead IDs. Validate lossless IDs and signed deliveries before activating this source."
            }
        ]
    }
};
