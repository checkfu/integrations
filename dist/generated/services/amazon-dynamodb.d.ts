declare const _default: {
    readonly format: 1;
    readonly id: "amazon-dynamodb";
    readonly name: "Amazon DynamoDB";
    readonly reference: {
        readonly domain: "aws.amazon.com";
        readonly categories: readonly ["databases", "infrastructure"];
        readonly credentials: {
            readonly aws_role_session: {
                readonly type: "secret";
                readonly label: "AWS temporary role credentials";
                readonly permissions: "Use an IAM role with dynamodb:DescribeTable scoped to the intended table when checking table metadata.";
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
                readonly url: "https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/Welcome.html";
            };
        };
        readonly sources: {
            readonly signing: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Programming.LowLevelAPI.html", "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_sigv.html"];
                readonly quote: "every HTTP(S) request must be correctly formatted and carry a valid digital signature.";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/API_DescribeTable.html", "https://docs.aws.amazon.com/general/latest/gr/ddb.html", "https://docs.aws.amazon.com/service-authorization/latest/reference/list_amazondynamodb.html"];
                readonly quote: "X-Amz-Target: DynamoDB_20120810.DescribeTable";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Streams.html", "https://docs.aws.amazon.com/lambda/latest/dg/with-ddb.html"];
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://awslabs.github.io/mcp/servers/dynamodb-mcp-server", "https://aws.amazon.com/products/databases/agentic-ai/", "https://aws.amazon.com/blogs/database/supercharging-aws-database-development-with-aws-mcp-servers/"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.aws_sigv4";
            readonly detail: "DescribeTable posts a table name to the regional DynamoDB endpoint using the AWS JSON 1.0 protocol. Request signing and temporary role credential custody are needed before exposing the read.";
        }, {
            readonly surface: "events";
            readonly needs: "events.dynamodb_streams";
            readonly detail: "DynamoDB Streams publishes item changes through its own stream reading API and supports Lambda event source mappings. A DynamoDB vendor-signed HTTP webhook remains unverified.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.dynamodb_vendor_endpoint";
            readonly detail: "AWS Labs publishes a local DynamoDB data-modeling MCP server. The separate managed AWS MCP server supports DynamoDB through IAM. A hosted endpoint specific to DynamoDB remains unverified.";
        }];
    };
};
export default _default;
