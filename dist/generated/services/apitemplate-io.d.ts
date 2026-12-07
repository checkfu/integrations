declare const _default: {
    readonly format: 1;
    readonly id: "apitemplate-io";
    readonly name: "APITemplate.io";
    readonly reference: {
        readonly domain: "apitemplate.io";
        readonly categories: readonly ["documents", "design"];
        readonly settings: readonly [{
            readonly id: "region";
            readonly label: "APITemplate.io API region";
            readonly default: "sg";
            readonly help: "Choose the API region where your requests and generated files should be processed and stored.";
            readonly choices: readonly [{
                readonly value: "sg";
                readonly label: "Singapore";
                readonly hosts: {
                    readonly api: "rest.apitemplate.io";
                };
            }, {
                readonly value: "eu";
                readonly label: "Europe (Frankfurt)";
                readonly hosts: {
                    readonly api: "rest-de.apitemplate.io";
                };
            }, {
                readonly value: "us";
                readonly label: "US East (N. Virginia)";
                readonly hosts: {
                    readonly api: "rest-us.apitemplate.io";
                };
            }, {
                readonly value: "au";
                readonly label: "Australia (Sydney)";
                readonly hosts: {
                    readonly api: "rest-au.apitemplate.io";
                };
            }];
        }];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "APITemplate.io API key";
                readonly permissions: "Grants API access to the selected personal or team workspace, including template management and generating or deleting files.";
                readonly fields: readonly [{
                    readonly id: "key";
                    readonly label: "Workspace API key";
                    readonly secret: true;
                    readonly help: "In the intended workspace, open API Integration and copy an active key from the API Key section.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://apitemplate.io/docs/integrations/rest-api/";
                readonly base_url: "https://{region.api}";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "X-API-KEY";
                        readonly value: "{key}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /v2/account-information";
                    readonly expect: {
                        readonly status: "success";
                    };
                    readonly response_fields: readonly ["api_quota"];
                };
                readonly actions: readonly [{
                    readonly name: "list_templates";
                    readonly request: "GET /v2/list-templates?limit=5";
                    readonly summary: "List up to five templates in the connected workspace.";
                }];
                readonly writes: readonly ["delete-object"];
                readonly refused: readonly [{
                    readonly method: "GET";
                    readonly path: "/v2/delete-object";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://apitemplate.io/docs/getting-started/get-api-key/#using-your-api-key", "https://apitemplate.io/docs/faq/api-keys/"];
                readonly quote: "Include your API key in the X-API-KEY header of every API request:";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://apitemplate.io/docs/integrations/rest-api/", "https://apitemplateio.s3.ap-southeast-1.amazonaws.com/redoc_apiv2/apitemplateiov2_api.yaml"];
                readonly quote: "Delete a PDF or an image from CDN and mark the transaction as deleted";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://apitemplate.io/docs/integrations/overview/#webhooks", "https://apitemplateio.s3.ap-southeast-1.amazonaws.com/redoc_apiv2/apitemplateiov2_api.yaml"];
                readonly quote: "The HTTP headers of the webhook, it should be a base64 encoded JSON object.";
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://apitemplate.io/docs/integrations/overview/", "https://github.com/APITemplate-io"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.openapi_json_document";
            readonly detail: "The vendor publishes an OpenAPI YAML document. A vendor-published JSON description remains unverified.";
        }, {
            readonly surface: "events";
            readonly needs: "events.vendor_delivery_proof";
            readonly detail: "Asynchronous PDF creation can send a per-job GET or POST callback. Create PDF supports caller-provided webhook headers. A vendor delivery fixture and a provider signing protocol remain unverified.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.vendor_endpoint";
            readonly detail: "A first-party APITemplate.io MCP server remains unverified.";
        }];
    };
};
export default _default;
