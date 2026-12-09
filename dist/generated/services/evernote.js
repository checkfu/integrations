export default {
    "format": 1,
    "id": "evernote",
    "name": "Evernote",
    "reference": {
        "domain": "evernote.com",
        "categories": [
            "productivity"
        ],
        "credentials": {},
        "surfaces": {
            "api": {
                "type": "discovery",
                "url": "https://dev.evernote.com/legacy"
            }
        },
        "sources": {
            "mcp": {
                "read": "2026-12-08",
                "from": [
                    "https://dev.evernote.com/mcp",
                    "https://dev.evernote.com/mcp/clients/any",
                    "https://dev.evernote.com/mcp/authentication",
                    "https://dev.evernote.com/mcp/limitations",
                    "https://mcp.evernote.com/.well-known/oauth-protected-resource",
                    "https://accounts.evernote.com/.well-known/oauth-authorization-server"
                ],
                "quote": "Dynamic Client Registration is the only way to register a client today."
            },
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://dev.evernote.com/legacy",
                    "https://dev.evernote.com/legacy/doc/articles/authentication",
                    "https://dev.evernote.com/legacy/documentation/cloud/chapters/index"
                ],
                "quote": "The classic Evernote Developer API"
            }
        },
        "gaps": [
            {
                "surface": "mcp",
                "needs": "mcp.evernote_exact_resource_and_read_consent",
                "detail": "The documented beta Streamable HTTP server is https://mcp.evernote.com/mcp. Its anonymous 401 challenge points to a resource document whose resource is https://mcp.evernote.com, without /mcp. The issuer advertises public dynamic clients and S256. The challenged metadata does not satisfy exact resource matching. Match that resource first and verify read-only consent and a protected list of tools with an enabled Evernote account."
            },
            {
                "surface": "api",
                "needs": "api.evernote_legacy_thrift_owner_receipt",
                "detail": "The deprecated EDAM API uses Thrift RPC over HTTP with OAuth 1.0 for retained integrations."
            }
        ]
    }
};
