declare const _default: {
    readonly format: 1;
    readonly id: "crowdstrike";
    readonly name: "CrowdStrike";
    readonly reference: {
        readonly domain: "crowdstrike.com";
        readonly categories: readonly ["infrastructure"];
        readonly settings: readonly [{
            readonly id: "host";
            readonly label: "Falcon API cloud host";
            readonly placeholder: "api.crowdstrike.com";
            readonly pattern: "^api\\.(?:(?:us-2|eu-1)\\.)?crowdstrike\\.com$";
            readonly host: {
                readonly suffixes: readonly ["crowdstrike.com"];
            };
            readonly help: "Enter api.crowdstrike.com, api.us-2.crowdstrike.com, or api.eu-1.crowdstrike.com for the tenant's commercial cloud.";
        }];
        readonly credentials: {
            readonly client: {
                readonly type: "client_credentials";
                readonly label: "Falcon API client";
                readonly token_url: "https://{host}/oauth2/token";
                readonly client_auth: "client_secret_post";
                readonly scopes: readonly [];
                readonly permissions: "Grants the Falcon API client permissions assigned in the selected cloud. Enable Hosts read for the bounded ID query.";
                readonly client: {
                    readonly setup: readonly ["In the Falcon console, create a client under API clients and keys and enable Hosts read access.", "Enter the client ID and secret and select the tenant's API cloud."];
                };
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://{host}";
                readonly accepts: readonly [{
                    readonly credential: "client";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {access_token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /devices/queries/devices/v1?limit=1";
                    readonly response_fields: readonly ["resources"];
                };
                readonly actions: readonly [{
                    readonly name: "list_host_ids";
                    readonly request: "GET /devices/queries/devices/v1?limit=20";
                    readonly summary: "Read one bounded page of device identifiers permitted by the Falcon client.";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developer.crowdstrike.com/api-reference/collections/hosts/#querydevicesbyfilter", "https://raw.githubusercontent.com/CrowdStrike/gofalcon/main/falcon/models/msa_query_response.go"];
                readonly quote: "/devices/queries/devices/v1";
            };
            readonly credentials: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developer.crowdstrike.com/api-reference/collections/oauth2/", "https://developer.crowdstrike.com/sdks/python/"];
                readonly quote: "/oauth2/token";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.falcon_scoped_owner_check";
            readonly detail: "Confirm a successful Hosts read using a least-privilege client in its own commercial cloud. Government clouds and parent-managed child CID delegation need separate scope verification.";
        }];
    };
};
export default _default;
