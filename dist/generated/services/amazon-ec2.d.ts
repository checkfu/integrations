declare const _default: {
    readonly format: 1;
    readonly id: "amazon-ec2";
    readonly name: "Amazon EC2";
    readonly reference: {
        readonly domain: "aws.amazon.com";
        readonly categories: readonly ["infrastructure"];
        readonly credentials: {
            readonly aws_role_session: {
                readonly type: "secret";
                readonly label: "AWS temporary role credentials";
                readonly permissions: "Grant only ec2:DescribeInstanceTypes with Resource set to '*' and restrict ec2:Region to the intended Region. IAM does not support resource ARNs for this action. Pin the requested instance type in the request.";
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
                readonly url: "https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeInstanceTypes.html";
            };
        };
        readonly sources: {
            readonly signing: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.aws.amazon.com/ec2/latest/devguide/Query-Requests.html", "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_temp_use-resources.html"];
                readonly quote: "You add the session token to an HTTP header or to a query string parameter named X-Amz-Security-Token.";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeInstanceTypes.html", "https://docs.aws.amazon.com/general/latest/gr/ec2-service.html", "https://docs.aws.amazon.com/service-authorization/latest/reference/list_ec2.html", "https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/client/ec2/command/DescribeInstanceTypesCommand/"];
                readonly quote: "Describes the specified instance types.";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/automating_with_eventbridge.html"];
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.aws.amazon.com/agent-toolkit/latest/userguide/getting-started-aws-mcp-server.html", "https://docs.aws.amazon.com/signin/latest/userguide/aws-mcp-server.html"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.aws_sigv4";
            readonly detail: "A bounded EC2 Query request targets ec2.us-east-1.amazonaws.com with Action=DescribeInstanceTypes, Version=2016-11-15 and InstanceType.1=t3.micro. Omitting the type can return all types for the requested Region. The XML response describes the instance type's compute, memory, network and storage capabilities. Require temporary session signing, XML handling and an owner receipt matching the literal type. DryRun can independently test permission by returning DryRunOperation.";
        }, {
            readonly surface: "events";
            readonly needs: "events.ec2_eventbridge";
            readonly detail: "EC2 publishes instance state changes and other supported events to EventBridge. A direct EC2-signed HTTP callback remains unverified.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.aws_approved_oauth";
            readonly detail: "The shared managed AWS MCP server offers AWS Sign-In OAuth for approved clients or SigV4 and applies the caller's IAM permissions. A catalog connection limited to the intended EC2 read remains unqualified.";
        }];
    };
};
export default _default;
