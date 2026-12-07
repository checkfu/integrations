export default {
    "format": 1,
    "id": "amazon-s3",
    "name": "Amazon S3",
    "reference": {
        "domain": "aws.amazon.com",
        "categories": [
            "files",
            "infrastructure"
        ],
        "credentials": {},
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://docs.aws.amazon.com/AmazonS3/latest/API/"
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.aws.amazon.com/AmazonS3/latest/API/",
                    "https://docs.aws.amazon.com/AmazonS3/latest/developerguide/sig-v4-authenticating-requests.html",
                    "https://docs.aws.amazon.com/AmazonS3/latest/API/API_HeadObject.html"
                ],
                "quote": "Amazon S3 supports Signature Version 4, a protocol for authenticating inbound API requests to AWS services, in all AWS Regions."
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.aws.amazon.com/AmazonS3/latest/userguide/notification-how-to-event-types-and-destinations.html"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.sigv4",
                "detail": "Signed S3 requests need SigV4, exact object-key path handling, and the bucket's regional endpoint."
            },
            {
                "surface": "events",
                "needs": "events.aws_destination",
                "detail": "Bucket notifications target SNS, SQS, Lambda, or EventBridge."
            }
        ]
    }
};
