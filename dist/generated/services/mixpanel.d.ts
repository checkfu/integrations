declare const _default: {
    readonly format: 1;
    readonly id: "mixpanel";
    readonly name: "Mixpanel";
    readonly reference: {
        readonly domain: "mixpanel.com";
        readonly categories: readonly ["analytics"];
        readonly surfaces: {
            readonly mcp: {
                readonly url: "https://{region.mcp}/mcp";
                readonly accepts: readonly [{
                    readonly credential: "sign_in";
                }];
            };
        };
        readonly settings: readonly [{
            readonly id: "region";
            readonly label: "Region";
            readonly choices: readonly [{
                readonly value: "us";
                readonly label: "US";
                readonly hosts: {
                    readonly mcp: "mcp.mixpanel.com";
                };
            }, {
                readonly value: "eu";
                readonly label: "EU";
                readonly hosts: {
                    readonly mcp: "mcp-eu.mixpanel.com";
                };
            }, {
                readonly value: "in";
                readonly label: "IN";
                readonly hosts: {
                    readonly mcp: "mcp-in.mixpanel.com";
                };
            }];
        }];
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "settings.choices";
            readonly detail: "The entry has no api surface yet, so there is nothing to apply a region setting to. When one is written, its regional servers differ in the host name (api.mixpanel.com, api-eu.mixpanel.com, api-in.mixpanel.com; the query description uses a host variable with mixpanel, eu.mixpanel and in.mixpanel), so each option of the region setting will need an api host quoted from the pages.";
        }];
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with Mixpanel";
                readonly permissions: "What the signed-in person can see and do in Mixpanel through the MCP server. Users sign in through a browser with their Mixpanel credentials.";
                readonly discover: "https://{region.mcp}/mcp";
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://mixpanel.com/home/", "https://docs.mixpanel.com/docs/what-is-mixpanel", "https://mixpanel.com/pricing/", "https://docs.mixpanel.com/changelogs", "https://mixpanel.com/legal/terms-of-use/"];
            };
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://docs.mixpanel.com/docs/mcp", "https://docs.mixpanel.com/reference/service-accounts"];
            };
            readonly mcp: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://docs.mixpanel.com/docs/mcp"];
            };
            readonly api: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://docs.mixpanel.com/llms.txt", "https://docs.mixpanel.com/openapi/query.openapi.yaml", "https://docs.mixpanel.com/openapi/service-accounts.openapi.yaml", "https://docs.mixpanel.com/reference/overview"];
            };
            readonly settings: {
                readonly read: "2026-11-30";
                readonly from: readonly ["https://docs.mixpanel.com/docs/mcp"];
            };
            readonly events: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://docs.mixpanel.com/docs/cohort-sync/webhooks.md", "https://docs.mixpanel.com/docs/real-time-event-streams/setup.md"];
            };
        };
    };
};
export default _default;
