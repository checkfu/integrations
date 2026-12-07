export default {
    "format": 1,
    "id": "amazon-cloudwatch",
    "name": "Amazon CloudWatch",
    "reference": {
        "domain": "aws.amazon.com",
        "categories": [
            "infrastructure"
        ],
        "credentials": {
            "aws_role_session": {
                "type": "secret",
                "label": "AWS temporary role credentials",
                "permissions": "Scope cloudwatch:GetDashboard to the ARN of the selected dashboard in the intended account.",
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
                "url": "https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_GetDashboard.html"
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
                    "https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_GetDashboard.html",
                    "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch-protocols-faq.html",
                    "https://raw.githubusercontent.com/aws/aws-sdk-js-v3/main/codegen/sdk-codegen/aws-models/cloudwatch.json",
                    "https://docs.aws.amazon.com/general/latest/gr/cw_region.html",
                    "https://docs.aws.amazon.com/service-authorization/latest/reference/list_cloudwatch.html"
                ],
                "quote": "Displays the details of the dashboard that you specify."
            },
            "bearer": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-OTLP-MetricsBearerTokenAuth.html"
                ]
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch-and-eventbridge.html"
                ]
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://awslabs.github.io/mcp/servers/cloudwatch-mcp-server",
                    "https://docs.aws.amazon.com/agent-toolkit/latest/userguide/getting-started-aws-mcp-server.html",
                    "https://docs.aws.amazon.com/signin/latest/userguide/aws-mcp-server.html"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.aws_sigv4",
                "detail": "GetDashboard reads exactly one configured DashboardName. Dashboards are global within the account, and requests go to an enabled regional monitoring endpoint such as monitoring.us-east-1.amazonaws.com. The current JavaScript v3 SDK uses AWS JSON 1.0, and AWS also documents AWS Query and Smithy RPC v2 CBOR. The response includes DashboardArn, DashboardName and the dashboard body, which may contain widget queries and resource references. Require temporary session signing and a successful owner-authorized response matching the configured dashboard ARN before exposing the read. CloudWatch bearer API keys are limited to documented OTLP ingestion and cannot authorize GetDashboard."
            },
            {
                "surface": "events",
                "needs": "events.cloudwatch_eventbridge",
                "detail": "CloudWatch sends alarm state and configuration changes to EventBridge. A direct CloudWatch-signed HTTP callback remains unverified."
            },
            {
                "surface": "mcp",
                "needs": "mcp.aws_approved_oauth",
                "detail": "The local AWS Labs CloudWatch MCP server includes telemetry and log queries. The shared managed AWS MCP server offers AWS Sign-In OAuth for approved clients or SigV4. Approved enrollment, downstream IAM scope and authenticated tool access remain unverified."
            }
        ]
    }
};
