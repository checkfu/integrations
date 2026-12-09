export default {
    "name": "Squarespace",
    "mcp": {
        "url": "https://mcp.squarespace.com/mcp"
    },
    "credentials": {},
    "settings": [
        {
            "id": "user_agent",
            "label": "Application user agent",
            "placeholder": "ExampleApp/1.0",
            "pattern": "^[!-~][ -~]{0,127}$",
            "help": "Send the application name and release version in the required User-Agent header."
        }
    ]
};
export const preset = { "name": "Squarespace", "mcp": { "url": "https://mcp.squarespace.com/mcp", "auth": [] } };
