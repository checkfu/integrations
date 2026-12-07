export default {
    "format": 1,
    "id": "amazon-textract",
    "name": "Amazon Textract",
    "reference": {
        "domain": "aws.amazon.com",
        "categories": [
            "documents",
            "infrastructure"
        ],
        "credentials": {},
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://docs.aws.amazon.com/textract/latest/APIReference/welcome.html"
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.aws.amazon.com/textract/latest/APIReference/welcome.html",
                    "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_sigv.html",
                    "https://docs.aws.amazon.com/textract/latest/APIReference/API_ListAdapters.html",
                    "https://docs.aws.amazon.com/general/latest/gr/textract.html"
                ],
                "quote": "Authentication information that you send in a request must include a signature."
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.sigv4",
                "detail": "Workloads need a region-scoped SigV4 request. In a region that supports adapters, listing one adapter can check read access without submitting a document."
            }
        ]
    }
};
