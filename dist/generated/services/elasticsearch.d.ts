declare const _default: {
    readonly format: 1;
    readonly id: "elasticsearch";
    readonly name: "Elasticsearch";
    readonly reference: {
        readonly domain: "elastic.co";
        readonly categories: readonly ["databases", "infrastructure"];
        readonly settings: readonly [{
            readonly id: "deployment_host";
            readonly label: "Elasticsearch endpoint hostname";
            readonly placeholder: "search.example.com";
            readonly help: "Use the hostname of your Elasticsearch HTTPS endpoint on port 443. In Elastic Cloud, copy the Elasticsearch endpoint from Connection details.";
            readonly host: {
                readonly owner_named: true;
            };
        }, {
            readonly id: "index_name";
            readonly label: "Elasticsearch index name";
            readonly placeholder: "sample-index";
            readonly pattern: "^[a-z0-9][a-z0-9._-]{0,254}$";
            readonly help: "Enter one concrete index name starting with a lowercase ASCII letter or digit for the metadata read. A name that resolves to an alias or data stream can match several indices.";
        }];
        readonly credentials: {
            readonly elasticsearch_api_key: {
                readonly type: "secret";
                readonly label: "Elasticsearch API key";
                readonly permissions: "Use an Elasticsearch API key with view_index_metadata restricted to the configured concrete index. Restrict the key when creating it in Manage API keys.";
                readonly fields: readonly [{
                    readonly id: "key";
                    readonly label: "Encoded Elasticsearch API key";
                    readonly secret: true;
                    readonly help: "Copy the Encoded value from the Elasticsearch API key setup.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://{deployment_host}";
                readonly accepts: readonly [{
                    readonly credential: "elasticsearch_api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "ApiKey {key}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /_security/_authenticate?filter_path=api_key.id";
                    readonly account: "{api_key.id}";
                };
                readonly actions: readonly [{
                    readonly name: "read_index_field_limit";
                    readonly request: "GET /{index_name}/_settings/index.mapping.total_fields.limit?allow_no_indices=false&expand_wildcards=none&include_defaults=true&filter_path=*.settings.index.mapping.total_fields.limit,*.defaults.index.mapping.total_fields.limit";
                    readonly summary: "Read the configured or default total-field limit for the selected index.";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://www.elastic.co/docs/api/elasticsearch/operation/operation-security-authenticate", "https://www.elastic.co/docs/api/elasticsearch/operation/operation-security-create-api-key", "https://www.elastic.co/docs/solutions/search/set-up/api-key-and-endpoints"];
                readonly quote: "Authorization: ApiKey $ELASTIC_API_KEY";
            };
            readonly permissions: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://www.elastic.co/docs/reference/elasticsearch/security-privileges"];
                readonly quote: "Read-only access to index and data stream metadata";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://www.elastic.co/docs/api/elasticsearch/operation/operation-indices-get-settings", "https://www.elastic.co/docs/api/elasticsearch-serverless/operation/operation-security-authenticate", "https://www.elastic.co/docs/api/elasticsearch-serverless/operation/operation-indices-get-settings", "https://www.elastic.co/docs/reference/elasticsearch/index-settings/serverless", "https://www.elastic.co/docs/reference/elasticsearch/rest-apis/common-options", "https://raw.githubusercontent.com/elastic/elasticsearch-specification/9.5/output/openapi/elasticsearch-openapi.json"];
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://www.elastic.co/docs/explore-analyze/ai-features/agent-builder/mcp-server", "https://www.elastic.co/docs/deploy-manage/app-connections/connect-mcp-host", "https://github.com/elastic/mcp-server-elasticsearch"];
                readonly quote: "Use the MCP server URL shown in your OAuth client's details.";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://www.elastic.co/docs/explore-analyze/alerting/watcher/actions-webhook", "https://www.elastic.co/docs/api/elasticsearch/operation/operation-watcher-put-watch", "https://www.elastic.co/docs/reference/kibana/connectors-kibana/webhook-action-type"];
                readonly quote: "You can specify request headers to send with the request with the headers field.";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.elasticsearch_openapi_size";
            readonly detail: "The official Elasticsearch 9.5 OpenAPI document exceeds the 4 MiB import limit. The identity check and named read use explicit REST requests.";
        }, {
            readonly surface: "api";
            readonly needs: "api.elasticsearch_deployment_address";
            readonly detail: "The configured base is an HTTPS hostname on port 443. Self-managed endpoints with a custom port, private network or private CA require deployment-specific connectivity.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.elasticsearch_deployment_endpoint";
            readonly detail: "Agent Builder MCP uses a deployment's Kibana endpoint and space. OAuth uses a preregistered client on Serverless. Elastic also documents a separate legacy MCP server run by the owner.";
        }, {
            readonly surface: "events";
            readonly needs: "events.elasticsearch_custom_delivery";
            readonly detail: "An owner configures Watcher actions or Kibana connectors with a destination and delivery credentials. The examples cover those actions and leave a body signature and signed delivery fixture unspecified.";
        }];
    };
};
export default _default;
