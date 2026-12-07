export default {
    "name": "PagerDuty",
    "mcp": {
        "url": "https://mcp.{host}/mcp",
        "accepts": [
            {
                "credential": "sign_in"
            }
        ]
    },
    "credentials": {
        "sign_in": {
            "type": "oauth_discovered",
            "label": "Sign in with PagerDuty",
            "permissions": "Whatever the PagerDuty user who signs in can do: PagerDuty says agents act with the permissions of that user. Scopes are those of the OAuth app registered in PagerDuty. This sign-in works on the MCP server only.",
            "discover": "https://mcp.{host}/mcp",
            "registration": "pre_registered",
            "client": {
                "setup": [
                    "Register an OAuth app in PagerDuty, following PagerDuty's OAuth Functionality page.",
                    "Add this redirect URL to the app: {redirect_url}",
                    "Choose the scopes the agent needs. To use the ai-agents tool group, include pd_advance.write (Scoped OAuth), or enable write access (Classic User OAuth).",
                    "Copy the app's client ID and client secret into the boxes below."
                ]
            }
        }
    },
    "settings": [
        {
            "id": "host",
            "label": "PagerDuty service region",
            "placeholder": "pagerduty.com",
            "pattern": "^(?:eu\\.)?pagerduty\\.com$",
            "help": "Enter pagerduty.com if your PagerDuty account is in the US service region, or eu.pagerduty.com if it is in the EU service region. EU-based accounts have eu in their web address, such as your-subdomain.eu.pagerduty.com.",
            "host": {
                "suffixes": [
                    "pagerduty.com",
                    "eu.pagerduty.com"
                ]
            }
        }
    ]
};
export const preset = { "name": "PagerDuty", "mcp": { "url": "https://mcp.{host}/mcp", "auth": ["oauth"] } };
