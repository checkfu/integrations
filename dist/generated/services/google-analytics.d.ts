declare const _default: {
    readonly format: 1;
    readonly id: "google-analytics";
    readonly name: "Google Analytics";
    readonly reference: {
        readonly domain: "google.com";
        readonly categories: readonly ["analytics"];
        readonly surfaces: {
            readonly api: {
                readonly type: "discovery";
                readonly description: "https://analyticsadmin.googleapis.com/$discovery/rest?version=v1beta";
                readonly more_descriptions: readonly ["https://analyticsadmin.googleapis.com/$discovery/rest?version=v1alpha"];
                readonly base_url: "https://analyticsadmin.googleapis.com";
                readonly accepts: readonly [{
                    readonly credential: "api_sign_in";
                }];
                readonly check: {
                    readonly request: "GET /v1beta/accountSummaries";
                    readonly account: "{accountSummaries.0.displayName}";
                };
            };
        };
        readonly credentials: {
            readonly api_sign_in: {
                readonly type: "oauth";
                readonly label: "Sign in with your Google Cloud OAuth app";
                readonly permissions: "Acts as the Google account that signs in, within the scopes granted: see and download Google Analytics data (analytics.readonly) and edit Google Analytics management entities (analytics.edit).";
                readonly authorization_url: "https://accounts.google.com/o/oauth2/v2/auth";
                readonly token_url: "https://oauth2.googleapis.com/token";
                readonly authorization_params: {
                    readonly access_type: "offline";
                };
                readonly scopes: readonly ["https://www.googleapis.com/auth/analytics.readonly", "https://www.googleapis.com/auth/analytics.edit"];
                readonly client: {
                    readonly setup: readonly ["Open the Google Auth Platform Clients page (https://console.developers.google.com/auth/clients) and choose Create Client.", "Select the Web application application type.", "Fill in the form, add this authorized redirect URI: {redirect_url}, and choose Create.", "Enable the Google Analytics Admin API in the same Google Cloud project.", "Copy the client ID and client secret into the boxes below."];
                };
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://marketingplatform.google.com/about/analytics/", "https://developers.google.com/analytics", "https://support.google.com/analytics", "https://about.google/brand-resource-center/products-and-services/", "https://partnermarketinghub.withgoogle.com/brands/google/branding-guidelines/how-to-show-googles-brand/"];
            };
            readonly mcp: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developers.google.com/analytics/devguides/MCP"];
            };
            readonly api: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://analyticsadmin.googleapis.com/$discovery/rest?version=v1beta", "https://analyticsadmin.googleapis.com/$discovery/rest?version=v1alpha", "https://analyticsdata.googleapis.com/$discovery/rest?version=v1beta", "https://www.googleapis.com/discovery/v1/apis?preferred=true", "https://www.googleapis.com/discovery/v1/apis"];
            };
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developers.google.com/identity/protocols/oauth2/web-server", "https://analyticsadmin.googleapis.com/$discovery/rest?version=v1beta"];
            };
        };
    };
};
export default _default;
