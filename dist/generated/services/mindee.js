export default {
    "format": 1,
    "id": "mindee",
    "name": "Mindee",
    "surfaces": {
        "webhook": {
            "setup": "import"
        }
    },
    "reference": {
        "domain": "mindee.com",
        "categories": [
            "documents"
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Mindee V2 API key",
                "permissions": "The key grants access to all models in the issuing organization. Successfully processed pages count toward the issuing organization's usage and any overages.",
                "fields": [
                    {
                        "id": "key",
                        "label": "API key",
                        "secret": true,
                        "help": "In the Mindee V2 platform, open Settings, select API Keys, and create a key for the intended organization. Copy it when it is displayed."
                    }
                ]
            },
            "signing_secret": {
                "type": "secret",
                "label": "Mindee webhook signing secret",
                "permissions": "Verifies callbacks for the configured webhook endpoint.",
                "fields": [
                    {
                        "id": "secret",
                        "label": "Signing secret",
                        "secret": true,
                        "help": "Copy the signing secret from the webhook in the intended Mindee model."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://api-v2.mindee.net",
                "url": "https://docs.mindee.com/integrations/api-reference",
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "Authorization",
                            "value": "{key}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /v2/search/models?page=1&per_page=1",
                    "expect": {
                        "pagination.page": 1,
                        "pagination.per_page": 1
                    },
                    "response_fields": [
                        "models"
                    ]
                },
                "actions": [
                    {
                        "name": "get_job_status",
                        "request": "GET /v2/jobs/{job_id}?redirect=false",
                        "summary": "Read the status of one existing inference job without following its redirect to the processed result.",
                        "input": {
                            "job_id": {
                                "type": "string",
                                "required": true,
                                "description": "UUID v4 of an existing Mindee V2 job."
                            }
                        }
                    }
                ]
            },
            "mcp": {
                "url": "https://docs.mindee.com/~gitbook/mcp"
            },
            "events": {
                "accepts": [
                    {
                        "credential": "signing_secret"
                    }
                ],
                "setup": [
                    "In Mindee V2, open the intended model, select Webhooks, and choose Add Webhook.",
                    "Use this callback URL: {events_url}",
                    "Copy the endpoint's Signing Secret and its webhook ID. Use the webhook ID when submitting jobs that should deliver to this endpoint."
                ],
                "by_hand": true,
                "verify": {
                    "type": "hmac_sha256",
                    "encoding": "hex",
                    "header": "X-Signature",
                    "header_format": "{signature}",
                    "signed_content": "{body}"
                },
                "examples": [
                    {
                        "name": "Mindee Node SDK V2 extraction buffer signature",
                        "source": "https://raw.githubusercontent.com/mindee/mindee-api-nodejs/main/tests/v2/parsing/localResponse.spec.ts",
                        "at": "2026-12-07T00:00:00Z",
                        "secret": "ogNjY44MhvKPGTtVsI8zG82JqWQa68woYQH",
                        "headers": {
                            "Content-Type": "application/json",
                            "X-Signature": "e51bdf80f1a08ed44ee161100fc30a25cb35b4ede671b0a575dc9064a3f5dbf1"
                        },
                        "body": "{  \"inference\": {    \"id\": \"12345678-1234-1234-1234-123456789abc\",    \"job\": {      \"id\": \"12345678-1234-1234-1234-jobid1234567\"    },    \"model\": {      \"id\": \"test-model-id\"    },    \"file\": {      \"name\": \"test-file-name.jpg\",      \"alias\": null,      \"page_count\": 1,      \"mime_type\": \"image/jpeg\"    },    \"result\": {      \"fields\": {        \"field_simple_string\": {          \"value\": \"field_simple_string-value\",          \"confidence\": \"Certain\",          \"locations\": [            {\"page\": 0, \"polygon\": [[0, 0], [0, 0], [1, 1], [1, 1]]}          ]        },        \"field_simple_float\": {          \"value\": 1.1,          \"confidence\": \"High\",          \"locations\": [            {\"page\": 0, \"polygon\": [[0, 0], [0, 0], [1, 1], [1, 1]]}          ]        },        \"field_simple_int\": {          \"value\": 12,          \"confidence\": \"Medium\",          \"locations\": [            {\"page\": 0, \"polygon\": [[0, 0], [0, 0], [1, 1], [1, 1]]}          ]        },        \"field_simple_zero\": {          \"value\": 0,          \"confidence\": \"Low\",          \"locations\": [            {\"page\": 0, \"polygon\": [[0, 0], [0, 0], [1, 1], [1, 1]]}          ]        },        \"field_simple_bool\": {          \"value\": true,          \"confidence\": null,          \"locations\": [            {\"page\": 0, \"polygon\": [[0, 0], [0, 0], [1, 1], [1, 1]]}          ]        },        \"field_simple_null\": {          \"value\": null,          \"confidence\": null,          \"locations\": [            {\"page\": 0, \"polygon\": [[0, 0], [0, 0], [1, 1], [1, 1]]}          ]        },        \"field_simple_list\": {          \"items\": [            {              \"value\": \"field_simple_list-0-value\",              \"confidence\": \"Medium\",              \"locations\": [                {\"page\": 0, \"polygon\": [[0, 0], [0, 0], [1, 1], [1, 1]]}              ]            },            {              \"value\": \"field_simple_list-1-value\",              \"confidence\": null,              \"locations\": [                {\"page\": 0, \"polygon\": [[0, 0], [0, 0], [1, 1], [1, 1]]}              ]            }          ]        },        \"field_object\": {          \"fields\": {            \"subfield_1\": {              \"value\": \"field_object-subfield_1-value\",              \"confidence\": \"High\",              \"locations\": [                {\"page\": 0, \"polygon\": [[0, 0], [0, 0], [1, 1], [1, 1]]}              ]            },            \"subfield_2\": {              \"value\": \"field_object-subfield_2-value\",              \"confidence\": null,              \"locations\": [                {\"page\": 0, \"polygon\": [[0, 0], [0, 0], [1, 1], [1, 1]]}              ]            }          }        },        \"field_object_list\": {          \"items\": [            {              \"fields\": {                \"subfield_1\": {                  \"value\": \"field_object_list-0-subfield_1-value\",                  \"confidence\": \"Low\",                  \"locations\": [                    {\"page\": 0, \"polygon\": [[0, 0], [0, 0], [1, 1], [1, 1]]}                  ]                },                \"subfield_2\": {                  \"value\": \"field_object_list-0-subfield_2-value\",                  \"confidence\": null,                  \"locations\": [                    {\"page\": 0, \"polygon\": [[0, 0], [0, 0], [1, 1], [1, 1]]}                  ]                }              }            },            {              \"fields\": {                \"subfield_1\": {                  \"value\": \"field_object_list-1-subfield_1-value\",                  \"confidence\": null,                  \"locations\": [                    {\"page\": 0, \"polygon\": [[0, 0], [0, 0], [1, 1], [1, 1]]}                  ]                },                \"subfield_2\": {                  \"value\": \"field_object_list-1-subfield_2-value\",                  \"confidence\": null,                  \"locations\": [                    {\"page\": 0, \"polygon\": [[0, 0], [0, 0], [1, 1], [1, 1]]}                  ]                }              }            }          ]        }      },      \"raw_text\": null,      \"rag\": null    },    \"active_options\": {      \"raw_text\": true,      \"rag\": false,      \"polygon\": false,      \"confidence\": false,      \"text_context\": false,      \"data_schema\": {        \"replace\": false      }    }  }}",
                        "expected": {
                            "proof": "signature",
                            "event": null,
                            "id": null,
                            "account": null
                        }
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.mindee.com/integrations/api-keys.md",
                    "https://docs.mindee.com/account-management/billing"
                ],
                "quote": "Each API Key grants access to all models within the organization."
            },
            "api_authentication": {
                "read": "2026-12-07",
                "from": [
                    "https://raw.githubusercontent.com/mindee/mindee-api-nodejs/main/src/v2/http/apiSettings.ts"
                ],
                "quote": "Authorization: `${this.apiKey}`,"
            },
            "api_version": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.mindee.com/integrations/api-overview.md",
                    "https://status.mindee.com/"
                ],
                "quote": "V1 and V2 do not share API key information."
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.mindee.com/integrations/api-reference/search.md",
                    "https://docs.mindee.com/integrations/polling-for-results.md"
                ],
                "quote": "Search for models within the organization linked to the API key."
            },
            "openapi": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.mindee.com/integrations/api-reference.md",
                    "https://api-v2.mindee.net/openapi.json"
                ]
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.mindee.com/llms.txt"
                ],
                "quote": "Agents can also search and read this documentation"
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.mindee.com/integrations/client-libraries-sdk/process-the-response.md"
                ],
                "quote": "hmac_signature = request.headers.get(\"X-Signature\")"
            },
            "event_algorithm": {
                "read": "2026-12-07",
                "from": [
                    "https://raw.githubusercontent.com/mindee/mindee-api-nodejs/main/src/parsing/baseLocalResponse.ts"
                ],
                "quote": "const algorithm = \"sha256\";"
            },
            "event_signing": {
                "read": "2026-12-07",
                "from": [
                    "https://raw.githubusercontent.com/mindee/mindee-api-nodejs/main/src/parsing/baseLocalResponse.ts",
                    "https://raw.githubusercontent.com/mindee/mindee-api-nodejs/main/tests/v2/parsing/localResponse.spec.ts",
                    "https://raw.githubusercontent.com/mindee/client-lib-test-data/e6d5046f09c9c3fed4cf086c340664da50734615/v2/products/extraction/standard_field_types.json"
                ],
                "quote": "hmac.update(this.fileBytes); return hmac.digest(\"hex\");"
            },
            "event_registration": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.mindee.com/integrations/webhooks.md"
                ],
                "quote": "Webhook endpoints are set up on a per-model basis."
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.mindee_live_credential_check",
                "detail": "The bounded model search checks organization access and permits an empty model list. The result supplies no organization identity. Live key acceptance remains unverified."
            },
            {
                "surface": "api",
                "needs": "api.mindee_full_openapi_import",
                "detail": "The exact public OpenAPI 3.1 document compiles the model search and job status operations. The full import skips a multipart upload and an OCR GET that declares a request body. The named job read fixes redirect to false."
            },
            {
                "surface": "mcp",
                "needs": "mcp.mindee_organization_tools",
                "detail": "Anonymous initialize and tools listing confirm a public documentation server with three documentation reads and a sendFeedback action that reports issues to Mindee. Organization and inference tools over MCP remain unverified."
            },
            {
                "surface": "events",
                "needs": "events.mindee_live_delivery",
                "detail": "The SDK's published buffer fixture proves the HMAC format for its exact signed bytes. Live delivery and any line-ending normalization by the sender remain unverified. The catalog derives no delivery identifier or signature timestamp."
            },
            {
                "surface": "events",
                "needs": "events.mindee_registration_api",
                "detail": "Create and delete model webhooks in the Mindee platform. API submissions can select the configured webhook by UUID. Programmatic endpoint registration remains undocumented in the public V2 API."
            }
        ]
    }
};
