declare const _default: {
    readonly format: 1;
    readonly id: "chroma";
    readonly name: "Chroma";
    readonly reference: {
        readonly domain: "trychroma.com";
        readonly categories: readonly ["infrastructure"];
        readonly settings: readonly [{
            readonly id: "tenant";
            readonly label: "Chroma Cloud tenant UUID";
            readonly placeholder: "00000000-0000-4000-8000-000000000000";
            readonly pattern: "^[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$";
            readonly help: "Copy the tenant UUID from Chroma Cloud.";
        }];
        readonly credentials: {
            readonly database_key: {
                readonly type: "secret";
                readonly label: "Chroma Cloud database API key";
                readonly permissions: "The key's grants determine which databases it can see. The definition reads the cloud identity and one page of database names.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Chroma Cloud API key";
                    readonly secret: true;
                }];
            };
            readonly package_search_key: {
                readonly type: "secret";
                readonly label: "Chroma Package Search API key";
                readonly permissions: "Use the key issued specifically for Package Search. Its tools search and retrieve code from supported public packages.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Package Search API key";
                    readonly secret: true;
                    readonly help: "Sign in from Chroma's Package Search page, choose Get API Key, then use the key shown under Other.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://docs.trychroma.com/reference/chroma-api/authentication/get-user-identity.md";
                readonly base_url: "https://api.trychroma.com/api/v2";
                readonly accepts: readonly [{
                    readonly credential: "database_key";
                    readonly send: {
                        readonly header: "X-Chroma-Token";
                        readonly value: "{token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /auth/identity";
                    readonly account: "{tenant}";
                    readonly response_fields: readonly ["user_id", "tenant", "databases"];
                };
                readonly actions: readonly [{
                    readonly name: "list_databases";
                    readonly request: "GET /tenants/{tenant}/databases?limit=10&offset=0";
                    readonly summary: "Read metadata for up to ten databases in the configured tenant. This does not read the database's records.";
                }];
            };
            readonly mcp: {
                readonly url: "https://mcp.trychroma.com/package-search/v1";
                readonly accepts: readonly [{
                    readonly credential: "package_search_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.trychroma.com/reference/chroma-api/authentication/get-user-identity.md", "https://docs.trychroma.com/reference/chroma-api/database/list-databases.md"];
                readonly quote: "Returns the current user's identity, tenant, and databases.";
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.trychroma.com/cloud/package-search/mcp.md"];
                readonly quote: "https://mcp.trychroma.com/package-search/v1";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.chroma_cloud_owner_tenant_receipt";
            readonly detail: "The Cloud API reference records the credential header, identity response and scoped pagination. An owner key valid for the selected tenant remains unverified.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.chroma_package_search_key_usage";
            readonly detail: "The vendor publishes an authenticated hosted Package Search MCP endpoint. Initialization and one read with a Package Search key remain pending.";
        }];
    };
};
export default _default;
