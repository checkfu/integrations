declare const _default: {
    readonly format: 1;
    readonly id: "amazon-redshift";
    readonly name: "Amazon Redshift";
    readonly reference: {
        readonly domain: "aws.amazon.com";
        readonly categories: readonly ["databases", "infrastructure"];
        readonly credentials: {
            readonly aws_role_session: {
                readonly type: "secret";
                readonly label: "AWS temporary role credentials";
                readonly permissions: "Scope redshift:DescribeLoggingStatus to the ARN of the selected provisioned cluster in the intended account and Region.";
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
                readonly url: "https://docs.aws.amazon.com/redshift/latest/APIReference/API_DescribeLoggingStatus.html";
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
                readonly from: readonly ["https://docs.aws.amazon.com/redshift/latest/APIReference/API_DescribeLoggingStatus.html", "https://docs.aws.amazon.com/general/latest/gr/redshift-service.html", "https://docs.aws.amazon.com/service-authorization/latest/reference/list_redshift.html", "https://docs.aws.amazon.com/redshift/latest/mgmt/db-auditing.html", "https://raw.githubusercontent.com/aws/aws-sdk-js-v3/main/clients/client-redshift/src/schemas/schemas_0.ts"];
                readonly quote: "Describes whether information, such as queries and connection attempts, is being logged for the specified Amazon Redshift cluster.";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.aws.amazon.com/eventbridge/latest/ref/events-ref-redshift.html", "https://docs.aws.amazon.com/redshift/latest/mgmt/event-subscribe.html"];
                readonly quote: "Amazon Redshift sends service events directly to EventBridge, as well as via AWS CloudTrail.";
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://awslabs.github.io/mcp/servers/redshift-mcp-server", "https://docs.aws.amazon.com/agent-toolkit/latest/userguide/getting-started-aws-mcp-server.html", "https://docs.aws.amazon.com/signin/latest/userguide/aws-mcp-server.html"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.aws_sigv4";
            readonly detail: "DescribeLoggingStatus uses the AWS Query API with Action=DescribeLoggingStatus, Version=2012-12-01 and one explicit ClusterIdentifier at the cluster's regional endpoint. The XML response reports whether audit logging is enabled and can include log exports, an S3 bucket and prefix, S3 Tables publishing status, and delivery times or errors. It returns no log contents or database rows. Qualification requires temporary session signing, XML handling and an owner receipt under the one-cluster IAM grant.";
        }, {
            readonly surface: "events";
            readonly needs: "events.redshift_aws_destination";
            readonly detail: "Redshift delivers events through EventBridge and AWS CloudTrail. Provisioned cluster event subscriptions publish filtered events to SNS, which can separately deliver them to HTTP subscribers. A direct Redshift-signed callback remains unverified.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.aws_approved_oauth";
            readonly detail: "The local AWS Labs Redshift MCP server discovers warehouses and can execute SQL. The shared managed AWS MCP server offers AWS Sign-In OAuth for approved clients or SigV4. Approved enrollment and IAM scope for the bounded control-plane read remain unverified.";
        }];
    };
};
export default _default;
