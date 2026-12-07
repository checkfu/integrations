declare const _default: {
    readonly format: 1;
    readonly id: "amazon-cloudwatch";
    readonly name: "Amazon CloudWatch";
    readonly reference: {
        readonly domain: "aws.amazon.com";
        readonly categories: readonly ["infrastructure"];
        readonly credentials: {
            readonly aws_role_session: {
                readonly type: "secret";
                readonly label: "AWS temporary role credentials";
                readonly permissions: "Scope cloudwatch:GetDashboard to the ARN of the selected dashboard in the intended account.";
                readonly fields: readonly [{
                    readonly id: "access_key_id";
                    readonly label: "Access key ID";
                    readonly secret: false;
                }, {
                    readonly id: "secret_access_key";
                    readonly label: "Secret access key";
                    readonly secret: true;
                }, {
                    readonly id: "session_token";
                    readonly label: "Session token";
                    readonly secret: true;
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_GetDashboard.html";
            };
        };
        readonly sources: {
            readonly signing: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_temp_use-resources.html", "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_sigv-signing-elements.html"];
                readonly quote: "You add the session token to an HTTP header or to a query string parameter named X-Amz-Security-Token.";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_GetDashboard.html", "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch-protocols-faq.html", "https://raw.githubusercontent.com/aws/aws-sdk-js-v3/main/codegen/sdk-codegen/aws-models/cloudwatch.json", "https://docs.aws.amazon.com/general/latest/gr/cw_region.html", "https://docs.aws.amazon.com/service-authorization/latest/reference/list_cloudwatch.html"];
                readonly quote: "Displays the details of the dashboard that you specify.";
            };
            readonly bearer: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-OTLP-MetricsBearerTokenAuth.html"];
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch-and-eventbridge.html"];
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://awslabs.github.io/mcp/servers/cloudwatch-mcp-server", "https://docs.aws.amazon.com/agent-toolkit/latest/userguide/getting-started-aws-mcp-server.html", "https://docs.aws.amazon.com/signin/latest/userguide/aws-mcp-server.html"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.aws_sigv4";
            readonly detail: "GetDashboard reads exactly one configured DashboardName. Dashboards are global within the account, and requests go to an enabled regional monitoring endpoint such as monitoring.us-east-1.amazonaws.com. The current JavaScript v3 SDK uses AWS JSON 1.0, and AWS also documents AWS Query and Smithy RPC v2 CBOR. The response includes DashboardArn, DashboardName and the dashboard body, which may contain widget queries and resource references. Require temporary session signing and a successful owner-authorized response matching the configured dashboard ARN before exposing the read. CloudWatch bearer API keys are limited to documented OTLP ingestion and cannot authorize GetDashboard.";
        }, {
            readonly surface: "events";
            readonly needs: "events.cloudwatch_eventbridge";
            readonly detail: "CloudWatch sends alarm state and configuration changes to EventBridge. A direct CloudWatch-signed HTTP callback remains unverified.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.aws_approved_oauth";
            readonly detail: "The local AWS Labs CloudWatch MCP server includes telemetry and log queries. The shared managed AWS MCP server offers AWS Sign-In OAuth for approved clients or SigV4. Approved enrollment, downstream IAM scope and authenticated tool access remain unverified.";
        }];
    };
};
export default _default;
