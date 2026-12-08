export default {
    "format": 1,
    "id": "dynatrace",
    "name": "Dynatrace",
    "reference": {
        "domain": "dynatrace.com",
        "categories": [
            "monitoring"
        ],
        "settings": [
            {
                "id": "endpoint",
                "label": "Dynatrace SaaS Classic hostname",
                "host": {
                    "suffixes": [
                        "live.dynatrace.com"
                    ]
                },
                "pattern": "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\\.live\\.dynatrace\\.com$",
                "placeholder": "fixture.live.dynatrace.com",
                "help": "Enter your environment hostname under live.dynatrace.com."
            }
        ],
        "credentials": {
            "access_token": {
                "type": "secret",
                "label": "Dynatrace Classic access token",
                "permissions": "Give the token the metrics.read scope to read metric descriptors for its environment.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Access token",
                        "secret": true,
                        "help": "Create a Classic access token with Read metrics in your SaaS Classic environment."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://docs.dynatrace.com/docs/dynatrace-api/environment-api/metric-v2/get-all-metrics",
                "base_url": "https://{endpoint}/api/v2",
                "accepts": [
                    {
                        "credential": "access_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Api-Token {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /metrics?pageSize=1",
                    "response_fields": [
                        "metrics"
                    ]
                },
                "actions": [
                    {
                        "name": "list_metric_descriptors",
                        "request": "GET /metrics?pageSize=20&fields=unit,aggregationTypes",
                        "summary": "Read up to twenty metric descriptors with units and supported aggregations."
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.dynatrace.com/docs/dynatrace-api/basics/dynatrace-api-authentication"
                ]
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.dynatrace.com/docs/dynatrace-api/environment-api/metric-v2/get-all-metrics"
                ],
                "quote": "To execute this request, you need an access token with metrics.read scope."
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.dynatrace_owner_read_receipt",
                "detail": "A positive receipt needs a SaaS Classic environment token. ActiveGate has its own endpoint configuration. Latest Dynatrace uses the separate DQL API."
            }
        ]
    }
};
