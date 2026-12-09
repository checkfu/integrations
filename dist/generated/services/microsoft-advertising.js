export default {
    "format": 1,
    "id": "microsoft-advertising",
    "name": "Microsoft Advertising",
    "reference": {
        "domain": "ads.microsoft.com",
        "categories": [
            "marketing",
            "analytics"
        ],
        "credentials": {},
        "surfaces": {
            "api": {
                "type": "discovery",
                "url": "https://learn.microsoft.com/en-us/advertising/customer-management-service/getuser?view=bingads-13"
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://learn.microsoft.com/en-us/advertising/customer-management-service/getuser?view=bingads-13",
                    "https://learn.microsoft.com/en-us/advertising/customer-management-service/user?view=bingads-13",
                    "https://learn.microsoft.com/en-us/advertising/guides/migrate-to-rest?view=bingads-13",
                    "https://learn.microsoft.com/en-us/advertising/guides/sandbox?view=bingads-13"
                ],
                "quote": "https://clientcenter.api.bingads.microsoft.com/CustomerManagement/v13/User/Query"
            },
            "credentials": {
                "read": "2026-12-08",
                "from": [
                    "https://learn.microsoft.com/en-us/advertising/guides/get-started?view=bingads-13",
                    "https://learn.microsoft.com/en-us/advertising/guides/authentication-oauth-consent?view=bingads-13",
                    "https://learn.microsoft.com/en-us/advertising/guides/authentication-oauth-get-tokens?view=bingads-13"
                ],
                "quote": "https://login.microsoftonline.com/common/oauth2/v2.0/token"
            },
            "rest_headers": {
                "read": "2026-12-08",
                "from": [
                    "https://learn.microsoft.com/en-us/advertising/customer-management-service/getuser?view=bingads-13"
                ],
                "quote": "The developer token used to access the Bing Ads API."
            },
            "google_identity": {
                "read": "2026-12-08",
                "from": [
                    "https://learn.microsoft.com/en-us/advertising/guides/authentication-oauth-get-tokens?view=bingads-13"
                ],
                "quote": "IdentityProvider: Google"
            },
            "roles": {
                "read": "2026-12-08",
                "from": [
                    "https://learn.microsoft.com/en-us/advertising/guides/account-hierarchy-permissions?view=bingads-13",
                    "https://learn.microsoft.com/en-us/advertising/campaign-management-service/updatecampaigns?view=bingads-13",
                    "https://learn.microsoft.com/en-us/advertising/campaign-management-service/updatebudgets?view=bingads-13"
                ],
                "quote": "This role has read-only permissions."
            },
            "mcp": {
                "read": "2026-12-08",
                "from": [
                    "https://learn.microsoft.com/en-us/advertising/guides/mcp-setup?view=bingads-13",
                    "https://learn.microsoft.com/en-us/advertising/guides/mcp-tools?view=bingads-13",
                    "https://partner.api.bingads.microsoft.com/ext/mcp/vnext/.well-known/oauth-protected-resource",
                    "https://login.microsoftonline.com/client/v2.0/.well-known/openid-configuration"
                ],
                "quote": "https://login.microsoftonline.com/client/oauth2/v2.0/token"
            },
            "reporting": {
                "read": "2026-12-08",
                "from": [
                    "https://learn.microsoft.com/en-us/advertising/guides/request-download-report?view=bingads-13"
                ],
                "quote": "Poll the service periodically to get the status of the report job"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.microsoft_advertising_dual_credential_read_receipt",
                "detail": "The v13 REST GetUser check is a non-mutating POST to /CustomerManagement/v13/User/Query with an empty JSON object. Omitting UserId selects the authenticated user. Both production and sandbox returned 401 without credentials. REST requires Authorization with a Bearer access token and an independent DeveloperToken header. The legacy SOAP version uses AuthenticationToken and DeveloperToken in the SOAP envelope. Microsoft schedules SOAP retirement for January 31, 2027. Both environments need their own credentials. The response can include contact information and roles across the user's customers, and the User schema lists an AuthenticationToken field. A narrow receipt would retain only User.Id, the Microsoft Advertising user identifier. Qualify the positive receipt and bind the independently held DeveloperToken and refreshable OAuth credential to the intended environment before dispatch. A public OpenAPI import remains unqualified."
            },
            {
                "surface": "api",
                "needs": "api.microsoft_advertising_role_and_spend_scope",
                "detail": "Microsoft OAuth uses the delegated https://ads.microsoft.com/msads.manage scope and offline_access for refresh. The OAuth grant works within the user's Microsoft Advertising roles. A Viewer has provider-enforced read-only access. Higher roles can change campaign settings and budgets, affecting spend. A Developer Token enables API access within the same roles. Campaign operations can require CustomerId and CustomerAccountId routing headers. Microsoft separately documents Google OAuth with an IdentityProvider header set to Google. The Google path and spend-affecting operations remain outside the qualified scope."
            },
            {
                "surface": "mcp",
                "needs": "mcp.microsoft_advertising_manual_client_and_consent",
                "detail": "The hosted MCP endpoint is https://partner.api.bingads.microsoft.com/ext/mcp/vnext. Anonymous initialization returned 401 and advertised a path-suffixed resource document matching that URL. It lists Microsoft Entra and Google issuers and the scopes https://ads.microsoft.com/msads.manage and offline_access. The advertised Entra issuer's RFC 8414 metadata path returned 404. Its OpenID configuration returned the matching issuer and the vendor's documented manual authorization and token endpoints. Microsoft documents an Entra app registration and registered callback for general clients, with OAuth client authentication depending on the client. VS Code has a separate interactive setup. The documented tools are read-only and can return ad performance, including spend. A host client setup, consent, and authenticated read-only tools receipt remain pending."
            },
            {
                "surface": "events",
                "needs": "events.microsoft_advertising_public_delivery_contract",
                "detail": "The Microsoft Advertising Reporting API queues reports, then the client polls by report request ID and downloads the completed result. A first-party campaign event callback, delivery authenticator, and replay contract remain unverified."
            }
        ]
    }
};
