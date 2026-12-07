declare const _default: {
    readonly format: 1;
    readonly id: "algolia";
    readonly name: "Algolia";
    readonly reference: {
        readonly domain: "algolia.com";
        readonly categories: readonly ["infrastructure"];
        readonly settings: readonly [{
            readonly id: "application_id";
            readonly label: "Algolia application ID";
            readonly pattern: "^[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?$";
            readonly help: "Copy the Application ID from the Algolia dashboard for the application that issued the API key. Enter the ID by itself.";
        }];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Algolia API key with List indices access";
                readonly permissions: "Use the listIndexes ACL and restrict the key to the indices the integration needs. The credential check and action read index metadata from this application.";
                readonly fields: readonly [{
                    readonly id: "api_key";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "Create a key under API Keys in the Algolia dashboard. Give it the List indices ACL. The predefined Search-Only key includes listIndexes and settings. A custom key with only the search ACL cannot list indices.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://{application_id}.algolia.net";
                readonly headers: {
                    readonly "X-Algolia-Application-ID": "{application_id}";
                };
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "X-Algolia-API-Key";
                        readonly value: "{api_key}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /1/indexes?page=0&hitsPerPage=1";
                    readonly response_fields: readonly ["items", "nbPages"];
                };
                readonly actions: readonly [{
                    readonly name: "list_one_index";
                    readonly request: "GET /1/indexes?page=0&hitsPerPage=1";
                    readonly summary: "Read the first page of index metadata, with at most one index and its name, size, record count, timestamps, replica and A/B test details when present.";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://www.algolia.com/doc/guides/security/api-keys", "https://support.algolia.com/hc/en-us/articles/51122015335313-Why-does-my-Search-Only-API-key-include-listIndexes-and-settings-ACLs", "https://www.algolia.com/doc/rest-api/search/list-indices"];
                readonly quote: "Your Algolia API key with the necessary permissions to make the request.";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://www.algolia.com/doc/rest-api/search/list-indices", "https://raw.githubusercontent.com/algolia/api-clients-automation/main/specs/search/spec.yml"];
                readonly quote: "Required ACL: listIndexes";
            };
            readonly anonymous_demo: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://github.com/algolia/instant-search-demo"];
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://www.algolia.com/doc/guides/model-context-protocol", "https://www.algolia.com/doc/guides/model-context-protocol/productivity-mcp", "https://changelog.algolia.com/productivity-mcp-now-supports-more-ai-developer-tools-2sVWP6", "https://mcp.algolia.com/.well-known/oauth-protected-resource/mcp", "https://dashboard.algolia.com/.well-known/oauth-authorization-server"];
                readonly quote: "Each user signs in separately, and their Algolia permissions determine what they can access.";
            };
            readonly usage: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://support.algolia.com/hc/en-us/articles/17245378392977-How-does-Algolia-count-search-requests-operations-and-records"];
            };
            readonly insights: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://www.algolia.com/doc/rest-api/insights"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.algolia_search_openapi_projection";
            readonly detail: "The upstream Search API spec has relative references and includes index, data, and key mutations. The named metadata read fixes the page size and uses the application-specific base and header. Search usage and optional APIs depend on the application plan.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.algolia_productivity_oauth_discovery";
            readonly detail: "Algolia documents read-only Productivity MCP at https://mcp.algolia.com/mcp. Enable it for the account under Generative AI, MCP Servers, Productivity, and sign in per user. The vendor documents matching supported clients to redirect URIs. With a client User-Agent, public initialization returned a Bearer challenge with matching resource and issuer metadata. The issuer advertises S256, public clients, and dynamic registration. Generic client enrollment, consent, and authenticated tools remain unverified. Algolia Public MCP is configured separately for a selected application's indices and counts usage against that application's plan.";
        }, {
            readonly surface: "events";
            readonly needs: "events.algolia_search_delivery_proof";
            readonly detail: "The Insights API receives events sent by applications. An outbound Search API event registration, signed delivery, and verifier fixture remain unqualified.";
        }];
    };
};
export default _default;
