export default {
    "format": 1,
    "id": "amazon-ses",
    "name": "Amazon SES",
    "reference": {
        "domain": "aws.amazon.com",
        "categories": [
            "email"
        ],
        "credentials": {},
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://docs.aws.amazon.com/ses/latest/APIReference-V2/Welcome.html"
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.aws.amazon.com/ses/latest/APIReference-V2/Welcome.html",
                    "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_sigv.html",
                    "https://docs.aws.amazon.com/ses/latest/APIReference-V2/API_GetConfigurationSet.html",
                    "https://docs.aws.amazon.com/general/latest/gr/ses.html"
                ],
                "quote": "Authentication information that you send in a request must include a signature."
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.aws.amazon.com/ses/latest/APIReference-V2/API_CreateConfigurationSetEventDestination.html"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.sigv4",
                "detail": "Sign for service ses in the selected region. GetConfigurationSet can check permission on a single known configuration set."
            },
            {
                "surface": "events",
                "needs": "events.aws_destination",
                "detail": "Configuration-set events are published to AWS destinations such as SNS and EventBridge."
            }
        ]
    }
};
