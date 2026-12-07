declare const _default: {
    readonly format: 1;
    readonly id: "aws-cognito";
    readonly name: "Amazon Cognito";
    readonly reference: {
        readonly domain: "aws.amazon.com";
        readonly categories: readonly ["infrastructure"];
        readonly settings: readonly [{
            readonly id: "user_pool_host";
            readonly label: "Cognito managed user pool host";
            readonly placeholder: "my-pool.auth.us-east-1.amazoncognito.com";
            readonly pattern: "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\\.auth\\.[a-z]{2}-(?:[a-z]+-)+[0-9]+\\.amazoncognito\\.com$";
            readonly host: {
                readonly suffixes: readonly ["amazoncognito.com"];
            };
            readonly help: "Copy the AWS-managed domain for the intended pool. Enter only the host.";
        }];
        readonly credentials: {
            readonly user_access_token: {
                readonly type: "secret";
                readonly label: "Cognito user access token";
                readonly permissions: "Use a signed-in user's token from the selected pool's OAuth token endpoint with the openid scope. Limit the app client's readable attributes to those it needs. The response can contain email, phone, username or custom attributes according to the scope and app-client permissions.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "User access token";
                    readonly secret: true;
                    readonly help: "Paste an unexpired OAuth access token for this pool, without the Bearer prefix.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://docs.aws.amazon.com/cognito/latest/developerguide/userinfo-endpoint.html";
                readonly base_url: "https://{user_pool_host}";
                readonly accepts: readonly [{
                    readonly credential: "user_access_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /oauth2/userInfo";
                    readonly response_fields: readonly ["sub"];
                };
            };
        };
        readonly sources: {
            readonly oidc: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.aws.amazon.com/cognito/latest/developerguide/userinfo-endpoint.html", "https://docs.aws.amazon.com/cognito/latest/developerguide/token-endpoint.html", "https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pools-assign-domain.html", "https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-settings-client-apps.html"];
                readonly quote: "The openid scope must be one of the access token claims.";
            };
            readonly admin_api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_DescribeUserPool.html", "https://docs.aws.amazon.com/service-authorization/latest/reference/list_cognito-idp.html", "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_sigv-signing-elements.html", "https://docs.aws.amazon.com/general/latest/gr/cognito.html"];
                readonly quote: "For this operation, you must use IAM credentials to authorize requests";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.aws.amazon.com/eventbridge/latest/ref/events-ref-cognito-idp.html", "https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pools-working-with-lambda-triggers.html"];
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.aws.amazon.com/agent-toolkit/latest/userguide/getting-started-aws-mcp-server.html", "https://docs.aws.amazon.com/signin/latest/userguide/aws-mcp-server.html"];
                readonly quote: "Only approved agents can register through Dynamic Client Registration (DCR).";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.cognito_owner_userinfo_receipt";
            readonly detail: "The private userInfo check requires a sub claim and returns only success. The endpoint may return all app-client-readable user attributes when only openid is requested. A named read would expose the full profile, so it is left unqualified. Custom domains and an owner-issued bearer receipt also remain unverified.";
        }, {
            readonly surface: "api";
            readonly needs: "api.aws_sigv4";
            readonly detail: "The administrative DescribeUserPool uses the regional cognito-idp service with an AWS JSON 1.1 request for one UserPoolId. Scope cognito-idp:DescribeUserPool to the matching user-pool ARN. SigV4 and temporary IAM session custody remain unqualified. The OIDC check covers neither IAM administration nor identity pool access.";
        }, {
            readonly surface: "sign-in";
            readonly needs: "oauth.cognito_pool_client_consent";
            readonly detail: "Authorization and token exchange depend on the configured pool domain, app client and registered redirect URI. The check takes an existing user token. Pool-owner app registration and an authorization-code journey remain unverified.";
        }, {
            readonly surface: "events";
            readonly needs: "events.cognito_aws_delivery";
            readonly detail: "User pool workflows can invoke configured Lambda triggers. CloudTrail API events can reach EventBridge. A direct Cognito-signed HTTP callback remains unverified.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.aws_approved_oauth";
            readonly detail: "The shared managed AWS MCP server offers AWS Sign-In OAuth for approved clients or SigV4 and applies the caller's IAM policy. A Cognito-specific hosted endpoint and authenticated permission-scoped discovery remain unverified.";
        }];
    };
};
export default _default;
