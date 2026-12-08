declare const _default: {
    readonly format: 1;
    readonly id: "dynatrace";
    readonly name: "Dynatrace";
    readonly reference: {
        readonly domain: "dynatrace.com";
        readonly categories: readonly ["monitoring"];
        readonly settings: readonly [{
            readonly id: "endpoint";
            readonly label: "Dynatrace SaaS Classic hostname";
            readonly host: {
                readonly suffixes: readonly ["live.dynatrace.com"];
            };
            readonly pattern: "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\\.live\\.dynatrace\\.com$";
            readonly placeholder: "fixture.live.dynatrace.com";
            readonly help: "Enter your environment hostname under live.dynatrace.com.";
        }];
        readonly credentials: {
            readonly access_token: {
                readonly type: "secret";
                readonly label: "Dynatrace Classic access token";
                readonly permissions: "Give the token the metrics.read scope to read metric descriptors for its environment.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Access token";
                    readonly secret: true;
                    readonly help: "Create a Classic access token with Read metrics in your SaaS Classic environment.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://docs.dynatrace.com/docs/dynatrace-api/environment-api/metric-v2/get-all-metrics";
                readonly base_url: "https://{endpoint}/api/v2";
                readonly accepts: readonly [{
                    readonly credential: "access_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Api-Token {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /metrics?pageSize=1";
                    readonly response_fields: readonly ["metrics"];
                };
                readonly actions: readonly [{
                    readonly name: "list_metric_descriptors";
                    readonly request: "GET /metrics?pageSize=20&fields=unit,aggregationTypes";
                    readonly summary: "Read up to twenty metric descriptors with units and supported aggregations.";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.dynatrace.com/docs/dynatrace-api/basics/dynatrace-api-authentication"];
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.dynatrace.com/docs/dynatrace-api/environment-api/metric-v2/get-all-metrics"];
                readonly quote: "To execute this request, you need an access token with metrics.read scope.";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.dynatrace_owner_read_receipt";
            readonly detail: "A positive receipt needs a SaaS Classic environment token. ActiveGate has its own endpoint configuration. Latest Dynatrace uses the separate DQL API.";
        }];
    };
};
export default _default;
