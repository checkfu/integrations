declare const _default: {
    readonly format: 1;
    readonly id: "mailchimp-transactional";
    readonly name: "Mailchimp Transactional";
    readonly reference: {
        readonly domain: "mandrillapp.com";
        readonly categories: readonly ["email"];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Mailchimp Transactional API key";
                readonly permissions: "Use a Transactional API key that can validate itself through the ping endpoint.";
                readonly fields: readonly [{
                    readonly id: "key";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "Create a key in the Transactional app under Settings, then SMTP & API Info.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://mailchimp.com/developer/transactional/api/users/ping-2/";
                readonly base_url: "https://mandrillapp.com/api/1.4";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                }];
                readonly check: {
                    readonly body_credential: {
                        readonly credential: "api_key";
                        readonly field: "key";
                    };
                    readonly examples: readonly [{
                        readonly credential: "api_key";
                        readonly credential_values: {
                            readonly key: "fixture-token";
                        };
                        readonly request: {
                            readonly method: "POST";
                            readonly url: "https://mandrillapp.com/api/1.4/users/ping2";
                            readonly headers: {
                                readonly "Content-Type": "application/json";
                            };
                            readonly body: {
                                readonly key: "fixture-token";
                            };
                        };
                        readonly auth_headers: {};
                        readonly response: {
                            readonly body: {
                                readonly PING: "PONG!";
                            };
                            readonly account: null;
                        };
                    }];
                    readonly request: "POST /users/ping2";
                    readonly expect: {
                        readonly PING: "PONG!";
                    };
                };
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://mailchimp.com/developer/transactional/docs/fundamentals/", "https://mailchimp.com/developer/transactional/api/users/ping-2"];
                readonly quote: "Validate an API key and respond to a ping";
            };
            readonly credentials: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://mailchimp.com/developer/transactional/docs/fundamentals/", "https://mailchimp.com/developer/transactional/guides/quick-start"];
                readonly quote: "include a key parameter in the JSON body";
            };
            readonly events: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://mailchimp.com/developer/transactional/docs/webhooks/", "https://mailchimp.com/developer/transactional/docs/authentication-delivery/", "https://mailchimp.com/developer/transactional/api/webhooks/add/", "https://mailchimp.com/developer/transactional/api/webhooks/delete/"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.mailchimp_transactional_owner_key_receipt";
            readonly detail: "POST /api/1.4/users/ping2 on mandrillapp.com returns the fixed PING:PONG! JSON receipt for a valid API key. The key is sent inside the JSON body. A receipt with an owner-issued key remains to be verified.";
        }, {
            readonly surface: "events";
            readonly needs: "events.mailchimp_transactional_signed_form_and_lifecycle";
            readonly detail: "The transactional sender includes X-Mandrill-Signature, a base64 HMAC-SHA1 of the exact registered URL followed by sorted POST field names and their values. Qualify the callback-URL and encoded form semantics with a signed vendor fixture before enabling deliveries. Managed registration and deletion use the same body credential as the REST API, and a create receipt returns the signing key.";
        }];
    };
};
export default _default;
