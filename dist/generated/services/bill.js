export default {
    "format": 1,
    "id": "bill",
    "name": "BILL",
    "reference": {
        "domain": "bill.com",
        "categories": [
            "payments"
        ],
        "credentials": {},
        "surfaces": {
            "api": {
                "type": "discovery",
                "url": "https://developer.bill.com/reference/api-reference-overview"
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://developer.bill.com/docs/oauth-client-credentials",
                    "https://developer.bill.com/reference/createaccesstoken",
                    "https://developer.bill.com/docs/oauth-api-scope-capabilities"
                ],
                "quote": "https://auth.bill.com/authx/token"
            },
            "permissions": {
                "read": "2026-12-07",
                "from": [
                    "https://developer.bill.com/docs/oauth-api-scope-capabilities"
                ],
                "quote": "Excludes payment creation and funding account updates."
            },
            "legacy_credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://developer.bill.com/reference/login",
                    "https://developer.bill.com/docs/authentication-with-api-token",
                    "https://developer.bill.com/docs/environmental-differences"
                ],
                "quote": "If your API session is inactive for 35 minutes, the session expires and you are automatically signed out."
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://developer.bill.com/reference/api-reference-overview",
                    "https://developer.bill.com/reference/getsessioninfo",
                    "https://developer.bill.com/reference/getcurrentuser"
                ]
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://developer.bill.com/docs/bill-mcp-server",
                    "https://auth.bill.com/oauth/.well-known/oauth-protected-resource",
                    "https://auth.stage.bill.com/oauth/.well-known/oauth-protected-resource",
                    "https://auth.bill.com/oauth/.well-known/openid-configuration",
                    "https://auth.stage.bill.com/oauth/.well-known/openid-configuration"
                ],
                "quote": "Claude and ChatGPT are the only AI assistants we currently support."
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://developer.bill.com/docs/bill-webhook-api-general-rules",
                    "https://developer.bill.com/docs/test-with-webhook-security"
                ],
                "quote": "x-bill-sha-signature"
            },
            "signing_input": {
                "read": "2026-12-07",
                "from": [
                    "https://developer.bill.com/docs/test-with-webhook-security"
                ],
                "quote": "Enter the unformatted (minified) version of the payload value from the earlier step"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.bill_read_receipt_and_response_projection",
                "detail": "BILL v3 uses https://gateway.prod.bill.com/connect in production and https://gateway.stage.bill.com/connect in sandbox. The Accounting data access table includes GET /v3/login/session, but the route reference describes the legacy devKey and sessionId headers. An authorized OAuth receipt needs confirmation. The historical Spend & Expense current-user read returns the token creator's UUID, email addresses, and phone number. It remains out of the action catalog pending a qualified access and response boundary. No OpenAPI import is qualified."
            },
            {
                "surface": "sign-in",
                "needs": "oauth.bill_credential_custody",
                "detail": "BILL recommends organization-level OAuth client credentials for AP, AR, and Spend & Expense. The form-encoded token exchange uses https://auth.bill.com/authx/token or https://auth.stage.bill.com/authx/token. The bearer lasts 3600 seconds and inherits the app creator's product permissions. Accounting data access can still perform some writes. Partner, Accountant Console, and webhook credentials follow separate flows. Legacy AP and AR use devKey and sessionId after login, while the older Spend & Expense token uses apiToken. Matching the environment, managing credential expiry and revocation, and qualifying a least-privilege receipt remain owner checks."
            },
            {
                "surface": "mcp",
                "needs": "mcp.bill_approved_client_and_resource",
                "detail": "Anonymous initialize at https://gateway.prod.bill.com/ai-mcp-server/v1 and its sandbox equivalent returned 401. The resource metadata gives each gateway origin without the MCP endpoint path. Both OIDC documents advertise S256 and client ID metadata documents; the standard OAuth authorization-server discovery path returned 403. BILL currently supports Claude and ChatGPT and documents a client approval error for other clients. An approved catalog client, single-organization consent, and role-scoped read tools remain unverified."
            },
            {
                "surface": "events",
                "needs": "events.bill_signed_bytes_and_registration",
                "detail": "BILL documents base64 HMAC-SHA256 in x-bill-sha-signature using the one-time subscription securityKey. Its guide calls the signing input minified payload JSON while showing the full metadata and payload envelope. A vendor-signed fixture with the key and exact bytes is needed to establish whether eventId and organizationId are covered. Webhook registration uses the separate connect-events endpoints and product-specific credentials. Create, verify, and revoke remain unqualified."
            }
        ]
    }
};
