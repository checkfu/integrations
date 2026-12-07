export default {
    "format": 1,
    "id": "apitemplate-io",
    "name": "APITemplate.io",
    "reference": {
        "domain": "apitemplate.io",
        "categories": [
            "documents",
            "design"
        ],
        "settings": [
            {
                "id": "region",
                "label": "APITemplate.io API region",
                "default": "sg",
                "help": "Choose the API region where your requests and generated files should be processed and stored.",
                "choices": [
                    {
                        "value": "sg",
                        "label": "Singapore",
                        "hosts": {
                            "api": "rest.apitemplate.io"
                        }
                    },
                    {
                        "value": "eu",
                        "label": "Europe (Frankfurt)",
                        "hosts": {
                            "api": "rest-de.apitemplate.io"
                        }
                    },
                    {
                        "value": "us",
                        "label": "US East (N. Virginia)",
                        "hosts": {
                            "api": "rest-us.apitemplate.io"
                        }
                    },
                    {
                        "value": "au",
                        "label": "Australia (Sydney)",
                        "hosts": {
                            "api": "rest-au.apitemplate.io"
                        }
                    }
                ]
            }
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "APITemplate.io API key",
                "permissions": "Grants API access to the selected personal or team workspace, including template management and generating or deleting files.",
                "fields": [
                    {
                        "id": "key",
                        "label": "Workspace API key",
                        "secret": true,
                        "help": "In the intended workspace, open API Integration and copy an active key from the API Key section."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://apitemplate.io/docs/integrations/rest-api/",
                "base_url": "https://{region.api}",
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "X-API-KEY",
                            "value": "{key}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /v2/account-information",
                    "expect": {
                        "status": "success"
                    },
                    "response_fields": [
                        "api_quota"
                    ]
                },
                "actions": [
                    {
                        "name": "list_templates",
                        "request": "GET /v2/list-templates?limit=5",
                        "summary": "List up to five templates in the connected workspace."
                    }
                ],
                "writes": [
                    "delete-object"
                ],
                "refused": [
                    {
                        "method": "GET",
                        "path": "/v2/delete-object"
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://apitemplate.io/docs/getting-started/get-api-key/#using-your-api-key",
                    "https://apitemplate.io/docs/faq/api-keys/"
                ],
                "quote": "Include your API key in the X-API-KEY header of every API request:"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://apitemplate.io/docs/integrations/rest-api/",
                    "https://apitemplateio.s3.ap-southeast-1.amazonaws.com/redoc_apiv2/apitemplateiov2_api.yaml"
                ],
                "quote": "Delete a PDF or an image from CDN and mark the transaction as deleted"
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://apitemplate.io/docs/integrations/overview/#webhooks",
                    "https://apitemplateio.s3.ap-southeast-1.amazonaws.com/redoc_apiv2/apitemplateiov2_api.yaml"
                ],
                "quote": "The HTTP headers of the webhook, it should be a base64 encoded JSON object."
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://apitemplate.io/docs/integrations/overview/",
                    "https://github.com/APITemplate-io"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.openapi_json_document",
                "detail": "The vendor publishes an OpenAPI YAML document. A vendor-published JSON description remains unverified."
            },
            {
                "surface": "events",
                "needs": "events.vendor_delivery_proof",
                "detail": "Asynchronous PDF creation can send a per-job GET or POST callback. Create PDF supports caller-provided webhook headers. A vendor delivery fixture and a provider signing protocol remain unverified."
            },
            {
                "surface": "mcp",
                "needs": "mcp.vendor_endpoint",
                "detail": "A first-party APITemplate.io MCP server remains unverified."
            }
        ]
    }
};
