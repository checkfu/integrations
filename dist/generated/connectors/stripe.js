export default {
    "name": "Stripe",
    "mcp": {
        "url": "https://mcp.stripe.com",
        "registration": "dynamic",
        "accepts": [
            {
                "credential": "sign_in"
            },
            {
                "credential": "agent_key",
                "send": {
                    "header": "Authorization",
                    "value": "Bearer {key}"
                }
            }
        ]
    },
    "credentials": {
        "sign_in": {
            "type": "oauth_discovered",
            "label": "Sign in with Stripe",
            "permissions": "What you grant on Stripe's consent page: one or more live mode accounts or sandboxes, with permissions set for each. This sign-in works on the MCP server only, not on the API. Stripe ends the session 14 days after you sign in; after that you sign in again.",
            "discover": "https://mcp.stripe.com"
        },
        "agent_key": {
            "type": "secret",
            "label": "Agent API key",
            "permissions": "Only what was chosen for the key when it was created: no access, read or write for each kind of data. Because the key is tagged as an agent's, Stripe also applies the account's approval rules, which hold sensitive actions such as payouts and refunds for a reviewer.",
            "fields": [
                {
                    "id": "key",
                    "label": "Agent API key",
                    "secret": true,
                    "placeholder": "rk_live_...",
                    "help": "Create a restricted key at dashboard.stripe.com/apikeys and, when Stripe asks what the key is for, choose \"Authorizing agent access to your account\". A key made in a sandbox reaches test data only."
                }
            ]
        }
    }
};
export const preset = { "name": "Stripe", "mcp": { "url": "https://mcp.stripe.com", "auth": ["oauth"] } };
