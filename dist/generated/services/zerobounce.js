export default {
    "format": 1,
    "id": "zerobounce",
    "name": "ZeroBounce",
    "reference": {
        "domain": "zerobounce.net",
        "categories": [
            "email"
        ],
        "credentials": {},
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://www.zerobounce.net/docs/email-validation-api-quickstart/v2-credit-balance"
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://www.zerobounce.net/docs/email-validation-api-quickstart/v2-credit-balance",
                    "https://www.zerobounce.net/docs/api-dashboard/keys-management"
                ],
                "quote": "sent in the request body as application/x-www-form-urlencoded"
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://www.zerobounce.net/mcp",
                    "https://raw.githubusercontent.com/zerobounce/zerobounce-mcp/dbf1282d96bb9450e6bf78cb26e293bd890fbdad/README.md",
                    "https://mcp.zerobounce.net/.well-known/oauth-protected-resource/mcp",
                    "https://mcp.zerobounce.net/.well-known/oauth-authorization-server"
                ],
                "quote": "No API key or header goes in the configuration"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.zerobounce_protected_form_and_balance_receipt",
                "detail": "The v2 credit balance is account-scoped and read-only. The default, US and EU hosts accept api_key as a query value or a form field. The anonymous form POST returned 400 for the missing key, and the docs describe a negative balance sentinel for an invalid key. Protected form-field injection and positive receipt handling need qualification before the credential is offered. Validation, enrichment and writes are outside this read."
            },
            {
                "surface": "mcp",
                "needs": "mcp.zerobounce_owner_consent_and_read_policy",
                "detail": "The hosted https://mcp.zerobounce.net/mcp address returned an OAuth challenge and resource-bound metadata advertising dynamic registration, authorization code and S256. The vendor setup page describes an API key for its local server. The pinned source separates that mode from hosted OAuth. The issuer advertises mcp:read, mcp:credits, mcp:write, mcp:warmup and offline_access. A read grant can expose bulk file results. Owner consent and a tool list under the intended grant remain unverified."
            }
        ]
    }
};
