export default {
    "format": 1,
    "id": "amazon-ec2",
    "name": "Amazon EC2",
    "reference": {
        "domain": "aws.amazon.com",
        "categories": [
            "infrastructure"
        ],
        "credentials": {
            "aws_role_session": {
                "type": "secret",
                "label": "AWS temporary role credentials",
                "permissions": "Grant only ec2:DescribeInstanceTypes with Resource set to '*' and restrict ec2:Region to the intended Region. IAM does not support resource ARNs for this action. Pin the requested instance type in the request.",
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
                "url": "https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeInstanceTypes.html"
            }
        },
        "sources": {
            "signing": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.aws.amazon.com/ec2/latest/devguide/Query-Requests.html",
                    "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_temp_use-resources.html"
                ],
                "quote": "You add the session token to an HTTP header or to a query string parameter named X-Amz-Security-Token."
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeInstanceTypes.html",
                    "https://docs.aws.amazon.com/general/latest/gr/ec2-service.html",
                    "https://docs.aws.amazon.com/service-authorization/latest/reference/list_ec2.html",
                    "https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/client/ec2/command/DescribeInstanceTypesCommand/"
                ],
                "quote": "Describes the specified instance types."
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/automating_with_eventbridge.html"
                ]
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.aws.amazon.com/agent-toolkit/latest/userguide/getting-started-aws-mcp-server.html",
                    "https://docs.aws.amazon.com/signin/latest/userguide/aws-mcp-server.html"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.aws_sigv4",
                "detail": "A bounded EC2 Query request targets ec2.us-east-1.amazonaws.com with Action=DescribeInstanceTypes, Version=2016-11-15 and InstanceType.1=t3.micro. Omitting the type can return all types for the requested Region. The XML response describes the instance type's compute, memory, network and storage capabilities. Require temporary session signing, XML handling and an owner receipt matching the literal type. DryRun can independently test permission by returning DryRunOperation."
            },
            {
                "surface": "events",
                "needs": "events.ec2_eventbridge",
                "detail": "EC2 publishes instance state changes and other supported events to EventBridge. A direct EC2-signed HTTP callback remains unverified."
            },
            {
                "surface": "mcp",
                "needs": "mcp.aws_approved_oauth",
                "detail": "The shared managed AWS MCP server offers AWS Sign-In OAuth for approved clients or SigV4 and applies the caller's IAM permissions. A catalog connection limited to the intended EC2 read remains unqualified."
            }
        ]
    }
};
