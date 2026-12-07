declare const _default: {
    readonly format: 1;
    readonly id: "google-translate";
    readonly name: "Google Translate";
    readonly reference: {
        readonly domain: "cloud.google.com";
        readonly categories: readonly ["productivity"];
        readonly settings: readonly [{
            readonly id: "project_id";
            readonly label: "Google Cloud project ID";
        }];
        readonly credentials: {
            readonly google_oauth: {
                readonly type: "oauth";
                readonly label: "Sign in to Google Cloud Translation";
                readonly authorization_url: "https://accounts.google.com/o/oauth2/v2/auth";
                readonly token_url: "https://oauth2.googleapis.com/token";
                readonly client_auth: "client_secret_post";
                readonly authorization_params: {
                    readonly access_type: "offline";
                };
                readonly scopes: readonly ["https://www.googleapis.com/auth/cloud-translation"];
                readonly permissions: "The language-list request needs cloudtranslate.generalModels.get. For user OAuth, the quota project also requires serviceusage.services.use, included in the Service Usage Consumer role.";
                readonly client: {
                    readonly setup: readonly ["Enable Cloud Translation API in the Cloud project and create a web OAuth client.", "Register this authorized redirect URI: {redirect_url}"];
                };
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://translate.googleapis.com";
                readonly headers: {
                    readonly "x-goog-user-project": "{project_id}";
                };
                readonly accepts: readonly [{
                    readonly credential: "google_oauth";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /v3/projects/{project_id}/locations/global/supportedLanguages";
                    readonly response_fields: readonly ["languages"];
                };
                readonly actions: readonly [{
                    readonly name: "list_supported_languages";
                    readonly request: "GET /v3/projects/{project_id}/locations/global/supportedLanguages";
                    readonly summary: "List the languages supported by the default Cloud Translation model.";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.google.com/identity/protocols/oauth2/web-server#callinganapi"];
                readonly quote: "Authorization: Bearer access_token";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.cloud.google.com/translate/docs/reference/rest/v3/projects.locations/getSupportedLanguages", "https://docs.cloud.google.com/translate/docs/access-control", "https://docs.cloud.google.com/docs/authentication/rest#set-quota-project", "https://docs.cloud.google.com/translate/docs/authentication"];
                readonly quote: "https://www.googleapis.com/auth/cloud-translation";
            };
        };
    };
};
export default _default;
