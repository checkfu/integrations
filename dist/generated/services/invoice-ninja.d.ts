declare const _default: {
    readonly format: 1;
    readonly id: "invoice-ninja";
    readonly name: "Invoice Ninja";
    readonly reference: {
        readonly domain: "invoiceninja.com";
        readonly categories: readonly ["accounting"];
        readonly settings: readonly [{
            readonly id: "host";
            readonly label: "Invoice Ninja v5 API hostname";
            readonly default: "invoicing.co";
            readonly help: "Use invoicing.co for Invoice Ninja Cloud or the reachable HTTPS hostname of your self-hosted v5 installation. Enter the hostname without the scheme, port, or path.";
            readonly host: {
                readonly owner_named: true;
            };
        }];
        readonly credentials: {
            readonly api_token: {
                readonly type: "secret";
                readonly label: "Invoice Ninja company API token";
                readonly permissions: "This token inherits the privileges of the administrator who creates it in the selected company. The named read requests one invoice.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Company API token";
                    readonly secret: true;
                    readonly help: "As a company administrator, open Settings, Account Management, Integrations, then API Tokens in the intended Invoice Ninja v5 company. On Invoice Ninja Cloud, use a plan with REST API access.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://invoiceninja.github.io/docs/api-reference/invoice-ninja-api-reference";
                readonly base_url: "https://{host}/api/v1";
                readonly headers: {
                    readonly Accept: "application/json";
                    readonly "X-Requested-With": "XMLHttpRequest";
                };
                readonly accepts: readonly [{
                    readonly credential: "api_token";
                    readonly send: {
                        readonly header: "X-API-TOKEN";
                        readonly value: "{token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /ping";
                    readonly response_fields: readonly ["company_name"];
                };
                readonly actions: readonly [{
                    readonly name: "list_one_invoice";
                    readonly request: "GET /invoices?page=1&per_page=1";
                    readonly summary: "Read at most one invoice visible to the token's user in the selected company.";
                }];
            };
        };
        readonly sources: {
            readonly settings: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://invoiceninja.com/features/rest-api/", "https://invoiceninja.com/pricing-plans/", "https://raw.githubusercontent.com/invoiceninja/sdk-php/main/README.md"];
                readonly quote: "To connect to a self hosted version use `->setUrl()` on the $ninja object.";
            };
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://invoiceninja.github.io/docs/developer-guide"];
                readonly quote: "The X-API-TOKEN is the authentication token and is required for all API requests";
            };
            readonly required_request_header: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://invoiceninja.github.io/docs/developer-guide"];
                readonly quote: "X-Requested-With: XMLHttpRequest";
            };
            readonly token_scope: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://raw.githubusercontent.com/invoiceninja/invoiceninja/v5.14.1/app/Http/Middleware/TokenAuth.php", "https://raw.githubusercontent.com/invoiceninja/invoiceninja/v5.14.1/routes/api.php", "https://raw.githubusercontent.com/invoiceninja/invoiceninja/v5.14.1/app/Http/Requests/Token/StoreTokenRequest.php", "https://raw.githubusercontent.com/invoiceninja/invoiceninja/v5.14.1/app/Http/Controllers/TokenController.php", "https://raw.githubusercontent.com/invoiceninja/invoiceninja/v5.14.1/app/Models/CompanyToken.php"];
                readonly quote: "auth()->user()->setCompany($company_token->company);";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://invoiceninja.github.io/docs/api-reference/get-invoices", "https://raw.githubusercontent.com/invoiceninja/invoiceninja/v5.14.1/app/Http/Controllers/PingController.php", "https://raw.githubusercontent.com/invoiceninja/invoiceninja/v5.14.1/app/Http/Controllers/InvoiceController.php", "https://raw.githubusercontent.com/invoiceninja/invoiceninja/v5.14.1/app/Http/Controllers/BaseController.php", "https://raw.githubusercontent.com/invoiceninja/invoiceninja/v5.14.1/app/Models/Presenters/CompanyPresenter.php"];
                readonly quote: "'company_name' => $user->getCompany()->present()->name()";
            };
            readonly openapi: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://raw.githubusercontent.com/invoiceninja/invoiceninja/v5.14.1/openapi/api-docs.yaml", "https://raw.githubusercontent.com/invoiceninja/api-docs/main/api-docs.yaml"];
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://raw.githubusercontent.com/invoiceninja/invoiceninja/v5.14.1/MCP.md", "https://raw.githubusercontent.com/invoiceninja/invoiceninja/v5.14.1/app/Mcp/Authenticate.php"];
                readonly quote: "Conflicting bearer and X-API-TOKEN credentials are rejected.";
            };
            readonly mcp_deployment: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://raw.githubusercontent.com/invoiceninja/invoiceninja/v5.14.1/MCP.md"];
                readonly quote: "Header: `X-API-SECRET` when the existing optional `ninja.api_secret` setting requires it.";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://raw.githubusercontent.com/invoiceninja/invoiceninja/v5.14.1/app/Jobs/Util/WebhookSingle.php"];
                readonly quote: "$headers = is_array($subscription->headers) ? $subscription->headers : [];";
            };
            readonly event_registration: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://invoiceninja.github.io/docs/api-reference/store-webhook", "https://invoiceninja.github.io/docs/api-reference/delete-webhook", "https://raw.githubusercontent.com/invoiceninja/invoiceninja/v5.14.1/app/Http/Requests/Webhook/StoreWebhookRequest.php"];
                readonly quote: "return $user->isAdmin() && $user->account->hasFeature(Account::FEATURE_API);";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.invoice_ninja_live_token";
            readonly detail: "The protected ping returns company and user display names. The check requires the company name and supplies no stable account identifier. Token acceptance on the configured deployment remains unverified.";
        }, {
            readonly surface: "api";
            readonly needs: "api.invoice_ninja_openapi_import";
            readonly detail: "The published OpenAPI descriptions use YAML and contain write and general list operations. The host importer requires JSON. The named invoice read fixes both page and page size to one.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.invoice_ninja_enabled_deployment";
            readonly detail: "Invoice Ninja v5.14.1 ships an opt-in Streamable HTTP MCP route at /api/v1/mcp on the deployment. It reuses the company API token, with X-API-SECRET when configured for self-hosting. The hosted address returned 404 to a public GET. Authenticated discovery on an enabled deployment remains unverified. The native server uses token authentication and has no OAuth client registry.";
        }, {
            readonly surface: "events";
            readonly needs: "events.invoice_ninja_delivery_proof";
            readonly detail: "Admins with API access can create subscriptions with POST /api/v1/webhooks and remove them with DELETE /api/v1/webhooks/{id}. The sender forwards configured static headers with the JSON delivery. A body-signing protocol and authenticated delivery fixture remain unverified.";
        }];
    };
};
export default _default;
