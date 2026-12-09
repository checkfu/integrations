export default {
    "format": 1,
    "id": "serper",
    "name": "Serper",
    "reference": {
        "domain": "serper.dev",
        "categories": [
            "infrastructure"
        ],
        "credentials": {},
        "surfaces": {
            "api": {
                "type": "discovery",
                "url": "https://serper.dev/playground"
            }
        },
        "sources": {
            "billing": {
                "read": "2026-12-08",
                "from": [
                    "https://serper.dev/"
                ],
                "quote": "Every time you receive successful responses to queries, we will deduct credits from your account balance."
            },
            "search": {
                "read": "2026-12-08",
                "from": [
                    "https://serper.dev/playground",
                    "https://serper.dev/_next/static/chunks/pages/playground-610c8239ea458025.js"
                ],
                "quote": "key:\"X-API-KEY\""
            },
            "account": {
                "read": "2026-12-08",
                "from": [
                    "https://serper.dev/api-keys",
                    "https://serper.dev/_next/static/chunks/pages/api-keys-bbca9277047ea074.js",
                    "https://serper.dev/dashboard",
                    "https://serper.dev/_next/static/chunks/2953-0e70430d45520654.js",
                    "https://serper.dev/_next/static/chunks/pages/_app-c242df6a4535360f.js"
                ],
                "quote": "Credits left"
            },
            "resolve": {
                "read": "2026-12-08",
                "from": [
                    "https://serper.dev/google-links",
                    "https://serper.dev/_next/static/chunks/pages/google-links-7a27f1df57c75b05.js"
                ],
                "quote": "free (0 credits) and has its own rate limit"
            },
            "locations": {
                "read": "2026-12-08",
                "from": [
                    "https://serper.dev/_next/static/chunks/pages/playground-610c8239ea458025.js",
                    "https://api.serper.dev/locations?q=Toronto&limit=1"
                ],
                "quote": "canonicalName"
            },
            "integrations": {
                "read": "2026-12-08",
                "from": [
                    "https://serper.dev/"
                ],
                "quote": "LangChain Integration"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.serper_non_billable_key_receipt",
                "detail": "The vendor Playground sends POST https://google.serper.dev/search with X-API-KEY and application/json containing q. Its default Google web search estimate is one credit. The vendor deducts credits for successful queries, including use of the free allowance. An anonymous GET to /search with no query returned 403. The anonymous location lookup returned 200 and public location metadata, so it cannot verify a Serper key. A no-charge account or key status call accepting X-API-KEY remains unverified."
            },
            {
                "surface": "sign-in",
                "needs": "oauth.serper_account_session_and_key_scope",
                "detail": "The vendor UI creates a named key under API Keys and shows Credits left in the signed-in dashboard. The dashboard balance uses the website session client. Public sources do not qualify the dashboard as a search-key API, establish a narrower key scope, or document a separate OAuth flow for clients. An owner credit-balance and key-scope receipt remain pending."
            },
            {
                "surface": "api",
                "needs": "api.serper_resolve_fixed_input_and_receipt",
                "detail": "Serper documents POST https://google.serper.dev/resolve with X-API-KEY and an existing search response as its JSON body. The Playground expects Google redirect links. The vendor labels this operation zero credits with its own rate limit. It can wait for upstream resolution and return transformed search results with retryAfter. No fixed benign input and standalone credential-status response are qualified, and no OpenAPI import has been reviewed."
            },
            {
                "surface": "mcp",
                "needs": "mcp.serper_first_party_endpoint",
                "detail": "Serper's public site lists client integrations. A vendor-operated MCP endpoint, issuer and scoped tool access remain unverified."
            },
            {
                "surface": "events",
                "needs": "events.serper_delivery_contract",
                "detail": "The reviewed vendor search and link resolution surfaces return synchronous responses. A Serper webhook subscription, signed delivery or replay contract remains unverified."
            }
        ]
    }
};
