export default {
    "name": "RingCentral RingEX",
    "mcp": {
        "url": "https://mcp.labs.ringcentral.com/ringex/phone",
        "registration": "dynamic",
        "accepts": [
            {
                "credential": "phone_mcp"
            }
        ]
    },
    "credentials": {
        "phone_mcp": {
            "type": "oauth_discovered",
            "label": "Sign in to RingEX Phone MCP",
            "discover": "https://mcp.labs.ringcentral.com/ringex/phone",
            "registration": "dynamic",
            "permissions": "The preview server advertises read permissions and SMS. Review the granted permissions before using the connection."
        }
    }
};
export const preset = { "name": "RingCentral RingEX", "mcp": { "url": "https://mcp.labs.ringcentral.com/ringex/phone", "auth": ["oauth"] } };
