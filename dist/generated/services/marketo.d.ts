declare const _default: {
    readonly format: 1;
    readonly id: "marketo";
    readonly name: "Marketo";
    readonly reference: {
        readonly domain: "marketo.com";
        readonly categories: readonly ["marketing"];
        readonly settings: readonly [{
            readonly id: "instance_id";
            readonly label: "Marketo Munchkin ID";
            readonly pattern: "^[0-9]{3}-[A-Za-z]{3}-[0-9]{3}$";
            readonly placeholder: "123-ABC-456";
            readonly help: "Enter the Munchkin ID from the REST Endpoint in Admin, Web Services. Use the ID by itself.";
        }];
        readonly credentials: {
            readonly access_token: {
                readonly type: "secret";
                readonly label: "Short-lived Marketo REST access token";
                readonly permissions: "The custom service's API-only user needs Read-Only Activity permission for the activity type metadata read.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Access token";
                    readonly secret: true;
                    readonly help: "Supply the access token from your Marketo custom service's Identity endpoint. It is valid for up to one hour.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://{instance_id}.mktorest.com";
                readonly url: "https://experienceleague.adobe.com/en/docs/marketo-developer/marketo/rest/lead-database/activities";
                readonly accepts: readonly [{
                    readonly credential: "access_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /rest/v1/activities/types.json";
                    readonly expect: {
                        readonly success: true;
                    };
                    readonly response_fields: readonly ["result"];
                    readonly examples: readonly [{
                        readonly credential: "access_token";
                        readonly credential_values: {
                            readonly token: "fixture";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://123-abc-456.mktorest.com/rest/v1/activities/types.json";
                        };
                        readonly auth_headers: {
                            readonly Authorization: "Bearer fixture";
                        };
                        readonly response: {
                            readonly body: {
                                readonly success: true;
                                readonly result: readonly [{
                                    readonly id: 2;
                                    readonly name: "Fill Out Form";
                                    readonly primaryAttribute: {
                                        readonly name: "Webform ID";
                                        readonly dataType: "integer";
                                    };
                                }];
                            };
                            readonly account: null;
                        };
                        readonly settings: {
                            readonly instance_id: "123-ABC-456";
                        };
                        readonly refused_responses: readonly [{
                            readonly success: false;
                            readonly result: readonly [];
                            readonly errors: readonly [{
                                readonly code: "601";
                            }];
                        }];
                        readonly rejected_settings: readonly [{
                            readonly setting: "instance_id";
                            readonly value: "example.com";
                        }];
                    }];
                };
                readonly actions: readonly [{
                    readonly name: "list_activity_types";
                    readonly request: "GET /rest/v1/activities/types.json";
                    readonly response_media_type: "application/json";
                    readonly summary: "Read activity type names, IDs and attribute definitions for the Marketo instance.";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://experienceleague.adobe.com/en/docs/marketo-developer/marketo/rest/authentication", "https://experienceleague.adobe.com/en/docs/marketo-developer/marketo/rest/base-url"];
                readonly quote: "Support for authentication using the access_token query parameter was removed on August 31, 2026.";
            };
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://experienceleague.adobe.com/en/docs/marketo-developer/marketo/rest/lead-database/activities", "https://experienceleague.adobe.com/en/docs/marketo-developer/marketo/rest/endpoint-reference"];
                readonly quote: "/rest/v1/activities/types.json";
            };
            readonly events: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://experienceleague.adobe.com/en/docs/marketo-developer/marketo/webhooks/webhooks", "https://experienceleague.adobe.com/en/docs/marketo/using/product-docs/administration/additional-integrations/create-a-webhook"];
                readonly quote: "Use the Call Webhook flow step only in Trigger campaigns.";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.marketo_owner_activity_types_and_token_exchange";
            readonly detail: "Verify the documented success envelope with a Read-Only Activity token from an owner tenant. Only bearer header use is offered. The documented Identity exchange requires query-based client credentials and is outside the guided flow.";
        }, {
            readonly surface: "events";
            readonly needs: "events.marketo_campaign_payload_and_sender_proof";
            readonly detail: "Marketo sends a configured payload and custom headers from a triggered Smart Campaign. The delivery proof and replay key require a vendor-backed fixture.";
        }];
    };
};
export default _default;
