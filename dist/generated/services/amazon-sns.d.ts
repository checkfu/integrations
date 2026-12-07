declare const _default: {
    readonly format: 1;
    readonly id: "amazon-sns";
    readonly name: "Amazon SNS";
    readonly reference: {
        readonly domain: "aws.amazon.com";
        readonly categories: readonly ["communications", "messaging"];
        readonly credentials: {
            readonly aws_role_session: {
                readonly type: "secret";
                readonly label: "AWS temporary role credentials";
                readonly permissions: "Use an IAM role with sns:GetTopicAttributes limited to the intended topic for a read-only check.";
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
                readonly url: "https://docs.aws.amazon.com/sns/latest/api/";
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.aws.amazon.com/sns/latest/dg/infrastructure-security.html", "https://docs.aws.amazon.com/sns/latest/dg/sns-using-temporary-credentials.html"];
                readonly quote: "You must sign requests using both an access key ID and a secret access key associated with an IAM principal.";
            };
            readonly session_token: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.aws.amazon.com/sns/latest/dg/sns-using-temporary-credentials.html"];
                readonly quote: "Include the X-Amz-Security-Token in your request header";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.aws.amazon.com/general/latest/gr/sns.html", "https://docs.aws.amazon.com/sns/latest/api/API_GetTopicAttributes.html", "https://docs.aws.amazon.com/service-authorization/latest/reference/list_sns.html"];
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.aws.amazon.com/sns/latest/dg/http-notification-json.html", "https://docs.aws.amazon.com/sns/latest/dg/sns-verify-signature-of-message.html", "https://docs.aws.amazon.com/sns/latest/dg/sns-verify-signature-of-message-configure-message-signature.html"];
                readonly quote: "Always retrieve the signing certificate using HTTPS";
            };
            readonly subscriptions: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.aws.amazon.com/sns/latest/api/API_Subscribe.html", "https://docs.aws.amazon.com/sns/latest/api/API_ConfirmSubscription.html", "https://docs.aws.amazon.com/sns/latest/api/API_Unsubscribe.html"];
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.aws.amazon.com/sns/latest/api/", "https://aws.amazon.com/sns/", "https://awslabs.github.io/mcp/servers/amazon-sns-sqs-mcp-server"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.aws_sigv4";
            readonly detail: "GetTopicAttributes is an AWS Query operation returning XML. The host needs Signature Version 4 and temporary AWS role credential custody before it can qualify this read.";
        }, {
            readonly surface: "events";
            readonly needs: "events.sns_certificate_delivery";
            readonly detail: "SNS signs canonical JSON field values using an AWS certificate and RSA. A host needs verified certificate retrieval and trust checks, signed topic matching, and confirmation delivery handling.";
        }, {
            readonly surface: "events";
            readonly needs: "events.sns_subscription_confirmation";
            readonly detail: "SNS exposes Subscribe, ConfirmSubscription, and Unsubscribe. HTTP subscriptions require a confirmation message. The host must validate the signed message and confirm the intended topic.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.sns_vendor_endpoint";
            readonly detail: "AWS publishes an SNS and SQS MCP server that runs locally with AWS credentials. A first-party hosted SNS-specific endpoint remains unverified.";
        }];
    };
};
export default _default;
