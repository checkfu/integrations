declare const _default: {
    readonly format: 1;
    readonly id: "google-chat";
    readonly name: "Google Chat";
    readonly reference: {
        readonly domain: "google.com";
        readonly categories: readonly ["messaging"];
        readonly surfaces: {
            readonly mcp: {
                readonly url: "https://chatmcp.googleapis.com/mcp/v1";
                readonly registration: "preregistered";
                readonly accepts: readonly [{
                    readonly credential: "sign_in";
                }];
            };
            readonly api: {
                readonly type: "discovery";
                readonly description: "https://chat.googleapis.com/$discovery/rest?version=v1";
                readonly base_url: "https://chat.googleapis.com";
                readonly accepts: readonly [{
                    readonly credential: "api_sign_in";
                }];
                readonly check: {
                    readonly request: "GET /v1/spaces";
                };
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "audience";
                }];
                readonly requires: "A Business or Enterprise Google Workspace account with access to Google Chat, and a Google Cloud project with the Google Chat API enabled, whose Chat app is built as a Google Workspace add-on.";
                readonly setup: readonly ["In the Google Cloud console, open the Google Chat API Configuration page and fill in the app name, avatar URL and description.", "Keep \"Build this Chat app as a Google Workspace add-on\" selected.", "Turn on Enable interactive features, and under Functionality select Join spaces and group conversations if the app should work in spaces.", "Under Connection settings, select HTTP endpoint URL and enter this address: {events_url}", "Save, then copy the Service account email from Connection settings.", "Enter the same address and the service account email in the boxes below and connect."];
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
                    readonly in: "body.chat";
                    readonly keys: readonly ["messagePayload", "addedToSpacePayload", "removedFromSpacePayload", "buttonClickedPayload", "widgetUpdatedPayload", "appCommandPayload"];
                };
                readonly occurred_at: {
                    readonly value: "{body.chat.eventTime}";
                    readonly unit: "iso";
                };
                readonly types: readonly [{
                    readonly type: "messagePayload";
                    readonly summary: "The payload that Chat apps receive from a Message trigger, when a user sends a message to the Chat app or @mentions it in a space.";
                }, {
                    readonly type: "addedToSpacePayload";
                    readonly summary: "The payload that Chat apps receive from an Added to space trigger, when a user adds the Chat app to a space or installs it for 1:1 messages.";
                }, {
                    readonly type: "removedFromSpacePayload";
                    readonly summary: "The payload that Chat apps receive from a Removed from space trigger, when a user uninstalls or removes the Chat app from a space.";
                }, {
                    readonly type: "buttonClickedPayload";
                    readonly summary: "The payload that Chat apps receive when users click a button from a message or card.";
                }, {
                    readonly type: "widgetUpdatedPayload";
                    readonly summary: "The payload that Chat apps receive when users type text into the multiselect menu of a selectionInput widget.";
                }, {
                    readonly type: "appCommandPayload";
                    readonly summary: "The payload that Chat apps receive when a user uses a command from the Chat app.";
                }];
            };
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with your Google Cloud OAuth client";
                readonly permissions: "Through the Chat MCP server, as the person who signs in: list and search their conversations, read messages and members, send messages, mark conversations read or unread and change their notification settings, within the scopes granted (chat.spaces.readonly, chat.memberships.readonly, chat.messages.readonly, chat.messages.create, chat.users.readstate, chat.users.spacesettings). This sign-in works on the MCP server only.";
                readonly discover: "https://chatmcp.googleapis.com/mcp/v1";
                readonly registration: "pre_registered";
                readonly client: {
                    readonly setup: readonly ["Open the Google Cloud console and select or create a project.", "Enable the Google Chat API (chat.googleapis.com) and the Chat MCP API (chatmcp.googleapis.com).", "To send messages, also configure a Chat app: on the Google Chat API Configuration page enter an app name, avatar URL and description, turn Enable interactive features off, and save.", "Under Google Auth Platform, configure the OAuth consent screen (Branding, Audience, Data Access). If the audience is External, add yourself as a test user.", "Under Data Access, add the scopes chat.spaces.readonly, chat.memberships.readonly, chat.messages.readonly, chat.messages.create, chat.users.readstate and chat.users.spacesettings (each under https://www.googleapis.com/auth/).", "Under Clients choose Create Client, select the Web application type, and select \"Use this client for an AI-powered agent\".", "Add this authorized redirect URI: {redirect_url}", "Copy the client ID and secret into the boxes below."];
                };
            };
            readonly api_sign_in: {
                readonly type: "oauth";
                readonly label: "Sign in with your Google Cloud OAuth app";
                readonly permissions: "Acts as the Google account that signs in, within the Chat scopes granted: view its conversations and spaces (chat.spaces.readonly), view their members (chat.memberships.readonly), see messages (chat.messages.readonly) and compose and send messages (chat.messages.create). Messages it sends show that person as the sender.";
                readonly authorization_url: "https://accounts.google.com/o/oauth2/v2/auth";
                readonly token_url: "https://oauth2.googleapis.com/token";
                readonly authorization_params: {
                    readonly access_type: "offline";
                };
                readonly scopes: readonly ["https://www.googleapis.com/auth/chat.spaces.readonly", "https://www.googleapis.com/auth/chat.memberships.readonly", "https://www.googleapis.com/auth/chat.messages.readonly", "https://www.googleapis.com/auth/chat.messages.create"];
                readonly client: {
                    readonly setup: readonly ["Open the Google Auth Platform Clients page (https://console.developers.google.com/auth/clients) and choose Create Client.", "Select the Web application application type.", "Fill in the form, add this authorized redirect URI: {redirect_url}, and choose Create.", "Copy the client ID and client secret into the boxes below."];
                };
            };
            readonly audience: {
                readonly type: "secret";
                readonly label: "Chat app endpoint and service account";
                readonly permissions: "Says which Chat app a request from Google Chat is meant for: a token addressed to another endpoint, or naming another project's service account, is refused. Grants no access to Google Chat.";
                readonly fields: readonly [{
                    readonly id: "audience";
                    readonly label: "HTTP endpoint URL";
                    readonly secret: true;
                    readonly placeholder: "https://example.com/app/";
                    readonly help: "The same address you entered as the HTTP endpoint URL under Connection settings, exactly as entered.";
                }, {
                    readonly id: "service_account";
                    readonly label: "Service account email";
                    readonly pattern: "^service-[0-9]+@gcp-sa-gsuiteaddons\\.iam\\.gserviceaccount\\.com$";
                    readonly placeholder: "service-1234567890@gcp-sa-gsuiteaddons.iam.gserviceaccount.com";
                    readonly help: "The Service account email shown under Interactive features, Connection settings on the Google Chat API Configuration page.";
                }];
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://workspace.google.com/intl/en/products/chat/", "https://partnermarketinghub.withgoogle.com/brands/google/branding-guidelines/how-to-show-googles-brand/"];
            };
            readonly mcp: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developers.google.com/workspace/chat/api/guides/configure-mcp-server", "https://chatmcp.googleapis.com/.well-known/oauth-protected-resource/mcp/v1"];
            };
            readonly api: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://chat.googleapis.com/$discovery/rest?version=v1", "https://www.googleapis.com/discovery/v1/apis?preferred=true", "https://developers.google.com/workspace/chat/api/reference/rest/v1/spaces.messages/create"];
            };
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developers.google.com/identity/protocols/oauth2/web-server", "https://chat.googleapis.com/$discovery/rest?version=v1"];
            };
            readonly audience: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developers.google.com/workspace/chat/verify-requests-from-chat"];
            };
            readonly events: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developers.google.com/workspace/chat/verify-requests-from-chat", "https://developers.google.com/identity/openid-connect/openid-connect", "https://accounts.google.com/.well-known/openid-configuration", "https://developers.google.com/workspace/chat/configure-chat-api", "https://developers.google.com/workspace/chat/receive-respond-interactions", "https://developers.google.com/workspace/add-ons/concepts/event-objects"];
            };
            readonly channel: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developers.google.com/workspace/chat/api/reference/rest/v1/spaces.messages/create", "https://developers.google.com/workspace/chat/receive-respond-interactions", "https://chat.googleapis.com/$discovery/rest?version=v1"];
            };
        };
    };
};
export default _default;
