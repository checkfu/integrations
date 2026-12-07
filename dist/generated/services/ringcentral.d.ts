declare const _default: {
    readonly format: 1;
    readonly id: "ringcentral";
    readonly name: "RingCentral RingEX";
    readonly reference: {
        readonly domain: "ringcentral.com";
        readonly categories: readonly ["communications"];
        readonly credentials: {
            readonly ringex_oauth: {
                readonly type: "oauth";
                readonly label: "Sign in to RingEX with your app";
                readonly authorization_url: "https://platform.ringcentral.com/restapi/oauth/authorize";
                readonly token_url: "https://platform.ringcentral.com/restapi/oauth/token";
                readonly client_auth: "client_secret_basic";
                readonly refresh: {
                    readonly rotates: true;
                };
                readonly permissions: "Read account and extension information the signed-in user can access.";
                readonly client: {
                    readonly setup: readonly ["In RingCentral Developer Console create a confidential authorization-code app.", "Select only ReadAccounts in the registered app. RingCentral uses the registered permissions for consent.", "The signed-in user needs ReadExtensions for the identity check and ReadUserPhoneNumbers to read a phone number.", "Register this authorized redirect URI: {redirect_url}"];
                };
            };
            readonly phone_mcp: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to RingEX Phone MCP";
                readonly discover: "https://mcp.labs.ringcentral.com/ringex/phone";
                readonly registration: "dynamic";
                readonly permissions: "The preview server advertises read permissions and SMS. Review the granted permissions before using the connection.";
            };
            readonly verification_token: {
                readonly type: "secret";
                readonly label: "RingCentral subscription verification token";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Verification token";
                    readonly secret: true;
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://platform.ringcentral.com";
                readonly accepts: readonly [{
                    readonly credential: "ringex_oauth";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /restapi/v1.0/account/~/extension/~";
                    readonly account: "{id}";
                };
                readonly actions: readonly [{
                    readonly name: "list_one_extension_phone_number";
                    readonly request: "GET /restapi/v1.0/account/~/extension/~/phone-number?page=1&perPage=1";
                    readonly summary: "Read one available phone number for the current extension. The number may be shared by the company.";
                }];
            };
            readonly mcp: {
                readonly url: "https://mcp.labs.ringcentral.com/ringex/phone";
                readonly registration: "dynamic";
                readonly accepts: readonly [{
                    readonly credential: "phone_mcp";
                }];
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "verification_token";
                }];
                readonly verify: {
                    readonly type: "token";
                    readonly header: "Verification-Token";
                };
                readonly event_type: "{body.event}";
                readonly event_id: "{body.uuid}";
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.ringcentral.com/guide/authentication/tokens", "https://developers.ringcentral.com/guide/authentication/auth-code-flow", "https://developers.ringcentral.com/guide/basics/permissions"];
                readonly quote: "Transmit the access token through the Authorization header with the HTTP Bearer authentication scheme";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.ringcentral.com/guide/account/extensions", "https://netstorage.ringcentral.com/dpw/api-reference/rc-platform.yml"];
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.ringcentral.com/mcp/servers/ringex-phone/", "https://mcp.labs.ringcentral.com/ringex/phone/.well-known/oauth-protected-resource"];
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.ringcentral.com/guide/notifications/webhooks/creating-webhooks", "https://developers.ringcentral.com/guide/notifications/webhooks/receiving", "https://developers.ringcentral.com/guide/notifications/event-filters/extension-info"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "events";
            readonly needs: "events.validation_token_echo";
            readonly detail: "The initial Validation-Token challenge requires an echo within three seconds. The subscription's separate Verification-Token authenticates deliveries by possession.";
        }];
    };
};
export default _default;
