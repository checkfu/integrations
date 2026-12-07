declare const _default: {
    readonly format: 1;
    readonly id: "gmail";
    readonly name: "Gmail";
    readonly reference: {
        readonly domain: "google.com";
        readonly categories: readonly ["email"];
        readonly surfaces: {
            readonly mcp: {
                readonly url: "https://gmailmcp.googleapis.com/mcp/v1";
                readonly registration: "preregistered";
                readonly accepts: readonly [{
                    readonly credential: "sign_in";
                }];
            };
            readonly api: {
                readonly type: "discovery";
                readonly description: "https://gmail.googleapis.com/$discovery/rest?version=v1";
                readonly base_url: "https://gmail.googleapis.com";
                readonly accepts: readonly [{
                    readonly credential: "api_sign_in";
                }];
                readonly check: {
                    readonly request: "GET /gmail/v1/users/me/profile";
                    readonly account: "{emailAddress}";
                };
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "audience";
                }];
                readonly requires: "A Google Cloud project with a Pub/Sub topic that gives publish privileges to gmail-api-push@system.gserviceaccount.com, and a push subscription on it that uses authentication with a service account.";
                readonly setup: readonly ["Create a Pub/Sub topic and grant gmail-api-push@system.gserviceaccount.com publish privileges on it.", "Create a push subscription on the topic with this endpoint URL: {events_url}", "Turn on authentication for the subscription, choose a service account, and enter an audience. Copy the same audience and the service account's email into the boxes below and connect.", "Call the Gmail API watch method for each mailbox, naming the topic, and repeat it at least every 7 days."];
                readonly by_hand: true;
                readonly verify: {
                    readonly type: "jwt";
                    readonly header: "Authorization";
                    readonly keys: "https://www.googleapis.com/oauth2/v3/certs";
                    readonly algorithm: "RS256";
                    readonly issuer: "https://accounts.google.com";
                    readonly more_issuers: readonly ["accounts.google.com"];
                    readonly claims: {
                        readonly email: "{credential.service_account}";
                        readonly email_verified: true;
                    };
                };
                readonly type_from_key: {
                    readonly in: "body";
                    readonly keys: readonly ["message"];
                };
            };
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with your Google Cloud OAuth client";
                readonly permissions: "Whatever the Google account that signs in has allowed, among the Gmail scopes the server lists: read, compose, modify (read, write and send mail, but not permanent deletion) and, for create_filter only, basic settings. Gmail classes readonly, compose and modify as restricted scopes. This sign-in works on the MCP server only.";
                readonly discover: "https://gmailmcp.googleapis.com/mcp/v1";
                readonly registration: "pre_registered";
                readonly client: {
                    readonly setup: readonly ["Open the Google Cloud console and select or create a project.", "Enable the Gmail API (gmail.googleapis.com) and the Gmail MCP API (gmailmcp.googleapis.com).", "Under Google Auth Platform, configure the OAuth consent screen (Branding, Audience, Data Access). Name the app \"Gmail MCP Server\". If the audience is External, add yourself as a test user.", "Under Data Access, add the scopes gmail.readonly, gmail.compose and gmail.modify, and gmail.settings.basic if the agent should create filters.", "Under Clients choose Create Client, select the Web application type, and select \"Use this client for an AI-powered agent\".", "Add this authorized redirect URI: {redirect_url}", "Copy the client ID and secret into the boxes below."];
                };
            };
            readonly api_sign_in: {
                readonly type: "oauth";
                readonly label: "Sign in with your Google Cloud OAuth app";
                readonly permissions: "Acts as the Google account that signs in, within the Gmail scopes granted: read mail (gmail.readonly), create drafts and send (gmail.compose) and read, write and send mail without permanent deletion (gmail.modify). Gmail classes all three as restricted scopes.";
                readonly authorization_url: "https://accounts.google.com/o/oauth2/v2/auth";
                readonly token_url: "https://oauth2.googleapis.com/token";
                readonly authorization_params: {
                    readonly access_type: "offline";
                };
                readonly scopes: readonly ["https://www.googleapis.com/auth/gmail.readonly", "https://www.googleapis.com/auth/gmail.compose", "https://www.googleapis.com/auth/gmail.modify"];
                readonly client: {
                    readonly setup: readonly ["Open the Google Auth Platform Clients page (https://console.developers.google.com/auth/clients) and choose Create Client.", "Select the Web application application type.", "Fill in the form, add this authorized redirect URI: {redirect_url}, and choose Create.", "Copy the client ID and client secret into the boxes below."];
                };
            };
            readonly audience: {
                readonly type: "secret";
                readonly label: "Push subscription audience";
                readonly permissions: "Says which push subscription a request is meant for: a token whose audience differs, or that names another service account, is refused. Grants no access to Gmail.";
                readonly fields: readonly [{
                    readonly id: "audience";
                    readonly label: "Audience";
                    readonly secret: true;
                    readonly placeholder: "https://example.com/gmail-push";
                    readonly help: "The audience you enter as the push authentication audience when you create the subscription.";
                }, {
                    readonly id: "service_account";
                    readonly label: "Push auth service account";
                    readonly placeholder: "push-auth@your-project.iam.gserviceaccount.com";
                    readonly help: "The email of the service account you selected for the push subscription's authentication.";
                }];
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://workspace.google.com/intl/en/products/gmail/", "https://developers.google.com/workspace/gmail/api/guides", "https://developers.google.com/workspace/gmail/api/reference/rest", "https://partnermarketinghub.withgoogle.com/brands/google/branding-guidelines/how-to-show-googles-brand/"];
            };
            readonly mcp: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developers.google.com/workspace/gmail/api/guides/configure-mcp-server", "https://gmailmcp.googleapis.com/.well-known/oauth-protected-resource/mcp/v1", "https://accounts.google.com/.well-known/openid-configuration"];
            };
            readonly api: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://gmail.googleapis.com/$discovery/rest?version=v1", "https://www.googleapis.com/discovery/v1/apis?preferred=true"];
            };
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developers.google.com/identity/protocols/oauth2/web-server", "https://developers.google.com/workspace/gmail/api/auth/scopes"];
            };
            readonly events: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developers.google.com/workspace/gmail/api/guides/push", "https://docs.cloud.google.com/pubsub/docs/authenticate-push-subscriptions", "https://accounts.google.com/.well-known/openid-configuration"];
            };
        };
    };
};
export default _default;
