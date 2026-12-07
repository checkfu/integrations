declare const _default: {
    readonly format: 1;
    readonly id: "google-business-profile";
    readonly name: "Google Business Profile";
    readonly reference: {
        readonly domain: "business.google.com";
        readonly categories: readonly ["marketing"];
        readonly credentials: {
            readonly google_oauth: {
                readonly type: "oauth";
                readonly label: "Sign in with your Google OAuth client";
                readonly permissions: "Use a Google account with access to the intended Business Profile and an approved Google Cloud project. The business.manage scope can also edit managed profiles. The catalog only reads account metadata.";
                readonly authorization_url: "https://accounts.google.com/o/oauth2/v2/auth";
                readonly token_url: "https://oauth2.googleapis.com/token";
                readonly client_auth: "client_secret_post";
                readonly authorization_params: {
                    readonly access_type: "offline";
                };
                readonly scopes: readonly ["https://www.googleapis.com/auth/business.manage"];
                readonly client: {
                    readonly setup: readonly ["Request Business Profile API access for your Google Cloud project. Google requires applicants to manage a verified profile active for at least 60 days and have a website for that business.", "Enable My Business Account Management API in the approved project and create a web OAuth client.", "Register this callback in the OAuth client redirect URIs: {redirect_url}"];
                };
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://developers.google.com/my-business/reference/accountmanagement/rest/v1/accounts/list";
                readonly base_url: "https://mybusinessaccountmanagement.googleapis.com/v1";
                readonly accepts: readonly [{
                    readonly credential: "google_oauth";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /accounts?pageSize=1&fields=accounts(name,type)";
                    readonly expect: {
                        readonly "accounts.0.type": "PERSONAL";
                    };
                    readonly account: "{accounts.0.name}";
                };
                readonly actions: readonly [{
                    readonly name: "get_personal_account";
                    readonly request: "GET /accounts?pageSize=1&fields=accounts(name,type)";
                    readonly summary: "Read the resource name and type of the current user's personal Business Profile account.";
                }];
            };
        };
        readonly sources: {
            readonly setup: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.google.com/my-business/content/prereqs", "https://developers.google.com/my-business/content/basic-setup", "https://developers.google.com/my-business/content/implement-oauth", "https://developers.google.com/identity/protocols/oauth2/web-server"];
                readonly quote: "Manage a Google Business Profile that is verified and active for 60+ days.";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.google.com/my-business/reference/accountmanagement/rest/v1/accounts/list", "https://developers.google.com/my-business/content/manage-locations", "https://developers.google.com/my-business/content/faq", "https://mybusinessaccountmanagement.googleapis.com/$discovery/rest?version=v1", "https://docs.cloud.google.com/apis/docs/system-parameters"];
                readonly quote: "The personal account of the user doing the query will always be the first item of the result";
            };
            readonly authorization: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.google.com/my-business/reference/accountmanagement/rest/v1/accounts/list", "https://developers.google.com/my-business/content/account-data"];
                readonly quote: "https://www.googleapis.com/auth/business.manage";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.google.com/my-business/reference/notifications/rest", "https://developers.google.com/my-business/content/notification-setup", "https://developers.google.com/my-business/content/latest-updates", "https://docs.cloud.google.com/pubsub/docs/authenticate-push-subscriptions"];
                readonly quote: "notifications are published in the Cloud Pub/Sub service";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.google_business_profile_owner_oauth";
            readonly detail: "The account list rejected anonymous access with 401. The catalog reads one personal account's resource name and type. A consent and authorized request with an approved Cloud project and eligible account remain owner checks.";
        }, {
            readonly surface: "api";
            readonly needs: "api.google_business_profile_openapi_scope";
            readonly detail: "Google's Account Management REST Discovery document is public and includes account creation and updates. The named catalog action exposes the single account list read with a fixed field projection.";
        }, {
            readonly surface: "events";
            readonly needs: "events.google_business_profile_pubsub";
            readonly detail: "Notification setup links a Business Profile account to a Google Cloud Pub/Sub topic via the Notifications API. Google announced a project-ownership recheck due December 15, 2026 for existing topics. A correctly scoped topic registration and a verified push or pull delivery need Cloud and Business Profile owners.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.google_business_profile_first_party_endpoint";
            readonly detail: "Google's Business Profile reference describes OAuth REST APIs and client libraries. A first-party hosted MCP endpoint for Business Profile remains unverified.";
        }];
    };
};
export default _default;
