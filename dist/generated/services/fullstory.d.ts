declare const _default: {
    readonly format: 1;
    readonly id: "fullstory";
    readonly name: "Fullstory";
    readonly reference: {
        readonly domain: "fullstory.com";
        readonly categories: readonly ["analytics"];
        readonly settings: readonly [{
            readonly id: "region";
            readonly label: "Fullstory MCP data region";
            readonly help: "Select the data region of the organization that issued your API key. The REST API uses its global host for both regions.";
            readonly default: "us";
            readonly choices: readonly [{
                readonly value: "us";
                readonly label: "US";
                readonly hosts: {
                    readonly mcp: "api.fullstory.com";
                };
                readonly surfaces: readonly ["mcp"];
            }, {
                readonly value: "eu";
                readonly label: "EU";
                readonly hosts: {
                    readonly mcp: "api.eu1.fullstory.com";
                };
                readonly surfaces: readonly ["mcp"];
            }];
        }];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Fullstory API key";
                readonly permissions: "Start with a Standard key. Broader roles can retrieve more user data or change privacy rules. MCP is available on every plan when StoryAI and Fullstory MCP are enabled for the organization. Some tools require additional plan features.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "In the intended Fullstory organization, open Settings, Integrations, then API Keys. Create a Standard key and save its value.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://api.fullstory.com";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /me";
                    readonly response_fields: readonly ["role"];
                };
                readonly actions: readonly [{
                    readonly name: "get_key_role";
                    readonly request: "GET /me";
                    readonly summary: "Read the active API key’s identifying information and role. The role describes the key’s access level.";
                }];
            };
            readonly mcp: {
                readonly url: "https://{region.mcp}/mcp/fullstory";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developer.fullstory.com/server/v1/authentication/me/", "https://developer.fullstory.com/server/v1/authentication/getting-started/", "https://developer.fullstory.com/server/v1/getting-started/"];
                readonly quote: "Authorization: Bearer {YOUR_API_KEY}";
            };
            readonly mcp: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developer.fullstory.com/mcp/authentication/", "https://developer.fullstory.com/mcp/faq/index.html", "https://developer.fullstory.com/mcp/introduction/", "https://developer.fullstory.com/mcp/limits/"];
                readonly quote: "Pass the API key as a Bearer token in the Authorization header";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.fullstory_owner_key";
            readonly detail: "The global identity endpoint requires an active Fullstory key. Check a Standard key from the intended organization and confirm its returned role.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.fullstory_regional_owner_key";
            readonly detail: "Anonymous initialize returned 401 with regional discovery on both public hosts. Verify tools/list with a Standard API key in its own region and account.";
        }, {
            readonly surface: "mcp";
            readonly needs: "oauth.fullstory_resource_uri_and_consent";
            readonly detail: "Both public issuers advertise dynamic registration and S256. The protected-resource records include a protocol-version query parameter. Confirm resource binding and consent before enabling OAuth.";
        }];
    };
};
export default _default;
