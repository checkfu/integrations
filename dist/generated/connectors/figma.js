export default {
    "name": "Figma",
    "mcp": {
        "url": "https://{version.mcp}/mcp",
        "accepts": [
            {
                "credential": "sign_in"
            }
        ]
    },
    "credentials": {
        "sign_in": {
            "type": "oauth_discovered",
            "label": "Sign in with Figma",
            "permissions": "The Figma files the signed-in person can already open, read and, where their seat and file access allow, changed through the MCP tools. This sign-in works on the MCP server only, not on the API. Figma says only clients listed in its MCP catalog can connect to the server, so Figma may refuse this sign-in for a client it has not listed.",
            "discover": "https://{version.mcp}/mcp",
            "client": {
                "setup": [
                    "Figma's MCP server accepts only apps listed in the Figma MCP catalog. Enter the client ID of an app Figma has listed."
                ]
            }
        }
    },
    "settings": [
        {
            "id": "version",
            "label": "Version",
            "choices": [
                {
                    "value": "common",
                    "label": "Figma",
                    "hosts": {
                        "api": "api.figma.com",
                        "mcp": "mcp.figma.com"
                    }
                },
                {
                    "value": "government",
                    "label": "Figma for Government",
                    "hosts": {
                        "api": "api.figma-gov.com",
                        "mcp": "mcp.figma-gov.com"
                    }
                }
            ]
        }
    ]
};
export const preset = { "name": "Figma", "mcp": { "url": "https://{version.mcp}/mcp", "auth": ["oauth"] } };
