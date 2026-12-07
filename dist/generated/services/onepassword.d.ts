declare const _default: {
    readonly format: 1;
    readonly id: "onepassword";
    readonly name: "1Password";
    readonly reference: {
        readonly domain: "1password.com";
        readonly categories: readonly ["authentication"];
        readonly credentials: {
            readonly connect_token: {
                readonly type: "secret";
                readonly label: "1Password Connect access token";
                readonly permissions: "A Connect token grants access to the vaults and permissions chosen for the deployed Connect server. Read access includes item contents in the allowed vaults. The named vault metadata route is separate from item and file routes.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Connect access token";
                    readonly secret: true;
                    readonly help: "Create an access token for the intended Connect server in Secrets Automation.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://www.1password.dev/connect/api-reference";
            };
            readonly cli: readonly [{
                readonly name: "1Password CLI";
                readonly command: "op";
            }];
        };
        readonly sources: {
            readonly connect: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://www.1password.dev/connect", "https://www.1password.dev/connect/get-started", "https://www.1password.dev/connect/api-reference"];
                readonly quote: "Authorization: Bearer <access_token>";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://www.1password.dev/connect/api-reference/get-vault-by-id", "https://raw.githubusercontent.com/1Password/connect-sdk-go/main/connect/client.go"];
                readonly quote: "Get Vault details and metadata";
            };
            readonly cli: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://www.1password.dev/cli/reference/management-commands/vault", "https://www.1password.dev/service-accounts"];
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://marketplace.1password.com/integration/mcp-server-for-codex"];
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://www.1password.dev/events-api/v3", "https://www.1password.dev/events-api/v3/conventions", "https://www.1password.dev/users-api/introspect-access-token"];
                readonly quote: "Introspect an access token";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.onepassword_connect_metadata_receipt";
            readonly detail: "GET /v1/vaults/{vaultUUID} returns one vault's metadata on the organization's private Connect server. The catalog lists the route without a callable deployment address. An authorized receipt and the private network and vault scopes remain unverified. The full interface also exposes items and files, so importing it as a toolset needs separate qualification.";
        }, {
            readonly surface: "cli";
            readonly needs: "cli.onepassword_owner_metadata_access";
            readonly detail: "The vendor's op vault get command reads accessible vault metadata. CLI service accounts and Connect tokens are distinct credential workflows. The command remains documented pending a representative client install and access check.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.onepassword_local_environments";
            readonly detail: "1Password Environments provides a local MCP server on macOS. It exposes environment workflows without handing raw values to the model. A hosted remote address and a representative local setup in the host remain unqualified.";
        }, {
            readonly surface: "events";
            readonly needs: "events.onepassword_v3_oauth_source";
            readonly detail: "The current Events API reads regional OAuth-authorized audit events. Token introspection authenticates the OAuth application separately from the token submitted in the form body. No protected body-token handling, vendor cursor fixture, or owner tenant receipt is qualified. The legacy v1 and v2 routes are scheduled for removal on June 30, 2027.";
        }];
    };
};
export default _default;
