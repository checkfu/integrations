export default {
    "format": 1,
    "id": "amazon-dynamodb",
    "name": "Amazon DynamoDB",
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
                "permissions": "Use an IAM role with dynamodb:DescribeTable scoped to the intended table when checking table metadata.",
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
                "url": "https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/Welcome.html"
            }
        },
        "sources": {
            "signing": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Programming.LowLevelAPI.html",
                    "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_sigv.html"
                ],
                "quote": "every HTTP(S) request must be correctly formatted and carry a valid digital signature."
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/API_DescribeTable.html",
                    "https://docs.aws.amazon.com/general/latest/gr/ddb.html",
                    "https://docs.aws.amazon.com/service-authorization/latest/reference/list_amazondynamodb.html"
                ],
                "quote": "X-Amz-Target: DynamoDB_20120810.DescribeTable"
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Streams.html",
                    "https://docs.aws.amazon.com/lambda/latest/dg/with-ddb.html"
                ]
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://awslabs.github.io/mcp/servers/dynamodb-mcp-server",
                    "https://aws.amazon.com/products/databases/agentic-ai/",
                    "https://aws.amazon.com/blogs/database/supercharging-aws-database-development-with-aws-mcp-servers/"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.aws_sigv4",
                "detail": "DescribeTable posts a table name to the regional DynamoDB endpoint using the AWS JSON 1.0 protocol. Request signing and temporary role credential custody are needed before exposing the read."
            },
            {
                "surface": "events",
                "needs": "events.dynamodb_streams",
                "detail": "DynamoDB Streams publishes item changes through its own stream reading API and supports Lambda event source mappings. A DynamoDB vendor-signed HTTP webhook remains unverified."
            },
            {
                "surface": "mcp",
                "needs": "mcp.dynamodb_vendor_endpoint",
                "detail": "AWS Labs publishes a local DynamoDB data-modeling MCP server. The separate managed AWS MCP server supports DynamoDB through IAM. A hosted endpoint specific to DynamoDB remains unverified."
            }
        ]
    }
};
