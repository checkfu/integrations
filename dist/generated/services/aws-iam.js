export default {
    "format": 1,
    "id": "aws-iam",
    "name": "AWS IAM",
    "reference": {
        "domain": "aws.amazon.com",
        "categories": [
            "infrastructure"
        ],
        "credentials": {
            "aws_role_session": {
                "type": "secret",
                "label": "AWS temporary role credentials",
                "permissions": "The account summary read uses iam:GetAccountSummary with Resource set to '*'. Use a role limited to that action.",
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
                "url": "https://docs.aws.amazon.com/IAM/latest/APIReference/API_GetAccountSummary.html"
            }
        },
        "sources": {
            "credentials": {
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
                    "https://docs.aws.amazon.com/IAM/latest/APIReference/API_GetAccountSummary.html",
                    "https://docs.aws.amazon.com/IAM/latest/UserGuide/programming.html",
                    "https://docs.aws.amazon.com/general/latest/gr/iam-service.html",
                    "https://docs.aws.amazon.com/service-authorization/latest/reference/list_iam.html"
                ],
                "quote": "The response is an XML document."
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.aws.amazon.com/eventbridge/latest/ref/events-ref-iam.html"
                ],
                "quote": "IAM sends service events to EventBridge via AWS CloudTrail."
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://awslabs.github.io/mcp/servers/iam-mcp-server",
                    "https://docs.aws.amazon.com/agent-toolkit/latest/userguide/getting-started-aws-mcp-server.html",
                    "https://docs.aws.amazon.com/agent-toolkit/latest/userguide/security_iam_service-with-iam.html",
                    "https://docs.aws.amazon.com/signin/latest/userguide/aws-mcp-server.html",
                    "https://aws-mcp.us-east-1.api.aws/.well-known/oauth-protected-resource/mcp",
                    "https://us-east-1.oauth.signin.aws/.well-known/oauth-authorization-server"
                ],
                "quote": "Only approved agents can register through Dynamic Client Registration (DCR)."
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.aws_sigv4",
                "detail": "GetAccountSummary uses the HTTPS AWS Query API at iam.amazonaws.com in the commercial partition with Action=GetAccountSummary and Version=2010-05-08. The XML SummaryMap contains account-wide counts, quotas, and indicators for MFA and credential presence. It requires SigV4 signing with managed role credentials and XML response handling before it can be exposed as a check."
            },
            {
                "surface": "events",
                "needs": "events.iam_cloudtrail",
                "detail": "IAM API calls reach EventBridge through best-effort CloudTrail delivery. A direct IAM webhook and verification contract remain unverified."
            },
            {
                "surface": "mcp",
                "needs": "mcp.aws_approved_oauth",
                "detail": "AWS Labs has deprecated its local IAM MCP server. The shared AWS MCP Server applies the caller's downstream IAM permissions. Public resource metadata names the AWS Sign-In issuer, which advertises S256. AWS limits dynamic registration to approved clients and approved public redirects. Interactive consent requires signin:AuthorizeOAuth2Access and signin:CreateOAuth2Token for IAM identities. Approved catalog enrollment and authenticated IAM tool access remain unverified."
            }
        ]
    }
};
