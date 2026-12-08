declare const _default: {
    readonly format: 1;
    readonly id: "knock";
    readonly name: "Knock";
    readonly reference: {
        readonly domain: "knock.app";
        readonly categories: readonly ["communications"];
        readonly settings: readonly [{
            readonly id: "region";
            readonly label: "Knock region";
            readonly default: "us";
            readonly help: "Choose the region where the Knock account resides.";
            readonly choices: readonly [{
                readonly value: "us";
                readonly label: "US";
                readonly hosts: {
                    readonly api: "control.knock.app";
                };
            }, {
                readonly value: "eu";
                readonly label: "EU";
                readonly hosts: {
                    readonly api: "control.eu.knock.app";
                };
            }];
        }];
        readonly credentials: {
            readonly service_token: {
                readonly type: "secret";
                readonly label: "Knock management service token";
                readonly permissions: "Give the token read access to workflows in the account's default environment. The token can reach other resources allowed by its assigned access.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Service token";
                    readonly secret: true;
                    readonly help: "Create a restricted token under Settings, Service tokens.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://docs.knock.app/mapi-reference/workflows/list";
                readonly base_url: "https://{region.api}/v1";
                readonly accepts: readonly [{
                    readonly credential: "service_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /workflows?limit=1";
                    readonly response_fields: readonly ["entries"];
                };
                readonly actions: readonly [{
                    readonly name: "list_workflows";
                    readonly request: "GET /workflows?limit=20";
                    readonly summary: "Read up to twenty workflow definitions in the account's default environment, including steps, templates, triggers and conditions when present.";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.knock.app/developer-tools/service-tokens", "https://docs.knock.app/mapi-reference/overview"];
                readonly quote: "Bearer authentication mechanism using a service token";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.knock.app/mapi-reference/overview", "https://docs.knock.app/mapi-reference/workflows/list", "https://docs.knock.app/manage-your-account/data-residency"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.knock_owner_read_receipt";
            readonly detail: "A management service token with workflow access is needed to verify a live response.";
        }, {
            readonly surface: "api";
            readonly needs: "openapi.knock_management_import";
            readonly detail: "The vendor publishes a management document. A scoped host import has not been qualified.";
        }];
    };
};
export default _default;
