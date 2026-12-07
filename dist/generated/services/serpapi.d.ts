declare const _default: {
    readonly format: 1;
    readonly id: "serpapi";
    readonly name: "SerpApi";
    readonly reference: {
        readonly domain: "serpapi.com";
        readonly categories: readonly ["infrastructure"];
        readonly settings: readonly [{
            readonly id: "location_query";
            readonly label: "Location name";
            readonly placeholder: "Austin";
            readonly pattern: "^[^\\s\\x00-\\x1f\\x7f](?:[^\\x00-\\x1f\\x7f]{0,198}[^\\s\\x00-\\x1f\\x7f])?$";
            readonly help: "Enter a city or location name to look up in SerpApi's location catalog.";
        }];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "SerpApi API key";
                readonly permissions: "Hosted MCP uses the key to search and extract pages on the SerpApi account. Live searches and extraction can consume the account's search quota or credits.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "Copy the private key from Manage API Key in the SerpApi dashboard.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://serpapi.com/locations-api";
                readonly base_url: "https://serpapi.com";
                readonly actions: readonly [{
                    readonly name: "find_supported_location";
                    readonly request: "GET /locations.json?q={location_query}&limit=1";
                    readonly summary: "Read the highest-reach matching entry in SerpApi's public location catalog, including its canonical name when found.";
                }];
            };
            readonly mcp: {
                readonly url: "https://mcp.serpapi.com/mcp";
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
            readonly locations: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://serpapi.com/locations-api", "https://serpapi.com/integrations/cli"];
                readonly quote: "Free, and needs no API key.";
            };
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://serpapi.com/account-api", "https://serpapi.com/manage-api-key"];
                readonly quote: "Parameter is your SerpApi private key.";
            };
            readonly archive: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://serpapi.com/search-archive-api", "https://serpapi.com/integrations/cli"];
                readonly quote: "Search Archive API allows you to fetch searches created with our API.";
            };
            readonly search: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://serpapi.com/api-status-and-error-codes", "https://serpapi.com/extract-api", "https://serpapi.com/integrations/cli"];
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://serpapi.com/integrations/mcp", "https://raw.githubusercontent.com/serpapi/serpapi-mcp/main/README.md"];
                readonly quote: "Authorization: Bearer YOUR_API_KEY";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.serpapi_private_account_check";
            readonly detail: "The free GET /account.json endpoint takes the api_key in the query and returns it in the response body. Credential checking needs protected query placement and a receipt limited to documented account fields.";
        }, {
            readonly surface: "api";
            readonly needs: "api.serpapi_archive_transport";
            readonly detail: "GET /searches/{search_id}.json reads one archived search for free and documents an api_key query parameter. The JSON response contains search results and metadata. REST key placement and an archive read remain unqualified. Ordinary search requests can consume credits on a cache miss.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.serpapi_authenticated_tool_use";
            readonly detail: "Anonymous Streamable HTTP initialization and tool listing succeeded. The vendor requires an API key for tool calls and recommends the bearer header. Authenticated tool use remains unverified. The catalog uses a fixed endpoint without a key in its URL.";
        }, {
            readonly surface: "events";
            readonly needs: "events.serpapi_async_completion";
            readonly detail: "SerpApi documents polling Search Archive for the status of an asynchronous search. A first-party push notification, registration operation, and delivery proof remain unverified.";
        }];
    };
};
export default _default;
