export default {
    "format": 1,
    "id": "amazon-sns",
    "name": "Amazon SNS",
    "reference": {
        "domain": "aws.amazon.com",
        "categories": [
            "communications",
            "messaging"
        ],
        "credentials": {
            "aws_role_session": {
                "type": "secret",
                "label": "AWS temporary role credentials",
                "permissions": "Use an IAM role with sns:GetTopicAttributes limited to the intended topic for a read-only check.",
                "fields": [
                    {
                        "id": "access_key_id",
                        "label": "Access key ID",
                        "secret": false
                    },
                    {
                        "id": "secret_access_key",
                        "label": "Secret access key",
                        "secret": true
                    },
                    {
                        "id": "session_token",
                        "label": "Session token",
                        "secret": true
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://docs.aws.amazon.com/sns/latest/api/"
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.aws.amazon.com/sns/latest/dg/infrastructure-security.html",
                    "https://docs.aws.amazon.com/sns/latest/dg/sns-using-temporary-credentials.html"
                ],
                "quote": "You must sign requests using both an access key ID and a secret access key associated with an IAM principal."
            },
            "session_token": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.aws.amazon.com/sns/latest/dg/sns-using-temporary-credentials.html"
                ],
                "quote": "Include the X-Amz-Security-Token in your request header"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.aws.amazon.com/general/latest/gr/sns.html",
                    "https://docs.aws.amazon.com/sns/latest/api/API_GetTopicAttributes.html",
                    "https://docs.aws.amazon.com/service-authorization/latest/reference/list_sns.html"
                ]
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.aws.amazon.com/sns/latest/dg/http-notification-json.html",
                    "https://docs.aws.amazon.com/sns/latest/dg/sns-verify-signature-of-message.html",
                    "https://docs.aws.amazon.com/sns/latest/dg/sns-verify-signature-of-message-configure-message-signature.html"
                ],
                "quote": "Always retrieve the signing certificate using HTTPS"
            },
            "subscriptions": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.aws.amazon.com/sns/latest/api/API_Subscribe.html",
                    "https://docs.aws.amazon.com/sns/latest/api/API_ConfirmSubscription.html",
                    "https://docs.aws.amazon.com/sns/latest/api/API_Unsubscribe.html"
                ]
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.aws.amazon.com/sns/latest/api/",
                    "https://aws.amazon.com/sns/",
                    "https://awslabs.github.io/mcp/servers/amazon-sns-sqs-mcp-server"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.aws_sigv4",
                "detail": "GetTopicAttributes is an AWS Query operation returning XML. The host needs Signature Version 4 and temporary AWS role credential custody before it can qualify this read."
            },
            {
                "surface": "events",
                "needs": "events.sns_certificate_delivery",
                "detail": "SNS signs canonical JSON field values using an AWS certificate and RSA. A host needs verified certificate retrieval and trust checks, signed topic matching, and confirmation delivery handling."
            },
            {
                "surface": "events",
                "needs": "events.sns_subscription_confirmation",
                "detail": "SNS exposes Subscribe, ConfirmSubscription, and Unsubscribe. HTTP subscriptions require a confirmation message. The host must validate the signed message and confirm the intended topic."
            },
            {
                "surface": "mcp",
                "needs": "mcp.sns_vendor_endpoint",
                "detail": "AWS publishes an SNS and SQS MCP server that runs locally with AWS credentials. A first-party hosted SNS-specific endpoint remains unverified."
            }
        ]
    }
};
