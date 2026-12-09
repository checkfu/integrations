export default {
    "format": 1,
    "id": "clearbit",
    "name": "Clearbit",
    "reference": {
        "domain": "clearbit.com",
        "categories": [
            "sales",
            "marketing"
        ],
        "credentials": {},
        "surfaces": {
            "api": {
                "type": "discovery",
                "url": "https://clearbit.com/changelog"
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-08",
                "from": [
                    "https://help.clearbit.com/hc/en-us/articles/6045527495191-How-Do-I-Access-My-Clearbit-API-Key"
                ],
                "quote": "Only account Admins can view API keys"
            },
            "lifecycle": {
                "read": "2026-12-08",
                "from": [
                    "https://clearbit.com/changelog",
                    "https://help.clearbit.com/hc/en-us/articles/31990018203031-Clearbit-Free-Tools-Sunset-April-30th-2025",
                    "https://knowledge.hubspot.com/records/get-started-with-data-enrichment"
                ]
            },
            "events": {
                "read": "2026-12-08",
                "from": [
                    "https://help.clearbit.com/hc/en-us/articles/360022031574-Set-Up-an-Audience-Webhook-Destination"
                ],
                "quote": "enter the URL you want Clearbit to send the JSON payload to"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.clearbit_retained_account_receipt",
                "detail": "Existing eligible accounts created in 2023 or earlier can retrieve their key as an account admin. Free tools and the public Logo API have sunset. Paid Company Enrichment and Name to Domain are listed for retained customers. A protected, non-enriching credential check and an owner receipt are still needed. HubSpot offers data enrichment inside eligible HubSpot accounts, with its own subscription and permission requirements."
            },
            {
                "surface": "events",
                "needs": "events.clearbit_audience_delivery_proof",
                "detail": "The audience destination setup documents a JSON delivery URL. Its sender proof, event identity and lifecycle remain unverified."
            }
        ]
    }
};
