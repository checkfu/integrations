declare const _default: {
    readonly format: 1;
    readonly id: "google-slides";
    readonly name: "Google Slides";
    readonly reference: {
        readonly domain: "google.com";
        readonly categories: readonly ["documents", "productivity"];
        readonly settings: readonly [{
            readonly id: "presentation_id";
            readonly label: "Google Slides presentation ID";
        }];
        readonly credentials: {
            readonly mcp_sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to Slides MCP with your own OAuth client";
                readonly discover: "https://slidesmcp.googleapis.com/mcp/v1self";
                readonly registration: "pre_registered";
                readonly permissions: "Select the presentations.readonly scope for read-only access.";
                readonly client: {
                    readonly setup: readonly ["Enable the Google Slides MCP server and configure the OAuth consent screen.", "Create a Web application client with this authorized redirect URI: {redirect_url}", "Select Use this client for an AI-powered agent and copy the client ID and secret."];
                };
            };
            readonly google_oauth: {
                readonly type: "oauth";
                readonly label: "Sign in to Google Slides";
                readonly authorization_url: "https://accounts.google.com/o/oauth2/v2/auth";
                readonly token_url: "https://oauth2.googleapis.com/token";
                readonly client_auth: "client_secret_post";
                readonly authorization_params: {
                    readonly access_type: "offline";
                };
                readonly scopes: readonly ["https://www.googleapis.com/auth/presentations.readonly"];
                readonly permissions: "Read presentations the signed-in person can access.";
                readonly client: {
                    readonly setup: readonly ["Enable Google Slides API and create a web OAuth client in the project.", "Register this authorized redirect URI: {redirect_url}"];
                };
            };
        };
        readonly surfaces: {
            readonly mcp: {
                readonly url: "https://slidesmcp.googleapis.com/mcp/v1self";
                readonly registration: "preregistered";
                readonly accepts: readonly [{
                    readonly credential: "mcp_sign_in";
                }];
            };
            readonly api: {
                readonly type: "discovery";
                readonly description: "https://slides.googleapis.com/$discovery/rest?version=v1";
                readonly base_url: "https://slides.googleapis.com";
                readonly accepts: readonly [{
                    readonly credential: "google_oauth";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /v1/presentations/{presentation_id}?fields=presentationId";
                    readonly response_fields: readonly ["presentationId"];
                };
                readonly actions: readonly [{
                    readonly name: "get_presentation_title";
                    readonly request: "GET /v1/presentations/{presentation_id}?fields=presentationId,title";
                    readonly summary: "Read the title and ID of the configured presentation.";
                }];
            };
        };
        readonly sources: {
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.google.com/workspace/slides/api/guides/configure-mcp-server#handle-user-approvals-with-form-elicitation", "https://slidesmcp.googleapis.com/.well-known/oauth-protected-resource/mcp/v1self", "https://developers.google.com/workspace/slides/api/scopes"];
            };
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.google.com/identity/protocols/oauth2/web-server#callinganapi"];
                readonly quote: "Authorization: Bearer access_token";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.google.com/workspace/slides/api/reference/rest/v1/presentations/get", "https://slides.googleapis.com/$discovery/rest?version=v1"];
                readonly quote: "https://www.googleapis.com/auth/presentations.readonly";
            };
        };
    };
};
export default _default;
