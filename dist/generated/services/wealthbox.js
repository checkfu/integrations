export default {
    "format": 1,
    "id": "wealthbox",
    "name": "Wealthbox",
    "reference": {
        "domain": "wealthbox.com",
        "categories": [
            "crm"
        ],
        "credentials": {
            "personal_access_token": {
                "type": "secret",
                "label": "Wealthbox personal API access token",
                "permissions": "The personal token authorizes CRM API requests in the owner's workspace. Wealthbox reserves this credential for personal and internal integrations and testing. Integration partners releasing to mutual customers must use registered OAuth clients. API access must be enabled for the account and is unavailable on trials.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API access token",
                        "secret": true,
                        "help": "In Wealthbox, open Settings, then API Access. Select Create Access Token, enter a label, and save."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://dev.wealthbox.com/"
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://dev.wealthbox.com/#topics-authentication",
                    "https://help.wealthbox.com/hc/en-us/articles/29980458723739-How-do-I-create-an-API-access-token"
                ],
                "quote": "That token should then be passed as an HTTP Header, with the name ACCESS_TOKEN, in all requests to the API."
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://www.wealthbox.com/api/",
                    "https://dev.wealthbox.com/#me-retrieve-login-profile-information",
                    "https://dev.wealthbox.com/#contact-roles-list-all-contact-roles",
                    "https://dev.wealthbox.com/#customizable-categories-list-all-members-of-a-customizable-category",
                    "https://help.wealthbox.com/hc/en-us/articles/29980453248539-Can-Address-Types-Phone-Types-Email-Types-and-Website-Types-be-Customized"
                ],
                "quote": "The options available to assign to the contact role (users)"
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://help.wealthbox.com/hc/en-us/articles/55673130841371-Connect-Wealthbox-to-Claude",
                    "https://mcp.crmworkspace.com/.well-known/oauth-protected-resource/mcp",
                    "https://mcp.crmworkspace.com/.well-known/oauth-authorization-server/mcp"
                ],
                "quote": "When you connect, Claude requests both read and write access to your Wealthbox data"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.wealthbox_metadata_receipt",
                "detail": "The REST API at https://api.crmworkspace.com/v1 accepts a personal ACCESS_TOKEN header. Registered partner OAuth uses an Authorization bearer token with individual user authorization and offers the login and data scopes. GET /v1/me returns profile and workspace-user email addresses. The dedicated contact-role read returns current and removed assignment options with user names. GET /v1/categories/phone_types is a workspace settings candidate and returned 401 anonymously. The generic category reference only gives a tag response example, so a phone-type-only response and exact metadata receipt still need confirmation."
            },
            {
                "surface": "mcp",
                "needs": "mcp.wealthbox_client_consent_and_read_scope",
                "detail": "Anonymous Streamable HTTP initialization at https://mcp.crmworkspace.com/mcp returned a 401 Bearer challenge. Public discovery identifies the exact resource and same issuer URL with bearer headers, S256, client ID metadata documents, and distinct mcp:read and mcp:write scopes. The documented Claude connector requests both scopes and can read and update CRM records. Client admission, consent and a read-only authenticated tool inventory remain unverified."
            }
        ]
    }
};
