export default {
    "format": 1,
    "id": "amazon-selling-partner",
    "name": "Amazon Selling Partner",
    "reference": {
        "domain": "sell.amazon.com",
        "categories": [
            "commerce"
        ],
        "credentials": {
            "lwa_refresh_grant": {
                "type": "secret",
                "label": "Seller-authorized Login with Amazon grant",
                "permissions": "Register a Sellers API application with one eligible role such as Selling Partner Insights. Obtain authorization from the intended seller or self-authorize a private application in the Solution Provider Portal.",
                "fields": [
                    {
                        "id": "client_id",
                        "label": "LWA client ID",
                        "secret": false
                    },
                    {
                        "id": "client_secret",
                        "label": "LWA client secret",
                        "secret": true
                    },
                    {
                        "id": "refresh_token",
                        "label": "Seller-authorized LWA refresh token",
                        "secret": true
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://developer-docs.amazon.com/sp-api/reference/getmarketplaceparticipations"
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://developer-docs.amazon.com/sp-api/docs/connecting-to-the-selling-partner-api",
                    "https://developer-docs.amazon.com/sp-api/docs/onboarding-overview",
                    "https://github.com/amzn/selling-partner-api-models/discussions/3701",
                    "https://raw.githubusercontent.com/amzn/selling-partner-api-sdk/main/javascript/sdk/src/sellers_v1/ApiClient.js"
                ],
                "quote": "An LWA access token expires one hour after it is issued."
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://developer-docs.amazon.com/sp-api/reference/getmarketplaceparticipations",
                    "https://developer-docs.amazon.com/sp-api/docs/sellers-api",
                    "https://developer-docs.amazon.com/sp-api/docs/sp-api-endpoints",
                    "https://raw.githubusercontent.com/amzn/selling-partner-api-models/main/models/sellers-api-model/sellers.json"
                ],
                "quote": "Returns a list of marketplaces where the seller can list items and information about the seller's participation in those marketplaces."
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://developer-docs.amazon.com/sp-api/docs/notifications-api",
                    "https://developer-docs.amazon.com/sp-api/docs/set-up-notifications-with-amazon-eventbridge",
                    "https://developer-docs.amazon.com/sp-api/docs/set-up-notifications-with-amazon-sqs"
                ]
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://github.com/amzn/selling-partner-agentic-toolkit",
                    "https://sell.amazon.com/blog/announcements/amazons-selling-partner-plugin-ads-mcp",
                    "https://sellingpartner-ai.amazon.com/.well-known/oauth-protected-resource/mcp",
                    "https://sellingpartner-ai.amazon.com/.well-known/oauth-authorization-server/mcp",
                    "https://github.com/amzn/selling-partner-api-samples/discussions/382"
                ],
                "quote": "The bundled .mcp.json registers the Amazon Selling Partner Connector (MCP server) at"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.selling_partner_lwa_transport",
                "detail": "SP-API removed its IAM and SigV4 requirements. Exchange a seller-authorized LWA refresh grant at api.amazon.com/auth/o2/token as a form POST. Send the one-hour access token in x-amz-access-token and an identifying application User-Agent. The HTTP guide lists a current x-amz-date, while the official JavaScript Sellers SDK omits that header. The bounded candidate is GET /sellers/v1/marketplaceParticipations with no parameters against the intended NA, EU or FE endpoint. Its payload can reveal store names, marketplace metadata and listing participation status for the consenting seller. It supplies no seller account ID. Managed refresh, verification of the documented header contract and an owner-authorized receipt remain unqualified."
            },
            {
                "surface": "events",
                "needs": "events.selling_partner_aws_destination",
                "detail": "SP-API Notifications can target Amazon EventBridge or SQS through vendor destination and subscription workflows. A direct SP-API-signed HTTP callback remains unverified."
            },
            {
                "surface": "mcp",
                "needs": "mcp.selling_partner_beta_consent",
                "detail": "Amazon documents its hosted Seller Central connector at https://sellingpartner-ai.amazon.com/mcp, with a US-store beta and separate seller consent. The server returned HTTP 401 anonymously. Public resource and issuer metadata identify the same endpoint, Seller Central authorization, the LWA token endpoint, S256 and client ID metadata documents. Approved client onboarding, seller consent and permission-bounded access to tools that can read or change Seller Central data remain unverified. The separate developer MCP package runs locally."
            }
        ]
    }
};
