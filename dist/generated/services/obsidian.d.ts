declare const _default: {
    readonly format: 1;
    readonly id: "obsidian";
    readonly name: "Obsidian";
    readonly reference: {
        readonly domain: "obsidian.md";
        readonly categories: readonly ["documents", "storage"];
        readonly credentials: {};
        readonly surfaces: {
            readonly cli: readonly [{
                readonly name: "Obsidian CLI";
                readonly command: "obsidian";
            }, {
                readonly name: "Obsidian Headless";
                readonly command: "ob";
            }];
        };
        readonly sources: {
            readonly cli: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://obsidian.md/help/cli", "https://raw.githubusercontent.com/obsidianmd/obsidian-help/dfcde45808a911f65e64de4337eb9d479a8d51bc/en/Extending%20Obsidian/Obsidian%20CLI.md"];
                readonly quote: "Obsidian CLI requires the Obsidian app to be running.";
            };
            readonly sync: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://obsidian.md/help/sync/headless", "https://raw.githubusercontent.com/obsidianmd/obsidian-help/dfcde45808a911f65e64de4337eb9d479a8d51bc/en/Obsidian%20Sync/Headless%20Sync.md"];
                readonly quote: "You must have an active [[Plans and storage limits|Obsidian Sync subscription]].";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "cli";
            readonly needs: "cli.obsidian_installed_vault_access";
            readonly detail: "The desktop CLI requires an installed and running Obsidian app with CLI access enabled. It reads files in a local vault chosen by the user. Headless Sync is an open beta with its own account login and an active Sync subscription. Its pull-only mode downloads vault files and ignores local changes. A dedicated test vault, end-to-end encryption handling and scoped file access still need a host journey. No hosted REST or MCP adapter is declared.";
        }];
    };
};
export default _default;
