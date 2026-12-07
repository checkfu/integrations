export default {
    "format": 1,
    "id": "amazon-redshift",
    "name": "Amazon Redshift",
    "reference": {
        "domain": "aws.amazon.com",
        "categories": [
            "databases",
            "infrastructure"
        ],
        "credentials": {
            "aws_role_session": {
                "type": "secret",
                "label": "AWS temporary role credentials",
                "permissions": "Scope redshift:DescribeLoggingStatus to the ARN of the selected provisioned cluster in the intended account and Region.",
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
                "url": "https://docs.aws.amazon.com/redshift/latest/APIReference/API_DescribeLoggingStatus.html"
            }
        },
        "sources": {
            "signing": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_temp_use-resources.html",
                    "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_sigv-signing-elements.html"
                ],
                "quote": "You add the session token to an HTTP header or to a query string parameter named X-Amz-Security-Token."
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.aws.amazon.com/redshift/latest/APIReference/API_DescribeLoggingStatus.html",
                    "https://docs.aws.amazon.com/general/latest/gr/redshift-service.html",
                    "https://docs.aws.amazon.com/service-authorization/latest/reference/list_redshift.html",
                    "https://docs.aws.amazon.com/redshift/latest/mgmt/db-auditing.html",
                    "https://raw.githubusercontent.com/aws/aws-sdk-js-v3/main/clients/client-redshift/src/schemas/schemas_0.ts"
                ],
                "quote": "Describes whether information, such as queries and connection attempts, is being logged for the specified Amazon Redshift cluster."
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.aws.amazon.com/eventbridge/latest/ref/events-ref-redshift.html",
                    "https://docs.aws.amazon.com/redshift/latest/mgmt/event-subscribe.html"
                ],
                "quote": "Amazon Redshift sends service events directly to EventBridge, as well as via AWS CloudTrail."
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://awslabs.github.io/mcp/servers/redshift-mcp-server",
                    "https://docs.aws.amazon.com/agent-toolkit/latest/userguide/getting-started-aws-mcp-server.html",
                    "https://docs.aws.amazon.com/signin/latest/userguide/aws-mcp-server.html"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.aws_sigv4",
                "detail": "DescribeLoggingStatus uses the AWS Query API with Action=DescribeLoggingStatus, Version=2012-12-01 and one explicit ClusterIdentifier at the cluster's regional endpoint. The XML response reports whether audit logging is enabled and can include log exports, an S3 bucket and prefix, S3 Tables publishing status, and delivery times or errors. It returns no log contents or database rows. Qualification requires temporary session signing, XML handling and an owner receipt under the one-cluster IAM grant."
            },
            {
                "surface": "events",
                "needs": "events.redshift_aws_destination",
                "detail": "Redshift delivers events through EventBridge and AWS CloudTrail. Provisioned cluster event subscriptions publish filtered events to SNS, which can separately deliver them to HTTP subscribers. A direct Redshift-signed callback remains unverified."
            },
            {
                "surface": "mcp",
                "needs": "mcp.aws_approved_oauth",
                "detail": "The local AWS Labs Redshift MCP server discovers warehouses and can execute SQL. The shared managed AWS MCP server offers AWS Sign-In OAuth for approved clients or SigV4. Approved enrollment and IAM scope for the bounded control-plane read remain unverified."
            }
        ]
    }
};
