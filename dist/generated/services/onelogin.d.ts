declare const _default: {
    readonly format: 1;
    readonly id: "onelogin";
    readonly name: "OneLogin";
    readonly reference: {
        readonly domain: "onelogin.com";
        readonly categories: readonly ["authentication"];
        readonly settings: readonly [{
            readonly id: "tenant";
            readonly label: "OneLogin subdomain";
            readonly placeholder: "my-company";
            readonly pattern: "^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?$";
            readonly help: "Use the subdomain from your tenant's onelogin.com sign-in address.";
        }, {
            readonly id: "role_id";
            readonly label: "OneLogin role ID";
            readonly placeholder: "123";
            readonly pattern: "^[1-9][0-9]*$";
            readonly help: "Use the ID of one existing role in this tenant.";
        }];
        readonly credentials: {
            readonly access_token: {
                readonly type: "secret";
                readonly label: "OneLogin API bearer token";
                readonly permissions: "Use an API credential pair with the Read Users scope to generate the token.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Bearer access token";
                    readonly secret: true;
                    readonly help: "In the selected tenant, create API credentials under Developers, then API Credentials. Exchange the client ID and secret at the tenant's OAuth 2.0 v2 token endpoint and paste the access token. OneLogin documents a ten-hour token lifetime.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://developers.onelogin.com/api-docs/2/roles/get-role/";
                readonly base_url: "https://{tenant}.onelogin.com/api/2";
                readonly headers: {
                    readonly Accept: "application/json";
                };
                readonly accepts: readonly [{
                    readonly credential: "access_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /roles/{role_id}";
                    readonly response_fields: readonly ["id", "name"];
                };
                readonly actions: readonly [{
                    readonly name: "get_role";
                    readonly request: "GET /roles/{role_id}";
                    readonly response_media_type: "application/json";
                    readonly summary: "Read the selected OneLogin role's base object.";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developers.onelogin.com/api-docs/2/roles/get-role/"];
                readonly quote: "Use this API to return the base role object.";
            };
            readonly credentials: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developers.onelogin.com/api-docs/2/getting-started/working-with-api-credentials/", "https://developers.onelogin.com/api-docs/2/oauth20-tokens/generate-tokens-2/"];
                readonly quote: "/auth/oauth2/v2/token";
            };
            readonly events: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developers.onelogin.com/api-docs/1/events/webhooks/"];
                readonly quote: "you have the opportunity to specify custom headers that will be sent along with each request";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.onelogin_owner_role";
            readonly detail: "Verify a positive role read against an existing role with an owner-provided Read Users token. The receipt confirms access to the selected role and carries no account identity. Managed token exchange and the full OpenAPI import are unqualified.";
        }, {
            readonly surface: "events";
            readonly needs: "events.onelogin_broadcaster";
            readonly detail: "The documented Event Broadcaster uses the admin portal and can send a configured shared header value. Owner-side delivery and authentication evidence are required before adding support.";
        }];
    };
};
export default _default;
