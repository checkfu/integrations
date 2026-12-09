declare const _default: {
    readonly format: 1;
    readonly id: "mailchimp";
    readonly name: "Mailchimp";
    readonly reference: {
        readonly domain: "mailchimp.com";
        readonly categories: readonly ["email"];
        readonly surfaces: {
            readonly api: {
                readonly type: "openapi";
                readonly description: "https://api.mailchimp.com/schema/openapi/Paths/Ping/Namespace.json";
                readonly more_descriptions: readonly ["https://api.mailchimp.com/schema/openapi/OpenAPI.json"];
                readonly document_operations: readonly ["getPing"];
                readonly document_path_item: {
                    readonly path: "/3.0/ping";
                    readonly openapi: "3.1.1";
                };
                readonly document_response_schemas: false;
                readonly base_url: "https://api.mailchimp.com";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {key}";
                    };
                }, {
                    readonly credential: "app";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {access_token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /3.0/";
                    readonly name: "{account_name}";
                };
                readonly refused: readonly [{
                    readonly status: 403;
                }];
            };
        };
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Mailchimp API key";
                readonly permissions: "An API key acts as the Mailchimp user who generated it and can use every endpoint of the Marketing API for that user's account.";
                readonly fields: readonly [{
                    readonly id: "key";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "Generate one in the API Keys section of your Mailchimp account.";
                }];
            };
            readonly app: {
                readonly type: "oauth";
                readonly label: "Sign in with your Mailchimp app";
                readonly permissions: "The signed-in Mailchimp user's account, through the Marketing API. Mailchimp documents OAuth 2 for integrations that a third party installs, and the access token is sent the same way as an API key.";
                readonly authorization_url: "https://login.mailchimp.com/oauth2/authorize";
                readonly token_url: "https://login.mailchimp.com/oauth2/token";
                readonly client: {
                    readonly setup: readonly ["Open the Registered Apps page in your Mailchimp account (us1.admin.mailchimp.com/account/oauth2/) and choose Register An App.", "Fill out the form with this redirect URL: {redirect_url}", "Choose Create. The client ID and client secret appear at the bottom of the page; the secret is shown only once.", "Copy the client ID and client secret into the boxes below."];
                };
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://mailchimp.com", "https://mailchimp.com/about/brand-assets/", "https://mailchimp.com/developer/", "https://mailchimp.com/developer/marketing/api/root/list", "https://status.mailchimp.com/", "https://mailchimp.com/pricing/marketing/", "https://mailchimp.com/help/", "https://mailchimp.com/developer/release-notes/"];
            };
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://mailchimp.com/developer/marketing/api-concepts/authentication.md", "https://mailchimp.com/developer/marketing/build/start-developing/set-up-an-oauth-app", "https://mailchimp.com/developer/marketing/build/get-started/generate-your-api-key"];
            };
            readonly api: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://mailchimp.com/developer/marketing/api-concepts/errors", "https://mailchimp.com/developer/marketing/api-concepts/api-structure", "https://mailchimp.com/developer/marketing/build/start-developing/send-your-first-api-request.md", "https://mailchimp.com/developer/marketing/api/root/list.md"];
            };
            readonly events: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://mailchimp.com/developer/marketing/api-concepts/webhooks.md", "https://mailchimp.com/developer/marketing/api/lists/webhooks/create-webhook.md", "https://mailchimp.com/developer/marketing/api/lists/webhooks/delete-webhook.md"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.bounded_openapi_document";
            readonly detail: "The primary query-free document refers to other documents. The expanded document exceeds the 16 MiB selected-import limit. Use an explicitly bundled operation document to import tools.";
        }];
    };
};
export default _default;
