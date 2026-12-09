export default {
    "format": 1,
    "id": "expensify",
    "name": "Expensify",
    "reference": {
        "domain": "expensify.com",
        "categories": [
            "accounting"
        ],
        "credentials": {},
        "surfaces": {
            "api": {
                "type": "discovery",
                "url": "https://integrations.expensify.com/Integration-Server/doc/index.html"
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-08",
                "from": [
                    "https://integrations.expensify.com/Integration-Server/doc/index.html"
                ],
                "quote": "OAuth2 partner authentication is currently in private beta."
            },
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://integrations.expensify.com/Integration-Server/doc/",
                    "https://integrations.expensify.com/Integration-Server/InteractiveExport.html"
                ],
                "quote": "requestJobDescription"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.expensify_encoded_job_and_protected_receipt",
                "detail": "Integration Server takes form-encoded requestJobDescription JSON. Its nested credentials hold partnerUserID and partnerUserSecret, or a private-beta OAuth authToken. This needs a reusable transport rule for a nested object encoded inside a form field. The policy getter can restrict a read to one policy ID and explicitly requested fields. Verify that read with an owner. Report export generates artifacts and can mark reports as exported."
            }
        ]
    }
};
