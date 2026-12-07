export default {
    "format": 1,
    "id": "elasticsearch",
    "name": "Elasticsearch",
    "reference": {
        "domain": "elastic.co",
        "categories": [
            "databases",
            "infrastructure"
        ],
        "settings": [
            {
                "id": "deployment_host",
                "label": "Elasticsearch endpoint hostname",
                "placeholder": "search.example.com",
                "help": "Use the hostname of your Elasticsearch HTTPS endpoint on port 443. In Elastic Cloud, copy the Elasticsearch endpoint from Connection details.",
                "host": {
                    "owner_named": true
                }
            },
            {
                "id": "index_name",
                "label": "Elasticsearch index name",
                "placeholder": "sample-index",
                "pattern": "^[a-z0-9][a-z0-9._-]{0,254}$",
                "help": "Enter one concrete index name starting with a lowercase ASCII letter or digit for the metadata read. A name that resolves to an alias or data stream can match several indices."
            }
        ],
        "credentials": {
            "elasticsearch_api_key": {
                "type": "secret",
                "label": "Elasticsearch API key",
                "permissions": "Use an Elasticsearch API key with view_index_metadata restricted to the configured concrete index. Restrict the key when creating it in Manage API keys.",
                "fields": [
                    {
                        "id": "key",
                        "label": "Encoded Elasticsearch API key",
                        "secret": true,
                        "help": "Copy the Encoded value from the Elasticsearch API key setup."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://{deployment_host}",
                "accepts": [
                    {
                        "credential": "elasticsearch_api_key",
                        "send": {
                            "header": "Authorization",
                            "value": "ApiKey {key}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /_security/_authenticate?filter_path=api_key.id",
                    "account": "{api_key.id}"
                },
                "actions": [
                    {
                        "name": "read_index_field_limit",
                        "request": "GET /{index_name}/_settings/index.mapping.total_fields.limit?allow_no_indices=false&expand_wildcards=none&include_defaults=true&filter_path=*.settings.index.mapping.total_fields.limit,*.defaults.index.mapping.total_fields.limit",
                        "summary": "Read the configured or default total-field limit for the selected index."
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://www.elastic.co/docs/api/elasticsearch/operation/operation-security-authenticate",
                    "https://www.elastic.co/docs/api/elasticsearch/operation/operation-security-create-api-key",
                    "https://www.elastic.co/docs/solutions/search/set-up/api-key-and-endpoints"
                ],
                "quote": "Authorization: ApiKey $ELASTIC_API_KEY"
            },
            "permissions": {
                "read": "2026-12-07",
                "from": [
                    "https://www.elastic.co/docs/reference/elasticsearch/security-privileges"
                ],
                "quote": "Read-only access to index and data stream metadata"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://www.elastic.co/docs/api/elasticsearch/operation/operation-indices-get-settings",
                    "https://www.elastic.co/docs/api/elasticsearch-serverless/operation/operation-security-authenticate",
                    "https://www.elastic.co/docs/api/elasticsearch-serverless/operation/operation-indices-get-settings",
                    "https://www.elastic.co/docs/reference/elasticsearch/index-settings/serverless",
                    "https://www.elastic.co/docs/reference/elasticsearch/rest-apis/common-options",
                    "https://raw.githubusercontent.com/elastic/elasticsearch-specification/9.5/output/openapi/elasticsearch-openapi.json"
                ]
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://www.elastic.co/docs/explore-analyze/ai-features/agent-builder/mcp-server",
                    "https://www.elastic.co/docs/deploy-manage/app-connections/connect-mcp-host",
                    "https://github.com/elastic/mcp-server-elasticsearch"
                ],
                "quote": "Use the MCP server URL shown in your OAuth client's details."
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://www.elastic.co/docs/explore-analyze/alerting/watcher/actions-webhook",
                    "https://www.elastic.co/docs/api/elasticsearch/operation/operation-watcher-put-watch",
                    "https://www.elastic.co/docs/reference/kibana/connectors-kibana/webhook-action-type"
                ],
                "quote": "You can specify request headers to send with the request with the headers field."
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.elasticsearch_openapi_size",
                "detail": "The official Elasticsearch 9.5 OpenAPI document exceeds the 4 MiB import limit. The identity check and named read use explicit REST requests."
            },
            {
                "surface": "api",
                "needs": "api.elasticsearch_deployment_address",
                "detail": "The configured base is an HTTPS hostname on port 443. Self-managed endpoints with a custom port, private network or private CA require deployment-specific connectivity."
            },
            {
                "surface": "mcp",
                "needs": "mcp.elasticsearch_deployment_endpoint",
                "detail": "Agent Builder MCP uses a deployment's Kibana endpoint and space. OAuth uses a preregistered client on Serverless. Elastic also documents a separate legacy MCP server run by the owner."
            },
            {
                "surface": "events",
                "needs": "events.elasticsearch_custom_delivery",
                "detail": "An owner configures Watcher actions or Kibana connectors with a destination and delivery credentials. The examples cover those actions and leave a body signature and signed delivery fixture unspecified."
            }
        ]
    }
};
