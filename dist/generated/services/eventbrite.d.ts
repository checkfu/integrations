declare const _default: {
    readonly format: 1;
    readonly id: "eventbrite";
    readonly name: "Eventbrite";
    readonly reference: {
        readonly domain: "eventbrite.com";
        readonly categories: readonly ["commerce", "scheduling"];
        readonly credentials: {
            readonly private_token: {
                readonly type: "secret";
                readonly label: "Eventbrite private token";
                readonly permissions: "Access to Eventbrite resources available to the account that authorized the token.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Private token";
                    readonly secret: true;
                    readonly help: "Copy the private token from the Eventbrite API Keys page.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://www.eventbriteapi.com/v3";
                readonly accepts: readonly [{
                    readonly credential: "private_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /users/me/";
                    readonly account: "{id}";
                };
                readonly actions: readonly [{
                    readonly name: "get_event";
                    readonly request: "GET /events/{event_id}/";
                    readonly summary: "Retrieve a single Eventbrite event by ID.";
                    readonly input: {
                        readonly event_id: {
                            readonly type: "string";
                            readonly required: true;
                            readonly description: "The Eventbrite event ID.";
                        };
                    };
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://www.eventbrite.com/platform/new/api#section-authentication", "https://www.eventbrite.com/platform/new/docs/eventbrite-api-v3-public.apib"];
                readonly quote: "Authorization: Bearer PERSONAL_OAUTH_TOKEN";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://www.eventbrite.com/platform/new/api#ref-op-getUsersMe", "https://www.eventbrite.com/platform/new/api#ref-op-getEventsEvent_id", "https://github.com/eventbrite/eventbrite-sdk-python#usage"];
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://www.eventbrite.co.uk/platform/docs/webhooks", "https://cdn.evbstatic.com/s3-build/fe/build/platform.15d43ec6ed7770237e27.web.js", "https://www.eventbrite.com/platform/new/docs/eventbrite-api-v3-public.apib"];
                readonly quote: "a ‘private, unpublished’ URL";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.vendor_openapi";
            readonly detail: "Eventbrite publishes its v3 reference as API Blueprint. A vendor OpenAPI artifact remains unverified.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.vendor_endpoint";
            readonly detail: "The developer reference supplies no Eventbrite-hosted MCP endpoint or authentication contract.";
        }, {
            readonly surface: "events";
            readonly needs: "events.delivery_authentication";
            readonly detail: "Register with POST /v3/organizations/{organization_id}/webhooks/. JSON callbacks contain a resource URL. The delivery guide recommends an unpublished endpoint and provides no signature or shared-token protocol.";
        }];
    };
};
export default _default;
