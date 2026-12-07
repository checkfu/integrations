export default {
    "format": 1,
    "id": "aws-cognito",
    "name": "Amazon Cognito",
    "reference": {
        "domain": "aws.amazon.com",
        "categories": [
            "infrastructure"
        ],
        "settings": [
            {
                "id": "user_pool_host",
                "label": "Cognito managed user pool host",
                "placeholder": "my-pool.auth.us-east-1.amazoncognito.com",
                "pattern": "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\\.auth\\.[a-z]{2}-(?:[a-z]+-)+[0-9]+\\.amazoncognito\\.com$",
                "host": {
                    "suffixes": [
                        "amazoncognito.com"
                    ]
                },
                "help": "Copy the AWS-managed domain for the intended pool. Enter only the host."
            }
        ],
        "credentials": {
            "user_access_token": {
                "type": "secret",
                "label": "Cognito user access token",
                "permissions": "Use a signed-in user's token from the selected pool's OAuth token endpoint with the openid scope. Limit the app client's readable attributes to those it needs. The response can contain email, phone, username or custom attributes according to the scope and app-client permissions.",
                "fields": [
                    {
                        "id": "token",
                        "label": "User access token",
                        "secret": true,
                        "help": "Paste an unexpired OAuth access token for this pool, without the Bearer prefix."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://docs.aws.amazon.com/cognito/latest/developerguide/userinfo-endpoint.html",
                "base_url": "https://{user_pool_host}",
                "accepts": [
                    {
                        "credential": "user_access_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /oauth2/userInfo",
                    "response_fields": [
                        "sub"
                    ]
                }
            }
        },
        "sources": {
            "oidc": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.aws.amazon.com/cognito/latest/developerguide/userinfo-endpoint.html",
                    "https://docs.aws.amazon.com/cognito/latest/developerguide/token-endpoint.html",
                    "https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pools-assign-domain.html",
                    "https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-settings-client-apps.html"
                ],
                "quote": "The openid scope must be one of the access token claims."
            },
            "admin_api": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_DescribeUserPool.html",
                    "https://docs.aws.amazon.com/service-authorization/latest/reference/list_cognito-idp.html",
                    "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_sigv-signing-elements.html",
                    "https://docs.aws.amazon.com/general/latest/gr/cognito.html"
                ],
                "quote": "For this operation, you must use IAM credentials to authorize requests"
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.aws.amazon.com/eventbridge/latest/ref/events-ref-cognito-idp.html",
                    "https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pools-working-with-lambda-triggers.html"
                ]
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.aws.amazon.com/agent-toolkit/latest/userguide/getting-started-aws-mcp-server.html",
                    "https://docs.aws.amazon.com/signin/latest/userguide/aws-mcp-server.html"
                ],
                "quote": "Only approved agents can register through Dynamic Client Registration (DCR)."
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.cognito_owner_userinfo_receipt",
                "detail": "The private userInfo check requires a sub claim and returns only success. The endpoint may return all app-client-readable user attributes when only openid is requested. A named read would expose the full profile, so it is left unqualified. Custom domains and an owner-issued bearer receipt also remain unverified."
            },
            {
                "surface": "api",
                "needs": "api.aws_sigv4",
                "detail": "The administrative DescribeUserPool uses the regional cognito-idp service with an AWS JSON 1.1 request for one UserPoolId. Scope cognito-idp:DescribeUserPool to the matching user-pool ARN. SigV4 and temporary IAM session custody remain unqualified. The OIDC check covers neither IAM administration nor identity pool access."
            },
            {
                "surface": "sign-in",
                "needs": "oauth.cognito_pool_client_consent",
                "detail": "Authorization and token exchange depend on the configured pool domain, app client and registered redirect URI. The check takes an existing user token. Pool-owner app registration and an authorization-code journey remain unverified."
            },
            {
                "surface": "events",
                "needs": "events.cognito_aws_delivery",
                "detail": "User pool workflows can invoke configured Lambda triggers. CloudTrail API events can reach EventBridge. A direct Cognito-signed HTTP callback remains unverified."
            },
            {
                "surface": "mcp",
                "needs": "mcp.aws_approved_oauth",
                "detail": "The shared managed AWS MCP server offers AWS Sign-In OAuth for approved clients or SigV4 and applies the caller's IAM policy. A Cognito-specific hosted endpoint and authenticated permission-scoped discovery remain unverified."
            }
        ]
    }
};
