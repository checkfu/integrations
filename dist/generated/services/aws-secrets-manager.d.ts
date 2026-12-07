declare const _default: {
    readonly format: 1;
    readonly id: "aws-secrets-manager";
    readonly name: "AWS Secrets Manager";
    readonly reference: {
        readonly domain: "aws.amazon.com";
        readonly categories: readonly ["infrastructure"];
        readonly credentials: {
            readonly aws_role_session: {
                readonly type: "secret";
                readonly label: "AWS temporary role credentials";
                readonly permissions: "Scope secretsmanager:DescribeSecret to the complete ARN of the one secret whose metadata is needed.";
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
                readonly url: "https://docs.aws.amazon.com/secretsmanager/latest/apireference/API_DescribeSecret.html";
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_temp_use-resources.html", "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_sigv-signing-elements.html"];
                readonly quote: "You add the session token to an HTTP header or to a query string parameter named X-Amz-Security-Token.";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.aws.amazon.com/secretsmanager/latest/apireference/API_DescribeSecret.html", "https://docs.aws.amazon.com/general/latest/gr/asm.html", "https://docs.aws.amazon.com/service-authorization/latest/reference/list_secretsmanager.html", "https://aws.amazon.com/secrets-manager/pricing/"];
                readonly quote: "X-Amz-Target: secretsmanager.DescribeSecret";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.aws.amazon.com/secretsmanager/latest/userguide/secret-event-notifications.html", "https://docs.aws.amazon.com/secretsmanager/latest/userguide/monitoring-eventbridge.html"];
                readonly quote: "Secrets Manager publishes events to Amazon EventBridge when staging labels change on your secrets.";
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.aws.amazon.com/agent-toolkit/latest/userguide/getting-started-aws-mcp-server.html", "https://docs.aws.amazon.com/agent-toolkit/latest/userguide/security_iam_service-with-iam.html", "https://docs.aws.amazon.com/signin/latest/userguide/aws-mcp-server.html", "https://aws-mcp.us-east-1.api.aws/.well-known/oauth-protected-resource/mcp", "https://us-east-1.oauth.signin.aws/.well-known/oauth-authorization-server"];
                readonly quote: "Only approved agents can register through Dynamic Client Registration (DCR).";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.aws_sigv4";
            readonly detail: "DescribeSecret sends a SigV4-signed AWS JSON 1.1 POST to the regional Secrets Manager endpoint. Its SecretId can be a name or ARN, and AWS recommends a complete ARN over a partial one. The operation returns metadata such as rotation settings, tags, and version labels for one secret. Qualification requires signed requests with managed role credentials and a response constrained to the intended metadata. AWS bills Secrets Manager API calls separately from secret storage.";
        }, {
            readonly surface: "events";
            readonly needs: "events.secrets_manager_eventbridge";
            readonly detail: "Secrets Manager publishes native Secret Label Updated events to the default EventBridge bus. CloudTrail-backed rules can match API changes. A direct Secrets Manager webhook and verification contract remain unverified.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.aws_approved_oauth";
            readonly detail: "The shared AWS MCP Server applies downstream IAM permissions. Public resource metadata names the AWS Sign-In issuer, which advertises S256. AWS dynamic registration requires an approved client and public redirects. A catalog connection would need approved enrollment and a policy limited to DescribeSecret for the intended ARN.";
        }];
    };
};
export default _default;
