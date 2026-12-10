declare const _default: {
    readonly format: 1;
    readonly id: "squarespace";
    readonly name: "Squarespace";
    readonly surfaces: {
        readonly webhook: {
            readonly setup: "import";
        };
    };
    readonly reference: {
        readonly domain: "squarespace.com";
        readonly categories: readonly ["commerce", "website-builder"];
        readonly settings: readonly [{
            readonly id: "user_agent";
            readonly label: "Application user agent";
            readonly placeholder: "ExampleApp/1.0";
            readonly pattern: "^[!-~][ -~]{0,127}$";
            readonly help: "Send the application name and release version in the required User-Agent header.";
        }];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Squarespace site API key";
                readonly permissions: "The key works on its issuing website with the Commerce API permissions selected in that website.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Site API key";
                    readonly secret: true;
                    readonly help: "Create or select a developer API key on the merchant website.";
                }];
            };
            readonly extension_token: {
                readonly type: "secret";
                readonly label: "Squarespace extension OAuth access token";
                readonly permissions: "Use a token granted for this website and the topics selected during setup. Order topics require order access. Contact and address topics require contact access.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "OAuth access token";
                    readonly secret: true;
                    readonly help: "Supply a current token from the merchant's OAuth consent for your approved application.";
                }];
            };
            readonly webhook_secret: {
                readonly type: "secret";
                readonly label: "Squarespace subscription signing secret";
                readonly permissions: "Verifies notifications for one webhook subscription.";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "Hexadecimal signing secret";
                    readonly secret: true;
                    readonly help: "Retain the signing secret returned at subscription creation or rotation.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://developers.squarespace.com/commerce-apis/retrieve-basic-site-info";
                readonly base_url: "https://api.squarespace.com";
                readonly headers: {
                    readonly Accept: "application/json";
                    readonly "User-Agent": "{user_agent}";
                };
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }, {
                    readonly credential: "extension_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly examples: readonly [{
                        readonly credential: "extension_token";
                        readonly settings: {
                            readonly user_agent: "ExampleApp/1.0";
                        };
                        readonly credential_values: {
                            readonly token: "fixture";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://api.squarespace.com/1.0/authorization/website";
                            readonly headers: {
                                readonly "User-Agent": "ExampleApp/1.0";
                            };
                        };
                        readonly auth_headers: {
                            readonly Authorization: "Bearer fixture";
                        };
                        readonly setup_credentials: readonly ["api_key", "extension_token"];
                        readonly response: {
                            readonly body: {
                                readonly id: "5f3c3d55ac435e1a051f77b3";
                                readonly siteId: "shop";
                            };
                            readonly account: "5f3c3d55ac435e1a051f77b3";
                        };
                    }];
                    readonly request: "GET /1.0/authorization/website";
                    readonly account: "{id}";
                    readonly response_fields: readonly ["siteId"];
                };
                readonly actions: readonly [{
                    readonly name: "get_authorized_website";
                    readonly request: "GET /1.0/authorization/website";
                    readonly summary: "Identify the one website that granted the credential.";
                }];
            };
            readonly mcp: {
                readonly url: "https://mcp.squarespace.com/mcp";
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "webhook_secret";
                }];
                readonly setup: readonly ["Create a Webhook Subscription with an OAuth token for the selected website and event topics.", "Set the subscription endpoint to {events_url}.", "Enter the hexadecimal signing secret returned by the create response."];
                readonly verify: {
                    readonly type: "hmac_sha256";
                    readonly encoding: "hex";
                    readonly secret: {
                        readonly decode: "hex";
                    };
                    readonly header: "Squarespace-Signature";
                    readonly header_format: "{signature}";
                    readonly signed_content: "{body}";
                };
                readonly event_id: "{body.id}";
                readonly event_type: "{body.topic}";
                readonly event_account: "{body.websiteId}";
                readonly types: readonly [{
                    readonly type: "order.create";
                }, {
                    readonly type: "order.update";
                }, {
                    readonly type: "contact.create";
                }, {
                    readonly type: "contact.update";
                }, {
                    readonly type: "contact.delete";
                }, {
                    readonly type: "address.create";
                }, {
                    readonly type: "address.update";
                }, {
                    readonly type: "address.delete";
                }, {
                    readonly type: "extension.uninstall";
                }];
                readonly examples: readonly [{
                    readonly name: "Order creation with the documented hexadecimal-key HMAC";
                    readonly source: "https://developers.squarespace.com/commerce-apis/webhooks/events/order-create";
                    readonly at: "2020-04-22T22:18:00Z";
                    readonly secret: "00112233445566778899aabbccddeeff00112233445566778899aabbccddeeff";
                    readonly headers: {
                        readonly "Squarespace-Signature": "103086eb2d30b7f8ac06e531e43a8cce93a8a8f44f9fe34fdf7ef9a5d80c54d2";
                    };
                    readonly body: "{\"id\":\"5c2ba184b63ed3cb411ce2b1\",\"websiteId\":\"5f3c3d55ac435e1a051f77b3\",\"subscriptionId\":\"5f3c2155d947844beedda991\",\"topic\":\"order.create\",\"createdOn\":\"2020-04-22T22:18+00:00\",\"data\":{\"orderId\":\"5f3c39ce69e11e796f19990e\"}}";
                    readonly expected: {
                        readonly proof: "signature";
                        readonly event: "order.create";
                        readonly id: "5c2ba184b63ed3cb411ce2b1";
                        readonly account: "5f3c3d55ac435e1a051f77b3";
                    };
                }];
                readonly subscribe: {
                    readonly credential: "extension_token";
                    readonly request: "POST /1.0/webhook_subscriptions";
                    readonly api_headers: readonly ["User-Agent"];
                    readonly account_input: "website_id";
                    readonly account_check: true;
                    readonly require_events: true;
                    readonly inputs: readonly [{
                        readonly id: "website_id";
                        readonly label: "Website ID";
                        readonly pattern: "^[A-Za-z0-9_-]{1,128}$";
                        readonly help: "Use the id returned by the authorization website read.";
                    }];
                    readonly body: {
                        readonly endpointUrl: "{events_url}";
                        readonly topics: "{types}";
                    };
                    readonly id: "{id}";
                    readonly secret: {
                        readonly from_response: "{secret}";
                        readonly pattern: "^(?:[a-fA-F0-9]{2}){8,256}$";
                    };
                    readonly response_account: "websiteId";
                    readonly unsubscribe: "DELETE /1.0/webhook_subscriptions/{subscription_id}";
                    readonly response_callback_url: "endpointUrl";
                    readonly response_events: "topics";
                    readonly response_example: {
                        readonly source: "https://developers.squarespace.com/commerce-apis/v1/webhooksubscriptions";
                        readonly request_url: "https://checks.example.com/received";
                        readonly request_events: readonly ["order.create"];
                        readonly request: {
                            readonly method: "POST";
                            readonly url: "https://api.squarespace.com/1.0/webhook_subscriptions";
                            readonly settings: {
                                readonly user_agent: "ExampleApp/1.0";
                            };
                            readonly inputs: {
                                readonly website_id: "5f3c3d55ac435e1a051f77b3";
                            };
                            readonly headers: {
                                readonly "User-Agent": "ExampleApp/1.0";
                            };
                            readonly body: {
                                readonly endpointUrl: "https://checks.example.com/received";
                                readonly topics: readonly ["order.create"];
                            };
                        };
                        readonly cleanup_request: {
                            readonly method: "DELETE";
                            readonly url: "https://api.squarespace.com/1.0/webhook_subscriptions/7aff04bb-90e0-4002-96c2-69d8162c8dae";
                            readonly headers: {
                                readonly "User-Agent": "ExampleApp/1.0";
                            };
                        };
                        readonly body: {
                            readonly id: "7aff04bb-90e0-4002-96c2-69d8162c8dae";
                            readonly endpointUrl: "https://checks.example.com/received";
                            readonly topics: readonly ["order.create"];
                            readonly websiteId: "5f3c3d55ac435e1a051f77b3";
                            readonly secret: "00112233445566778899aabbccddeeff00112233445566778899aabbccddeeff";
                        };
                    };
                };
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developers.squarespace.com/commerce-apis/retrieve-basic-site-info", "https://commerce-apis.squarespace.com/commerce-apis/authentication-and-permissions"];
            };
            readonly mcp: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developers.squarespace.com/mcp/overview", "https://developers.squarespace.com/mcp/tools/commerce"];
            };
            readonly events: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developers.squarespace.com/commerce-apis/webhooks/verifying-notifications", "https://developers.squarespace.com/commerce-apis/webhooks/events/order-create", "https://developers.squarespace.com/commerce-apis/webhooks/notification-delivery", "https://developers.squarespace.com/commerce-apis/v1/webhooksubscriptions"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.squarespace_owner_site_identity";
            readonly detail: "Confirm a successful website identity receipt with a site key and an OAuth token from an owner account.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.squarespace_commerce_client";
            readonly detail: "The anonymous MCP connection offers public domain discovery. The vendor currently documents signed-in Commerce tools for Claude and ChatGPT.";
        }, {
            readonly surface: "events";
            readonly needs: "events.squarespace_owner_lifecycle";
            readonly detail: "Verify a site-authorized OAuth create, real order notification, duplicate suppression and deletion. The subscription has no scheduled expiration.";
        }];
    };
};
export default _default;
