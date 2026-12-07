export default {
    "format": 1,
    "id": "invoice-ninja",
    "name": "Invoice Ninja",
    "reference": {
        "domain": "invoiceninja.com",
        "categories": [
            "accounting"
        ],
        "settings": [
            {
                "id": "host",
                "label": "Invoice Ninja v5 API hostname",
                "default": "invoicing.co",
                "help": "Use invoicing.co for Invoice Ninja Cloud or the reachable HTTPS hostname of your self-hosted v5 installation. Enter the hostname without the scheme, port, or path.",
                "host": {
                    "owner_named": true
                }
            }
        ],
        "credentials": {
            "api_token": {
                "type": "secret",
                "label": "Invoice Ninja company API token",
                "permissions": "This token inherits the privileges of the administrator who creates it in the selected company. The named read requests one invoice.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Company API token",
                        "secret": true,
                        "help": "As a company administrator, open Settings, Account Management, Integrations, then API Tokens in the intended Invoice Ninja v5 company. On Invoice Ninja Cloud, use a plan with REST API access."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://invoiceninja.github.io/docs/api-reference/invoice-ninja-api-reference",
                "base_url": "https://{host}/api/v1",
                "headers": {
                    "Accept": "application/json",
                    "X-Requested-With": "XMLHttpRequest"
                },
                "accepts": [
                    {
                        "credential": "api_token",
                        "send": {
                            "header": "X-API-TOKEN",
                            "value": "{token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /ping",
                    "response_fields": [
                        "company_name"
                    ]
                },
                "actions": [
                    {
                        "name": "list_one_invoice",
                        "request": "GET /invoices?page=1&per_page=1",
                        "summary": "Read at most one invoice visible to the token's user in the selected company."
                    }
                ]
            }
        },
        "sources": {
            "settings": {
                "read": "2026-12-07",
                "from": [
                    "https://invoiceninja.com/features/rest-api/",
                    "https://invoiceninja.com/pricing-plans/",
                    "https://raw.githubusercontent.com/invoiceninja/sdk-php/main/README.md"
                ],
                "quote": "To connect to a self hosted version use `->setUrl()` on the $ninja object."
            },
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://invoiceninja.github.io/docs/developer-guide"
                ],
                "quote": "The X-API-TOKEN is the authentication token and is required for all API requests"
            },
            "required_request_header": {
                "read": "2026-12-07",
                "from": [
                    "https://invoiceninja.github.io/docs/developer-guide"
                ],
                "quote": "X-Requested-With: XMLHttpRequest"
            },
            "token_scope": {
                "read": "2026-12-07",
                "from": [
                    "https://raw.githubusercontent.com/invoiceninja/invoiceninja/v5.14.1/app/Http/Middleware/TokenAuth.php",
                    "https://raw.githubusercontent.com/invoiceninja/invoiceninja/v5.14.1/routes/api.php",
                    "https://raw.githubusercontent.com/invoiceninja/invoiceninja/v5.14.1/app/Http/Requests/Token/StoreTokenRequest.php",
                    "https://raw.githubusercontent.com/invoiceninja/invoiceninja/v5.14.1/app/Http/Controllers/TokenController.php",
                    "https://raw.githubusercontent.com/invoiceninja/invoiceninja/v5.14.1/app/Models/CompanyToken.php"
                ],
                "quote": "auth()->user()->setCompany($company_token->company);"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://invoiceninja.github.io/docs/api-reference/get-invoices",
                    "https://raw.githubusercontent.com/invoiceninja/invoiceninja/v5.14.1/app/Http/Controllers/PingController.php",
                    "https://raw.githubusercontent.com/invoiceninja/invoiceninja/v5.14.1/app/Http/Controllers/InvoiceController.php",
                    "https://raw.githubusercontent.com/invoiceninja/invoiceninja/v5.14.1/app/Http/Controllers/BaseController.php",
                    "https://raw.githubusercontent.com/invoiceninja/invoiceninja/v5.14.1/app/Models/Presenters/CompanyPresenter.php"
                ],
                "quote": "'company_name' => $user->getCompany()->present()->name()"
            },
            "openapi": {
                "read": "2026-12-07",
                "from": [
                    "https://raw.githubusercontent.com/invoiceninja/invoiceninja/v5.14.1/openapi/api-docs.yaml",
                    "https://raw.githubusercontent.com/invoiceninja/api-docs/main/api-docs.yaml"
                ]
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://raw.githubusercontent.com/invoiceninja/invoiceninja/v5.14.1/MCP.md",
                    "https://raw.githubusercontent.com/invoiceninja/invoiceninja/v5.14.1/app/Mcp/Authenticate.php"
                ],
                "quote": "Conflicting bearer and X-API-TOKEN credentials are rejected."
            },
            "mcp_deployment": {
                "read": "2026-12-07",
                "from": [
                    "https://raw.githubusercontent.com/invoiceninja/invoiceninja/v5.14.1/MCP.md"
                ],
                "quote": "Header: `X-API-SECRET` when the existing optional `ninja.api_secret` setting requires it."
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://raw.githubusercontent.com/invoiceninja/invoiceninja/v5.14.1/app/Jobs/Util/WebhookSingle.php"
                ],
                "quote": "$headers = is_array($subscription->headers) ? $subscription->headers : [];"
            },
            "event_registration": {
                "read": "2026-12-07",
                "from": [
                    "https://invoiceninja.github.io/docs/api-reference/store-webhook",
                    "https://invoiceninja.github.io/docs/api-reference/delete-webhook",
                    "https://raw.githubusercontent.com/invoiceninja/invoiceninja/v5.14.1/app/Http/Requests/Webhook/StoreWebhookRequest.php"
                ],
                "quote": "return $user->isAdmin() && $user->account->hasFeature(Account::FEATURE_API);"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.invoice_ninja_live_token",
                "detail": "The protected ping returns company and user display names. The check requires the company name and supplies no stable account identifier. Token acceptance on the configured deployment remains unverified."
            },
            {
                "surface": "api",
                "needs": "api.invoice_ninja_openapi_import",
                "detail": "The published OpenAPI descriptions use YAML and contain write and general list operations. The host importer requires JSON. The named invoice read fixes both page and page size to one."
            },
            {
                "surface": "mcp",
                "needs": "mcp.invoice_ninja_enabled_deployment",
                "detail": "Invoice Ninja v5.14.1 ships an opt-in Streamable HTTP MCP route at /api/v1/mcp on the deployment. It reuses the company API token, with X-API-SECRET when configured for self-hosting. The hosted address returned 404 to a public GET. Authenticated discovery on an enabled deployment remains unverified. The native server uses token authentication and has no OAuth client registry."
            },
            {
                "surface": "events",
                "needs": "events.invoice_ninja_delivery_proof",
                "detail": "Admins with API access can create subscriptions with POST /api/v1/webhooks and remove them with DELETE /api/v1/webhooks/{id}. The sender forwards configured static headers with the JSON delivery. A body-signing protocol and authenticated delivery fixture remain unverified."
            }
        ]
    }
};
