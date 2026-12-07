export default {
    "format": 1,
    "id": "aws-lambda",
    "name": "AWS Lambda",
    "reference": {
        "domain": "aws.amazon.com",
        "categories": [
            "hosting",
            "infrastructure"
        ],
        "credentials": {},
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://docs.aws.amazon.com/lambda/latest/api/Welcome.html"
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.aws.amazon.com/lambda/latest/api/Welcome.html",
                    "https://docs.aws.amazon.com/lambda/latest/api/API_GetAccountSettings.html",
                    "https://docs.aws.amazon.com/general/latest/gr/lambda-service.html",
                    "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_sigv.html"
                ],
                "quote": "When making the API calls, you will need to authenticate your request by providing a signature. Lambda supports signature version 4."
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.sigv4",
                "detail": "Requests require SigV4 for the selected region. GetAccountSettings provides a read-only permission check once signed requests are supported."
            }
        ]
    }
};
