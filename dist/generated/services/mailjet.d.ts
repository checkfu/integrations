declare const _default: {
    readonly format: 1;
    readonly id: "mailjet";
    readonly name: "Mailjet";
    readonly reference: {
        readonly domain: "mailjet.com";
        readonly categories: readonly ["email"];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Mailjet API key and secret";
                readonly permissions: "The key pair grants access to the Mailjet account or subaccount that issued it. The credential check and read action return contact list metadata.";
                readonly fields: readonly [{
                    readonly id: "public_key";
                    readonly label: "Public API key";
                }, {
                    readonly id: "private_key";
                    readonly label: "Private API key";
                    readonly secret: true;
                    readonly help: "Find the private key in API Keys in the Mailjet dashboard.";
                }];
            };
        };
        readonly settings: readonly [{
            readonly id: "region";
            readonly label: "Mailjet API environment";
            readonly help: "Choose US architecture if Mailjet provisioned your account there.";
            readonly default: "standard";
            readonly choices: readonly [{
                readonly value: "standard";
                readonly label: "Standard";
                readonly hosts: {
                    readonly api: "api.mailjet.com";
                };
            }, {
                readonly value: "us";
                readonly label: "US architecture";
                readonly hosts: {
                    readonly api: "api.us.mailjet.com";
                };
            }];
        }];
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://dev.mailjet.com/docs/api-reference";
                readonly base_url: "https://{region.api}";
                readonly headers: {
                    readonly Accept: "application/json";
                };
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly basic: {
                            readonly username: "{public_key}";
                            readonly password: "{private_key}";
                        };
                    };
                }];
                readonly check: {
                    readonly request: "GET /v3/REST/contactslist?Limit=1";
                    readonly expect: {
                        readonly Count: readonly [0, 1];
                    };
                };
                readonly actions: readonly [{
                    readonly name: "get_contact_list";
                    readonly request: "GET /v3/REST/contactslist/{list_id}";
                    readonly summary: "Read metadata for a single Mailjet contact list.";
                    readonly input: {
                        readonly list_id: {
                            readonly type: "integer";
                            readonly description: "The numeric contact list ID.";
                            readonly required: true;
                            readonly in: "path";
                        };
                    };
                }];
            };
            readonly mcp: {
                readonly url: "https://dev.mailjet.com/mcp";
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://dev.mailjet.com/docs/api-reference", "https://dev.mailjet.com/docs/email-api/email-api-overview/authentication"];
                readonly quote: "Your API Key is the username and your Secret Key is the password.";
            };
            readonly settings: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://dev.mailjet.com/docs/email-api/developer-tools/go", "https://raw.githubusercontent.com/mailjet/mailjet-apiv3-go/master/README.md"];
                readonly quote: "the URL value you need to set is https://api.us.mailjet.com";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://dev.mailjet.com/docs/api-reference/email-api/categories/contacts", "https://dev.mailjet.com/docs/api-reference/email-api/email-api-overview/pagination", "https://dev.mailjet.com/_bundle/openapi/openapi-mailjet.yaml"];
            };
            readonly openapi: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://dev.mailjet.com/llms.txt", "https://dev.mailjet.com/_bundle/openapi/openapi-mailjet.yaml"];
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://dev.mailjet.com/docs/email-api/webhooks/webhooks-overview"];
                readonly quote: "We strongly recommend using a secure (HTTPS) URL in combination with a basic authentication";
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://dev.mailjet.com/docs/email-api/developer-tools/mcp-server"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.openapi_json_document";
            readonly detail: "The vendor publishes an OpenAPI YAML document. A vendor-published JSON description remains unverified.";
        }, {
            readonly surface: "events";
            readonly needs: "events.basic_auth_delivery";
            readonly detail: "Mailjet documents webhook registration through eventcallbackurl and HTTPS Basic authentication through callback URL credentials. Delivery proof remains unqualified without a vendor-authenticated request fixture.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.local_process";
            readonly detail: "The remote MCP serves public documentation and API descriptions. Mailjet's account-data MCP runs as a separate local process using Mailjet API credentials. Anonymous initialization, listing, and a read of public API descriptions passed on 2026-12-07. The advertised OAuth issuer has not qualified.";
        }];
    };
};
export default _default;
