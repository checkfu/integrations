declare const _default: {
    readonly format: 1;
    readonly id: "brevo";
    readonly name: "Brevo";
    readonly reference: {
        readonly domain: "brevo.com";
        readonly categories: readonly ["marketing"];
        readonly surfaces: {
            readonly mcp: {
                readonly url: "https://mcp.brevo.com/v1/brevo/mcp";
                readonly registration: "dynamic";
                readonly accepts: readonly [{
                    readonly credential: "mcp_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
            };
            readonly api: {
                readonly type: "openapi";
                readonly description: "https://developers.brevo.com/openapi/accounts-and-settings.json";
                readonly more_descriptions: readonly ["https://developers.brevo.com/openapi/email-api.json", "https://developers.brevo.com/openapi/transactional-sms.json", "https://developers.brevo.com/openapi/transactional-whatsapp.json", "https://developers.brevo.com/openapi/marketing-campaigns.json", "https://developers.brevo.com/openapi/contact-management.json", "https://developers.brevo.com/openapi/events.json", "https://developers.brevo.com/openapi/object-management.json", "https://developers.brevo.com/openapi/sales-crm.json", "https://developers.brevo.com/openapi/conversations.json", "https://developers.brevo.com/openapi/ecommerce.json", "https://developers.brevo.com/openapi/loyalty.json", "https://developers.brevo.com/openapi/wallet.json"];
                readonly base_url: "https://api.brevo.com";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "api-key";
                        readonly value: "{token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /v3/account";
                    readonly name: "{companyName}";
                };
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "webhook_token";
                }];
                readonly requires: "A Brevo account. A webhook is limited by Brevo to 40 in all, marketing and transactional together.";
                readonly setup: readonly ["In Brevo create a webhook, either in the dashboard or with the Create a webhook request (POST /v3/webhooks), of type transactional or marketing, with this URL: {events_url}", "Choose the events to send.", "Give the webhook a custom header, an entry in its headers list with a key and a value. Use the key X-Webhook-Token and a long random value you choose, then paste the same value in the box below."];
                readonly verify: {
                    readonly type: "token";
                    readonly header: "X-Webhook-Token";
                };
                readonly event_type: "{body.event}";
                readonly types: readonly [{
                    readonly type: "request";
                    readonly summary: "Transactional: the message was sent.";
                }, {
                    readonly type: "delivered";
                    readonly summary: "The email was delivered (transactional and marketing).";
                }, {
                    readonly type: "click";
                    readonly summary: "A recipient clicked a link (transactional and marketing).";
                }, {
                    readonly type: "opened";
                    readonly summary: "A recipient opened the email (transactional and marketing).";
                }, {
                    readonly type: "unique_opened";
                    readonly summary: "Transactional: the first opening of the email.";
                }, {
                    readonly type: "deferred";
                    readonly summary: "Transactional: the message was deferred, with a reason.";
                }, {
                    readonly type: "soft_bounce";
                    readonly summary: "Temporary delivery failure (transactional and marketing).";
                }, {
                    readonly type: "hard_bounce";
                    readonly summary: "Permanent delivery failure (transactional and marketing).";
                }, {
                    readonly type: "spam";
                    readonly summary: "The recipient marked the email as spam (transactional and marketing).";
                }, {
                    readonly type: "invalid_email";
                    readonly summary: "Transactional: the email address is invalid.";
                }, {
                    readonly type: "blocked";
                    readonly summary: "Transactional: the email was blocked.";
                }, {
                    readonly type: "error";
                    readonly summary: "Transactional: an error event, listed on the transactional page.";
                }, {
                    readonly type: "unsubscribed";
                    readonly summary: "Transactional: the recipient unsubscribed.";
                }, {
                    readonly type: "proxy_open";
                    readonly summary: "A proxy-related open event (transactional and marketing).";
                }, {
                    readonly type: "unique_proxy_open";
                    readonly summary: "Transactional: a unique proxy open.";
                }, {
                    readonly type: "unsubscribe";
                    readonly summary: "Marketing: the recipient unsubscribed.";
                }, {
                    readonly type: "contact_deleted";
                    readonly summary: "Marketing: a contact was deleted.";
                }, {
                    readonly type: "contact_updated";
                    readonly summary: "Marketing: contact details were changed.";
                }, {
                    readonly type: "list_addition";
                    readonly summary: "Marketing: a contact was added to one or more lists.";
                }];
            };
        };
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Brevo API key";
                readonly permissions: "Acts on the whole Brevo account through the REST API: the key is not limited to a subset of operations. This key works on the API only; the MCP server takes a separate MCP key.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "In Brevo open SMTP & API, then the API keys tab, and click Generate a new API key. Give it a name. The key is shown once, so copy it then.";
                }];
            };
            readonly mcp_key: {
                readonly type: "secret";
                readonly label: "Brevo MCP key";
                readonly permissions: "Brevo says this key grants full read and write access to your account through the MCP server. It works on the MCP server only.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "MCP key";
                    readonly secret: true;
                    readonly help: "In Brevo go to Account, then SMTP & API, then API Keys. Click Generate a new API key and turn on Create MCP server API key. Copy the key right away.";
                }];
            };
            readonly webhook_token: {
                readonly type: "secret";
                readonly label: "Webhook shared token";
                readonly permissions: "Proves a delivery came from your Brevo webhook. Grants no access to Brevo.";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "Shared token";
                    readonly secret: true;
                    readonly help: "A long random value you choose. Put the same value in the webhook's custom headers in Brevo, under the header name given in the setup steps.";
                }];
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://www.brevo.com", "https://www.brevo.com/press/", "https://developers.brevo.com/docs/how-it-works", "https://developers.brevo.com/reference/get-account"];
            };
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developers.brevo.com/docs/api-key-authentication", "https://developers.brevo.com/docs/integration-guide"];
            };
            readonly api: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developers.brevo.com/docs/how-it-works", "https://developers.brevo.com/openapi.json", "https://developers.brevo.com/openapi/accounts-and-settings.json", "https://developers.brevo.com/reference/get-account.md"];
            };
            readonly events: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developers.brevo.com/docs/secured-webhooks", "https://developers.brevo.com/docs/transactional-webhooks", "https://developers.brevo.com/docs/marketing-webhooks.md", "https://developers.brevo.com/docs/how-to-use-webhooks"];
            };
            readonly mcp: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developers.brevo.com/docs/mcp-protocol", "https://developers.brevo.com/docs/integration-guide"];
            };
        };
    };
};
export default _default;
