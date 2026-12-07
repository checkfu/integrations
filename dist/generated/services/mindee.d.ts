declare const _default: {
    readonly format: 1;
    readonly id: "mindee";
    readonly name: "Mindee";
    readonly surfaces: {
        readonly webhook: {
            readonly setup: "import";
        };
    };
    readonly reference: {
        readonly domain: "mindee.com";
        readonly categories: readonly ["documents"];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Mindee V2 API key";
                readonly permissions: "The key grants access to all models in the issuing organization. Successfully processed pages count toward the issuing organization's usage and any overages.";
                readonly fields: readonly [{
                    readonly id: "key";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "In the Mindee V2 platform, open Settings, select API Keys, and create a key for the intended organization. Copy it when it is displayed.";
                }];
            };
            readonly signing_secret: {
                readonly type: "secret";
                readonly label: "Mindee webhook signing secret";
                readonly permissions: "Verifies callbacks for the configured webhook endpoint.";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "Signing secret";
                    readonly secret: true;
                    readonly help: "Copy the signing secret from the webhook in the intended Mindee model.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://api-v2.mindee.net";
                readonly url: "https://docs.mindee.com/integrations/api-reference";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "{key}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /v2/search/models?page=1&per_page=1";
                    readonly expect: {
                        readonly "pagination.page": 1;
                        readonly "pagination.per_page": 1;
                    };
                    readonly response_fields: readonly ["models"];
                };
                readonly actions: readonly [{
                    readonly name: "get_job_status";
                    readonly request: "GET /v2/jobs/{job_id}?redirect=false";
                    readonly summary: "Read the status of one existing inference job without following its redirect to the processed result.";
                    readonly input: {
                        readonly job_id: {
                            readonly type: "string";
                            readonly required: true;
                            readonly description: "UUID v4 of an existing Mindee V2 job.";
                        };
                    };
                }];
            };
            readonly mcp: {
                readonly url: "https://docs.mindee.com/~gitbook/mcp";
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "signing_secret";
                }];
                readonly setup: readonly ["In Mindee V2, open the intended model, select Webhooks, and choose Add Webhook.", "Use this callback URL: {events_url}", "Copy the endpoint's Signing Secret and its webhook ID. Use the webhook ID when submitting jobs that should deliver to this endpoint."];
                readonly by_hand: true;
                readonly verify: {
                    readonly type: "hmac_sha256";
                    readonly encoding: "hex";
                    readonly header: "X-Signature";
                    readonly header_format: "{signature}";
                    readonly signed_content: "{body}";
                };
                readonly examples: readonly [{
                    readonly name: "Mindee Node SDK V2 extraction buffer signature";
                    readonly source: "https://raw.githubusercontent.com/mindee/mindee-api-nodejs/main/tests/v2/parsing/localResponse.spec.ts";
                    readonly at: "2026-12-07T00:00:00Z";
                    readonly secret: "ogNjY44MhvKPGTtVsI8zG82JqWQa68woYQH";
                    readonly headers: {
                        readonly "Content-Type": "application/json";
                        readonly "X-Signature": "e51bdf80f1a08ed44ee161100fc30a25cb35b4ede671b0a575dc9064a3f5dbf1";
                    };
                    readonly body: "{  \"inference\": {    \"id\": \"12345678-1234-1234-1234-123456789abc\",    \"job\": {      \"id\": \"12345678-1234-1234-1234-jobid1234567\"    },    \"model\": {      \"id\": \"test-model-id\"    },    \"file\": {      \"name\": \"test-file-name.jpg\",      \"alias\": null,      \"page_count\": 1,      \"mime_type\": \"image/jpeg\"    },    \"result\": {      \"fields\": {        \"field_simple_string\": {          \"value\": \"field_simple_string-value\",          \"confidence\": \"Certain\",          \"locations\": [            {\"page\": 0, \"polygon\": [[0, 0], [0, 0], [1, 1], [1, 1]]}          ]        },        \"field_simple_float\": {          \"value\": 1.1,          \"confidence\": \"High\",          \"locations\": [            {\"page\": 0, \"polygon\": [[0, 0], [0, 0], [1, 1], [1, 1]]}          ]        },        \"field_simple_int\": {          \"value\": 12,          \"confidence\": \"Medium\",          \"locations\": [            {\"page\": 0, \"polygon\": [[0, 0], [0, 0], [1, 1], [1, 1]]}          ]        },        \"field_simple_zero\": {          \"value\": 0,          \"confidence\": \"Low\",          \"locations\": [            {\"page\": 0, \"polygon\": [[0, 0], [0, 0], [1, 1], [1, 1]]}          ]        },        \"field_simple_bool\": {          \"value\": true,          \"confidence\": null,          \"locations\": [            {\"page\": 0, \"polygon\": [[0, 0], [0, 0], [1, 1], [1, 1]]}          ]        },        \"field_simple_null\": {          \"value\": null,          \"confidence\": null,          \"locations\": [            {\"page\": 0, \"polygon\": [[0, 0], [0, 0], [1, 1], [1, 1]]}          ]        },        \"field_simple_list\": {          \"items\": [            {              \"value\": \"field_simple_list-0-value\",              \"confidence\": \"Medium\",              \"locations\": [                {\"page\": 0, \"polygon\": [[0, 0], [0, 0], [1, 1], [1, 1]]}              ]            },            {              \"value\": \"field_simple_list-1-value\",              \"confidence\": null,              \"locations\": [                {\"page\": 0, \"polygon\": [[0, 0], [0, 0], [1, 1], [1, 1]]}              ]            }          ]        },        \"field_object\": {          \"fields\": {            \"subfield_1\": {              \"value\": \"field_object-subfield_1-value\",              \"confidence\": \"High\",              \"locations\": [                {\"page\": 0, \"polygon\": [[0, 0], [0, 0], [1, 1], [1, 1]]}              ]            },            \"subfield_2\": {              \"value\": \"field_object-subfield_2-value\",              \"confidence\": null,              \"locations\": [                {\"page\": 0, \"polygon\": [[0, 0], [0, 0], [1, 1], [1, 1]]}              ]            }          }        },        \"field_object_list\": {          \"items\": [            {              \"fields\": {                \"subfield_1\": {                  \"value\": \"field_object_list-0-subfield_1-value\",                  \"confidence\": \"Low\",                  \"locations\": [                    {\"page\": 0, \"polygon\": [[0, 0], [0, 0], [1, 1], [1, 1]]}                  ]                },                \"subfield_2\": {                  \"value\": \"field_object_list-0-subfield_2-value\",                  \"confidence\": null,                  \"locations\": [                    {\"page\": 0, \"polygon\": [[0, 0], [0, 0], [1, 1], [1, 1]]}                  ]                }              }            },            {              \"fields\": {                \"subfield_1\": {                  \"value\": \"field_object_list-1-subfield_1-value\",                  \"confidence\": null,                  \"locations\": [                    {\"page\": 0, \"polygon\": [[0, 0], [0, 0], [1, 1], [1, 1]]}                  ]                },                \"subfield_2\": {                  \"value\": \"field_object_list-1-subfield_2-value\",                  \"confidence\": null,                  \"locations\": [                    {\"page\": 0, \"polygon\": [[0, 0], [0, 0], [1, 1], [1, 1]]}                  ]                }              }            }          ]        }      },      \"raw_text\": null,      \"rag\": null    },    \"active_options\": {      \"raw_text\": true,      \"rag\": false,      \"polygon\": false,      \"confidence\": false,      \"text_context\": false,      \"data_schema\": {        \"replace\": false      }    }  }}";
                    readonly expected: {
                        readonly proof: "signature";
                        readonly event: null;
                        readonly id: null;
                        readonly account: null;
                    };
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.mindee.com/integrations/api-keys.md", "https://docs.mindee.com/account-management/billing"];
                readonly quote: "Each API Key grants access to all models within the organization.";
            };
            readonly api_authentication: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://raw.githubusercontent.com/mindee/mindee-api-nodejs/main/src/v2/http/apiSettings.ts"];
                readonly quote: "Authorization: `${this.apiKey}`,";
            };
            readonly api_version: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.mindee.com/integrations/api-overview.md", "https://status.mindee.com/"];
                readonly quote: "V1 and V2 do not share API key information.";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.mindee.com/integrations/api-reference/search.md", "https://docs.mindee.com/integrations/polling-for-results.md"];
                readonly quote: "Search for models within the organization linked to the API key.";
            };
            readonly openapi: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.mindee.com/integrations/api-reference.md", "https://api-v2.mindee.net/openapi.json"];
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.mindee.com/llms.txt"];
                readonly quote: "Agents can also search and read this documentation";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.mindee.com/integrations/client-libraries-sdk/process-the-response.md"];
                readonly quote: "hmac_signature = request.headers.get(\"X-Signature\")";
            };
            readonly event_algorithm: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://raw.githubusercontent.com/mindee/mindee-api-nodejs/main/src/parsing/baseLocalResponse.ts"];
                readonly quote: "const algorithm = \"sha256\";";
            };
            readonly event_signing: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://raw.githubusercontent.com/mindee/mindee-api-nodejs/main/src/parsing/baseLocalResponse.ts", "https://raw.githubusercontent.com/mindee/mindee-api-nodejs/main/tests/v2/parsing/localResponse.spec.ts", "https://raw.githubusercontent.com/mindee/client-lib-test-data/e6d5046f09c9c3fed4cf086c340664da50734615/v2/products/extraction/standard_field_types.json"];
                readonly quote: "hmac.update(this.fileBytes); return hmac.digest(\"hex\");";
            };
            readonly event_registration: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.mindee.com/integrations/webhooks.md"];
                readonly quote: "Webhook endpoints are set up on a per-model basis.";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.mindee_live_credential_check";
            readonly detail: "The bounded model search checks organization access and permits an empty model list. The result supplies no organization identity. Live key acceptance remains unverified.";
        }, {
            readonly surface: "api";
            readonly needs: "api.mindee_full_openapi_import";
            readonly detail: "The exact public OpenAPI 3.1 document compiles the model search and job status operations. The full import skips a multipart upload and an OCR GET that declares a request body. The named job read fixes redirect to false.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.mindee_organization_tools";
            readonly detail: "Anonymous initialize and tools listing confirm a public documentation server with three documentation reads and a sendFeedback action that reports issues to Mindee. Organization and inference tools over MCP remain unverified.";
        }, {
            readonly surface: "events";
            readonly needs: "events.mindee_live_delivery";
            readonly detail: "The SDK's published buffer fixture proves the HMAC format for its exact signed bytes. Live delivery and any line-ending normalization by the sender remain unverified. The catalog derives no delivery identifier or signature timestamp.";
        }, {
            readonly surface: "events";
            readonly needs: "events.mindee_registration_api";
            readonly detail: "Create and delete model webhooks in the Mindee platform. API submissions can select the configured webhook by UUID. Programmatic endpoint registration remains undocumented in the public V2 API.";
        }];
    };
};
export default _default;
