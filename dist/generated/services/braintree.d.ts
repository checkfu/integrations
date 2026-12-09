declare const _default: {
    readonly format: 1;
    readonly id: "braintree";
    readonly name: "Braintree";
    readonly reference: {
        readonly domain: "braintreepayments.com";
        readonly categories: readonly ["payments"];
        readonly settings: readonly [{
            readonly id: "environment";
            readonly label: "Braintree environment";
            readonly help: "Choose the environment that issued the server API keys. Sandbox and production use separate keys.";
            readonly choices: readonly [{
                readonly value: "sandbox";
                readonly label: "Sandbox";
                readonly hosts: {
                    readonly api: "payments.sandbox.braintree-api.com";
                };
                readonly surfaces: readonly ["api"];
            }, {
                readonly value: "production";
                readonly label: "Production";
                readonly hosts: {
                    readonly api: "payments.braintree-api.com";
                };
                readonly surfaces: readonly ["api"];
            }];
        }];
        readonly credentials: {
            readonly server_keys: {
                readonly type: "secret";
                readonly label: "Braintree server API keys";
                readonly permissions: "Use an API-enabled Braintree user for the selected gateway and grant only the roles and merchant-account access the owner needs. The viewer query requires server credentials. The queries below read only merchant metadata or API availability. The key pair can also authorize other Braintree operations within the user's permissions.";
                readonly fields: readonly [{
                    readonly id: "public_key";
                    readonly label: "Public API key";
                    readonly secret: false;
                    readonly help: "In the matching Braintree Control Panel, open the gear menu and select API. Under API Keys, copy the public key or generate a pair if needed.";
                }, {
                    readonly id: "private_key";
                    readonly label: "Private API key";
                    readonly secret: true;
                    readonly help: "In the same API Keys row, select View in the Private Key column to retrieve the matching private key.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "graphql";
                readonly url: "https://developer.paypal.com/braintree/graphql/guides/making_api_calls/";
                readonly base_url: "https://{environment.api}";
                readonly headers: {
                    readonly "Braintree-Version": "2019-01-01";
                };
                readonly accepts: readonly [{
                    readonly credential: "server_keys";
                    readonly send: {
                        readonly basic: {
                            readonly username: "{public_key}";
                            readonly password: "{private_key}";
                        };
                    };
                }];
                readonly check: {
                    readonly request: "POST /graphql";
                    readonly body: {
                        readonly query: "query { ping }";
                    };
                    readonly expect: {
                        readonly "data.ping": "pong";
                    };
                    readonly examples: readonly [{
                        readonly credential: "server_keys";
                        readonly setup_credentials: readonly [];
                        readonly credential_values: {
                            readonly public_key: "fixture_public";
                            readonly private_key: "fixture_private";
                        };
                        readonly settings: {
                            readonly environment: "sandbox";
                        };
                        readonly request: {
                            readonly method: "POST";
                            readonly url: "https://payments.sandbox.braintree-api.com/graphql";
                            readonly headers: {
                                readonly "Content-Type": "application/json";
                                readonly "Braintree-Version": "2019-01-01";
                            };
                            readonly body: {
                                readonly query: "query { ping }";
                            };
                        };
                        readonly auth_headers: {
                            readonly Authorization: "Basic Zml4dHVyZV9wdWJsaWM6Zml4dHVyZV9wcml2YXRl";
                        };
                        readonly response: {
                            readonly body: {
                                readonly data: {
                                    readonly ping: "pong";
                                };
                            };
                            readonly account: null;
                        };
                        readonly refused_responses: readonly [{
                            readonly data: null;
                            readonly errors: readonly [{
                                readonly extensions: {
                                    readonly errorClass: "AUTHENTICATION";
                                };
                            }];
                        }];
                        readonly rejected_settings: readonly [{
                            readonly setting: "environment";
                            readonly value: "another.example";
                        }];
                    }];
                };
                readonly actions: readonly [{
                    readonly name: "ping";
                    readonly request: "POST /graphql";
                    readonly summary: "Run the fixed Braintree ping query. The documented result is data.ping equal to pong and carries no merchant identity.";
                    readonly input: {
                        readonly query: {
                            readonly type: "string";
                            readonly required: true;
                            readonly enum: readonly ["query { ping }"];
                        };
                    };
                }, {
                    readonly name: "get_merchant_metadata";
                    readonly request: "POST /graphql";
                    readonly summary: "Read the authenticated merchant's GraphQL ID, country name, and time zone. The query reads no payments, customers, or user profile fields.";
                    readonly input: {
                        readonly query: {
                            readonly type: "string";
                            readonly required: true;
                            readonly enum: readonly ["query { viewer { merchant { id countryName timezone } } }"];
                        };
                    };
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developer.paypal.com/braintree/graphql/guides/making_api_calls/", "https://developer.paypal.com/braintree/articles/control-panel/important-gateway-credentials/", "https://developer.paypal.com/braintree/articles/control-panel/users-roles/managing-users-roles/"];
                readonly quote: "Authorization: Basic BASE64_ENCODED(PUBLIC_KEY:PRIVATE_KEY)";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developer.paypal.com/braintree/graphql/reference/queries/ping", "https://developer.paypal.com/braintree/graphql/reference/queries/viewer", "https://developer.paypal.com/braintree/graphql/reference/types/merchant"];
                readonly quote: "Details about the authenticated merchant.";
            };
            readonly sign_in: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developer.paypal.com/braintree/docs/reference/general/webhooks/oauth/node/"];
                readonly quote: "OAuth is in closed beta in production, and open beta in sandbox.";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developer.paypal.com/braintree/articles/control-panel/webhooks", "https://developer.paypal.com/braintree/docs/guides/webhooks/create/node/", "https://developer.paypal.com/braintree/docs/guides/webhooks/parse/node/"];
                readonly quote: "This payload is signed to ensure that the message originated from Braintree and was not modified in transit.";
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developer.paypal.com/ai-tools/mcp-server/"];
                readonly quote: "PayPal supports using your PayPal client credentials to connect to the remote MCP server.";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.braintree_graphql_check";
            readonly detail: "The fixed ping query requires a credential. The sandbox returned HTTP 200 with a GraphQL authentication error without one. A successful pong carries no merchant identity. An owner-issued server key pair is still needed for a live success receipt. The package plans the fixed actions but does not project them to OpenAPI.";
        }, {
            readonly surface: "sign-in";
            readonly needs: "signin.braintree_oauth_beta";
            readonly detail: "Braintree's merchant OAuth is documented as open beta in sandbox and closed beta in production. Beta eligibility, registration, and consent remain unverified.";
        }, {
            readonly surface: "events";
            readonly needs: "events.braintree_signed_form";
            readonly detail: "An authorized user with Manage Webhooks configures the HTTPS destination and triggers in the Braintree Control Panel. The endpoint receives form fields bt_signature and bt_payload and the vendor parser verifies and decodes the notification. The form signature and decoded event shape have no qualified verifier or public registration recipe in this catalog.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.braintree_hosted_endpoint";
            readonly detail: "PayPal's remote MCP uses PayPal client credentials. A Braintree-specific hosted MCP endpoint for these server keys remains unverified.";
        }];
    };
};
export default _default;
