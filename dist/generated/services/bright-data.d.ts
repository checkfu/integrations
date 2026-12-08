declare const _default: {
    readonly format: 1;
    readonly id: "bright-data";
    readonly name: "Bright Data";
    readonly reference: {
        readonly domain: "brightdata.com";
        readonly categories: readonly ["infrastructure"];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Bright Data API key";
                readonly permissions: "Bright Data can grant API keys different permissions by user. The catalog reads the active zone names and types available to the key.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Bright Data API key";
                    readonly secret: true;
                    readonly help: "Use a suitably scoped API key from the Bright Data account settings.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://docs.brightdata.com/api-reference/account-management-api/Get_active_Zones.md";
                readonly base_url: "https://api.brightdata.com";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /zone/get_active_zones";
                };
                readonly actions: readonly [{
                    readonly name: "list_active_zones";
                    readonly request: "GET /zone/get_active_zones";
                    readonly summary: "Read the documented names and types of active Bright Data zones accessible to this key.";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.brightdata.com/api-reference/authentication.md"];
                readonly quote: "You can create additional API keys for different users and with different permissions.";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.brightdata.com/api-reference/account-management-api/Get_active_Zones.md"];
                readonly quote: "Return all active zones";
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.brightdata.com/products/mcp-server/overview.md", "https://docs.brightdata.com/llms.txt"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.bright_data_owner_active_zones_receipt";
            readonly detail: "An empty array meets the documented list response shape. An owner token and a positive zone listing remain unverified.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.bright_data_credential_safe_remote_setup";
            readonly detail: "The hosted setup shows the API key in a URL query parameter. The catalog keeps bearer keys in request headers and has no preset for that remote URL.";
        }];
    };
};
export default _default;
