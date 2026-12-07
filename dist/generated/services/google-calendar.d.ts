declare const _default: {
    readonly format: 1;
    readonly id: "google-calendar";
    readonly name: "Google Calendar";
    readonly reference: {
        readonly domain: "google.com";
        readonly categories: readonly ["calendar"];
        readonly surfaces: {
            readonly mcp: {
                readonly url: "https://calendarmcp.googleapis.com/mcp/v1";
                readonly registration: "preregistered";
                readonly accepts: readonly [{
                    readonly credential: "sign_in";
                }];
            };
            readonly api: {
                readonly type: "discovery";
                readonly description: "https://calendar-json.googleapis.com/$discovery/rest?version=v3";
                readonly base_url: "https://www.googleapis.com";
                readonly accepts: readonly [{
                    readonly credential: "api_sign_in";
                }];
                readonly check: {
                    readonly request: "GET /calendar/v3/calendars/primary";
                    readonly account: "{id}";
                };
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "channel_token";
                }];
                readonly requires: "A Google account that can read the calendar, and an OAuth access token allowed to call the Calendar API's watch method.";
                readonly setup: readonly ["Pick a channel token: any text up to 256 characters, and enter it in the box below.", "Send POST https://www.googleapis.com/calendar/v3/calendars/CALENDAR_ID/events/watch with an OAuth bearer token and a JSON body holding a unique id (up to 64 characters), type set to web_hook, address set to {events_url}, and token set to the channel token.", "Google sends a sync message first, then a notification each time the watched events change. A notification has no body: call the Calendar API to read what changed.", "Google does not renew a channel. Before it expires, call watch again with a new unique id."];
                readonly verify: {
                    readonly type: "token";
                    readonly header: "X-Goog-Channel-Token";
                };
                readonly event_type: "{header.X-Goog-Resource-State}";
                readonly event_id: "{header.X-Goog-Channel-ID}:{header.X-Goog-Message-Number}";
                readonly ignore_types: readonly ["sync"];
                readonly types: readonly [{
                    readonly type: "exists";
                    readonly summary: "A notification that the watched resource changed; Google's page lists exists among the resource states it sends.";
                }, {
                    readonly type: "not_exists";
                    readonly summary: "A notification in the resource state not_exists, which Google's page names among the possible values of X-Goog-Resource-State without describing when it is sent.";
                }];
            };
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with Google, using your own OAuth client";
                readonly permissions: "Through the Calendar MCP server, as the person who signs in: list their calendars, read their events and availability, and create, change, answer and (on the main endpoint) delete events. Google's configuration page asks for four scopes: calendar.calendarlist.readonly, calendar.events.freebusy, calendar.events.readonly and calendar.events. This sign-in works on the MCP server only.";
                readonly discover: "https://calendarmcp.googleapis.com/mcp/v1";
                readonly registration: "pre_registered";
                readonly client: {
                    readonly setup: readonly ["In Google Cloud, create or choose a project, and enable the Google Calendar API and the Calendar MCP API.", "In Google Auth Platform, configure the OAuth consent screen, set the audience to Internal, or to External with test users added, and under Data Access add the scopes calendar.calendarlist.readonly, calendar.events.freebusy, calendar.events.readonly and calendar.events (each under https://www.googleapis.com/auth/).", "In Google Auth Platform, Clients, choose Create client, set the application type to Web application, and add this redirect URI: {redirect_url}", "Select \"Use this client for an AI-powered agent\", create the client, then copy its client ID and client secret into the boxes below."];
                };
            };
            readonly api_sign_in: {
                readonly type: "oauth";
                readonly label: "Sign in with your Google Cloud OAuth app";
                readonly permissions: "Acts as the Google account that signs in: list its calendars (calendar.calendarlist.readonly), read free/busy (calendar.events.freebusy), read events (calendar.events.readonly) and create and change events (calendar.events).";
                readonly authorization_url: "https://accounts.google.com/o/oauth2/v2/auth";
                readonly token_url: "https://oauth2.googleapis.com/token";
                readonly authorization_params: {
                    readonly access_type: "offline";
                };
                readonly scopes: readonly ["https://www.googleapis.com/auth/calendar.calendarlist.readonly", "https://www.googleapis.com/auth/calendar.events.freebusy", "https://www.googleapis.com/auth/calendar.events.readonly", "https://www.googleapis.com/auth/calendar.events"];
                readonly client: {
                    readonly setup: readonly ["Open the Google Auth Platform Clients page (https://console.developers.google.com/auth/clients) and choose Create Client.", "Select the Web application application type.", "Fill in the form, add this authorized redirect URI: {redirect_url}, and choose Create.", "Copy the client ID and client secret into the boxes below."];
                };
            };
            readonly channel_token: {
                readonly type: "secret";
                readonly label: "Notification channel token";
                readonly permissions: "Proves a notification came from a channel you created. Grants no access to Google Calendar.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Channel token";
                    readonly secret: true;
                    readonly help: "Any text up to 256 characters that you choose. Send the same text as the token field when you create the watch channel. Google says not to put sensitive data in it.";
                }];
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://workspace.google.com/intl/en/products/calendar/", "https://developers.google.com/workspace/calendar/api/guides/overview", "https://developers.google.com/workspace/calendar/api/v3/reference", "https://partnermarketinghub.withgoogle.com/brands/google/branding-guidelines/how-to-show-googles-brand/"];
            };
            readonly mcp: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developers.google.com/workspace/calendar/api/guides/configure-mcp-server", "https://developers.google.com/workspace/calendar/api/v3/reference/mcp", "https://calendarmcp.googleapis.com/.well-known/oauth-protected-resource/mcp/v1"];
            };
            readonly api: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://calendar-json.googleapis.com/$discovery/rest?version=v3", "https://www.googleapis.com/discovery/v1/apis?preferred=true"];
            };
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developers.google.com/identity/protocols/oauth2/web-server", "https://developers.google.com/workspace/calendar/api/guides/configure-mcp-server", "https://developers.google.com/workspace/calendar/api/guides/push"];
            };
            readonly events: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developers.google.com/workspace/calendar/api/guides/push"];
            };
        };
    };
};
export default _default;
