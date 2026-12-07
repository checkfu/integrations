export default {
    "format": 1,
    "id": "amazon-sqs",
    "name": "Amazon SQS",
    "reference": {
        "domain": "aws.amazon.com",
        "categories": [
            "messaging",
            "infrastructure"
        ],
        "credentials": {},
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://docs.aws.amazon.com/AWSSimpleQueueService/latest/APIReference/Welcome.html"
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.aws.amazon.com/AWSSimpleQueueService/latest/APIReference/Welcome.html",
                    "https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-api-request-authentication.html",
                    "https://docs.aws.amazon.com/AWSSimpleQueueService/latest/APIReference/API_GetQueueAttributes.html"
                ],
                "quote": "When you create new applications that use Amazon SQS, use Signature Version 4."
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.sigv4",
                "detail": "Requests need per-request signatures for the queue's region. GetQueueAttributes can check read access on a designated queue."
            }
        ]
    }
};
