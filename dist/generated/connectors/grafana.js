export default {
    "name": "Grafana",
    "mcp": {
        "url": "https://mcp.grafana.com/mcp",
        "registration": "client_id_document",
        "accepts": [
            {
                "credential": "cloud_mcp_sign_in"
            }
        ]
    },
    "credentials": {
        "cloud_mcp_sign_in": {
            "type": "oauth_discovered",
            "label": "Sign in to Grafana Cloud MCP",
            "permissions": "The connection acts as the Grafana Cloud user with the stack, tool areas, and access level approved during consent. Leave Read access selected and clear both Query any data source and Write access to omit raw SQL and write tools. A stack without tool-area controls grants all tool areas allowed by the selected access level.",
            "discover": "https://mcp.grafana.com/mcp",
            "registration": "client_id_document",
            "client": {
                "setup": [
                    "Enable Grafana Cloud MCP for the stack and complete the browser consent flow with a user who has the required Grafana Assistant permissions."
                ]
            }
        }
    },
    "settings": [
        {
            "id": "stack_host",
            "label": "Grafana Cloud stack hostname",
            "help": "Enter the hostname of the Grafana Cloud stack where the service account was created.",
            "placeholder": "example.grafana.net",
            "pattern": "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\\.grafana\\.net$",
            "host": {
                "suffixes": [
                    "grafana.net"
                ]
            }
        },
        {
            "id": "namespace",
            "label": "Grafana Cloud dashboard namespace",
            "help": "Enter stacks- followed by the instance ID for the stack.",
            "placeholder": "stacks-12345",
            "pattern": "^stacks-[0-9]+$"
        }
    ]
};
export const preset = { "name": "Grafana", "mcp": { "url": "https://mcp.grafana.com/mcp", "auth": ["oauth"] } };
