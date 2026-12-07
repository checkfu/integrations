declare const _default: {
    readonly format: 1;
    readonly id: "aws-iam";
    readonly name: "AWS IAM";
    readonly reference: {
        readonly domain: "aws.amazon.com";
        readonly categories: readonly ["infrastructure"];
        readonly credentials: {
            readonly aws_role_session: {
                readonly type: "secret";
                readonly label: "AWS temporary role credentials";
                readonly permissions: "The account summary read uses iam:GetAccountSummary with Resource set to '*'. Use a role limited to that action.";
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
                readonly url: "https://docs.aws.amazon.com/IAM/latest/APIReference/API_GetAccountSummary.html";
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
                readonly from: readonly ["https://docs.aws.amazon.com/IAM/latest/APIReference/API_GetAccountSummary.html", "https://docs.aws.amazon.com/IAM/latest/UserGuide/programming.html", "https://docs.aws.amazon.com/general/latest/gr/iam-service.html", "https://docs.aws.amazon.com/service-authorization/latest/reference/list_iam.html"];
                readonly quote: "The response is an XML document.";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.aws.amazon.com/eventbridge/latest/ref/events-ref-iam.html"];
                readonly quote: "IAM sends service events to EventBridge via AWS CloudTrail.";
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://awslabs.github.io/mcp/servers/iam-mcp-server", "https://docs.aws.amazon.com/agent-toolkit/latest/userguide/getting-started-aws-mcp-server.html", "https://docs.aws.amazon.com/agent-toolkit/latest/userguide/security_iam_service-with-iam.html", "https://docs.aws.amazon.com/signin/latest/userguide/aws-mcp-server.html", "https://aws-mcp.us-east-1.api.aws/.well-known/oauth-protected-resource/mcp", "https://us-east-1.oauth.signin.aws/.well-known/oauth-authorization-server"];
                readonly quote: "Only approved agents can register through Dynamic Client Registration (DCR).";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.aws_sigv4";
            readonly detail: "GetAccountSummary uses the HTTPS AWS Query API at iam.amazonaws.com in the commercial partition with Action=GetAccountSummary and Version=2010-05-08. The XML SummaryMap contains account-wide counts, quotas, and indicators for MFA and credential presence. It requires SigV4 signing with managed role credentials and XML response handling before it can be exposed as a check.";
        }, {
            readonly surface: "events";
            readonly needs: "events.iam_cloudtrail";
            readonly detail: "IAM API calls reach EventBridge through best-effort CloudTrail delivery. A direct IAM webhook and verification contract remain unverified.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.aws_approved_oauth";
            readonly detail: "AWS Labs has deprecated its local IAM MCP server. The shared AWS MCP Server applies the caller's downstream IAM permissions. Public resource metadata names the AWS Sign-In issuer, which advertises S256. AWS limits dynamic registration to approved clients and approved public redirects. Interactive consent requires signin:AuthorizeOAuth2Access and signin:CreateOAuth2Token for IAM identities. Approved catalog enrollment and authenticated IAM tool access remain unverified.";
        }];
    };
};
export default _default;
