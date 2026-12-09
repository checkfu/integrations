export default {
    "format": 1,
    "id": "coinbase",
    "name": "Coinbase",
    "reference": {
        "domain": "coinbase.com",
        "categories": [
            "payments"
        ],
        "credentials": {},
        "surfaces": {
            "api": {
                "type": "discovery",
                "url": "https://docs.cdp.coinbase.com/coinbase-app/advanced-trade-apis/overview"
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.cdp.coinbase.com/coinbase-app/authentication-authorization/api-key-authentication"
                ],
                "quote": "You must generate a different JWT for each unique API request."
            },
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.cdp.coinbase.com/api-reference/advanced-trade-api/rest-api/data-api/get-api-key-permissions"
                ],
                "quote": "Get information about your CDP API key permissions"
            },
            "mcp": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.cdp.coinbase.com/ai-agents/coinbase-for-agents/coinbase-mcp"
                ],
                "quote": "Coinbase still approves clients through allowlisting, including DCR clients"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.coinbase_request_bound_signer_and_view_receipt",
                "detail": "The Advanced Trade key-permissions read requires view access and returns the key's permission flags and portfolio ID. Coinbase App keys use a short-lived ES256 JWT bound to the request. A host-managed signer and one owner-approved portfolio restricted to view are needed before exposing the read. Exchange and CDP authentication are separate."
            },
            {
                "surface": "mcp",
                "needs": "mcp.coinbase_approved_client_and_view_receipt",
                "detail": "The remote Coinbase for Agents server is at https://agents.coinbase.com/mcp. The provider allowlists clients even when they support dynamic registration or metadata documents. Verify host eligibility, an isolated portfolio, and a tools list limited to permitted reads before offering setup. The server also documents trading and paid data tools."
            }
        ]
    }
};
