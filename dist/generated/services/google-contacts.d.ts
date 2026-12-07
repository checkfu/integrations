declare const _default: {
    readonly format: 1;
    readonly id: "google-contacts";
    readonly name: "Google Contacts";
    readonly reference: {
        readonly domain: "google.com";
        readonly categories: readonly ["productivity"];
        readonly credentials: {
            readonly contacts_oauth: {
                readonly type: "oauth";
                readonly label: "Sign in to Google Contacts";
                readonly authorization_url: "https://accounts.google.com/o/oauth2/v2/auth";
                readonly token_url: "https://oauth2.googleapis.com/token";
                readonly client_auth: "client_secret_post";
                readonly authorization_params: {
                    readonly access_type: "offline";
                };
                readonly scopes: readonly ["https://www.googleapis.com/auth/contacts.readonly"];
                readonly permissions: "Read the signed-in person's Contacts.";
                readonly client: {
                    readonly setup: readonly ["Enable People API for the Google Cloud project, then create a Web application OAuth client.", "Register this authorized redirect URI: {redirect_url}"];
                };
            };
            readonly mcp_sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with your Google Cloud OAuth client";
                readonly discover: "https://people.googleapis.com/mcp/v1";
                readonly registration: "pre_registered";
                readonly permissions: "Request https://www.googleapis.com/auth/contacts.readonly to search the signed-in person's contacts.";
                readonly client: {
                    readonly setup: readonly ["Enable People API and the People MCP server for the project.", "Create a web OAuth client and select Use this client for an AI-powered agent.", "Register this authorized redirect URI: {redirect_url}", "Select the scope https://www.googleapis.com/auth/contacts.readonly."];
                };
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "discovery";
                readonly description: "https://people.googleapis.com/$discovery/rest?version=v1";
                readonly base_url: "https://people.googleapis.com";
                readonly accepts: readonly [{
                    readonly credential: "contacts_oauth";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /v1/people/me/connections?pageSize=1&personFields=metadata&sources=READ_SOURCE_TYPE_CONTACT&fields=totalItems";
                };
                readonly actions: readonly [{
                    readonly name: "list_contacts";
                    readonly request: "GET /v1/people/me/connections?pageSize=10&personFields=names&sources=READ_SOURCE_TYPE_CONTACT";
                    readonly summary: "List names for up to ten contacts of the signed-in person.";
                }];
            };
            readonly mcp: {
                readonly url: "https://people.googleapis.com/mcp/v1";
                readonly registration: "preregistered";
                readonly accepts: readonly [{
                    readonly credential: "mcp_sign_in";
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
                readonly from: readonly ["https://developers.google.com/people/api/rest/v1/people.connections/list", "https://people.googleapis.com/$discovery/rest?version=v1"];
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.google.com/people/v1/configure-mcp-server", "https://developers.google.com/people/api/mcp/tools_list/search_contacts", "https://people.googleapis.com/.well-known/oauth-protected-resource/mcp/v1"];
                readonly quote: "Use this client for an AI-powered agent";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "poll";
            readonly needs: "poll.google_sync_tokens";
            readonly detail: "Contacts synchronization uses opaque paging and sync tokens, includes deletion records, and can require a full resynchronization.";
        }];
    };
};
export default _default;
