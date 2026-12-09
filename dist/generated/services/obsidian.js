export default {
    "format": 1,
    "id": "obsidian",
    "name": "Obsidian",
    "reference": {
        "domain": "obsidian.md",
        "categories": [
            "documents",
            "storage"
        ],
        "credentials": {},
        "surfaces": {
            "cli": [
                {
                    "name": "Obsidian CLI",
                    "command": "obsidian"
                },
                {
                    "name": "Obsidian Headless",
                    "command": "ob"
                }
            ]
        },
        "sources": {
            "cli": {
                "read": "2026-12-08",
                "from": [
                    "https://obsidian.md/help/cli",
                    "https://raw.githubusercontent.com/obsidianmd/obsidian-help/dfcde45808a911f65e64de4337eb9d479a8d51bc/en/Extending%20Obsidian/Obsidian%20CLI.md"
                ],
                "quote": "Obsidian CLI requires the Obsidian app to be running."
            },
            "sync": {
                "read": "2026-12-08",
                "from": [
                    "https://obsidian.md/help/sync/headless",
                    "https://raw.githubusercontent.com/obsidianmd/obsidian-help/dfcde45808a911f65e64de4337eb9d479a8d51bc/en/Obsidian%20Sync/Headless%20Sync.md"
                ],
                "quote": "You must have an active [[Plans and storage limits|Obsidian Sync subscription]]."
            }
        },
        "gaps": [
            {
                "surface": "cli",
                "needs": "cli.obsidian_installed_vault_access",
                "detail": "The desktop CLI requires an installed and running Obsidian app with CLI access enabled. It reads files in a local vault chosen by the user. Headless Sync is an open beta with its own account login and an active Sync subscription. Its pull-only mode downloads vault files and ignores local changes. A dedicated test vault, end-to-end encryption handling and scoped file access still need a host journey. No hosted REST or MCP adapter is declared."
            }
        ]
    }
};
