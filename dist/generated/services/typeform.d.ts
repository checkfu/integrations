declare const _default: {
    readonly format: 1;
    readonly id: "typeform";
    readonly name: "Typeform";
    readonly surfaces: {
        readonly webhook: {
            readonly setup: "import";
        };
    };
    readonly reference: {
        readonly domain: "typeform.com";
        readonly categories: readonly ["forms"];
        readonly surfaces: {
            readonly mcp: {
                readonly url: "https://api.typeform.com/mcp";
                readonly registration: "client_id_document";
                readonly accepts: readonly [{
                    readonly credential: "sign_in";
                }];
            };
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://api.typeform.com";
                readonly accepts: readonly [{
                    readonly credential: "token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly refused: readonly [{
                    readonly status: 403;
                    readonly where: {
                        readonly code: "AUTHENTICATION_FAILED";
                    };
                }];
                readonly check: {
                    readonly request: "GET /forms";
                };
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "signing_secret";
                }];
                readonly setup: readonly ["Create the webhook for one form with PUT https://api.typeform.com/forms/{form_id}/webhooks/{tag}, using a personal token or an OAuth access token that has the webhooks:write scope as a bearer token.", "Send a JSON body with url set to {events_url} and enabled set to true. The address must use https.", "Set secret in the same body to the signing secret you entered here."];
                readonly verify: {
                    readonly type: "hmac_sha256";
                    readonly encoding: "base64";
                    readonly header: "Typeform-Signature";
                    readonly header_format: "sha256={signature}";
                    readonly signed_content: "{body}";
                };
                readonly event_type: "{body.event_type}";
                readonly event_id: "{body.event_id}";
                readonly event_account: "{body.form_response.form_id}";
                readonly occurred_at: {
                    readonly value: "{body.form_response.submitted_at}";
                    readonly unit: "iso";
                };
                readonly examples: readonly [{
                    readonly name: "Signed form response";
                    readonly source: "https://www.typeform.com/developers/webhooks/example-payload/";
                    readonly at: "2018-01-18T18:17:02Z";
                    readonly secret: "typeform-receiver-fixture";
                    readonly headers: {
                        readonly "Typeform-Signature": "sha256=atB38bDTofDWabitD2M0OicqV4PlFqmfnCFzG0YmFyY=";
                    };
                    readonly body: "{\n  \"event_id\": \"LtWXD3crgy\",\n  \"event_type\": \"form_response\",\n  \"form_response\": {\n    \"form_id\": \"lT4Z3j\",\n    \"submitted_at\": \"2018-01-18T18:17:02Z\"\n  }\n}\n";
                    readonly expected: {
                        readonly proof: "signature";
                        readonly event: "form_response";
                        readonly id: "LtWXD3crgy";
                        readonly account: "lT4Z3j";
                        readonly claimed: {
                            readonly event: null;
                            readonly id: null;
                        };
                        readonly payload: {
                            readonly event_id: "LtWXD3crgy";
                            readonly event_type: "form_response";
                            readonly form_response: {
                                readonly form_id: "lT4Z3j";
                                readonly submitted_at: "2018-01-18T18:17:02Z";
                            };
                        };
                    };
                }];
                readonly subscribe: {
                    readonly credential: "token";
                    readonly account_input: "form_id";
                    readonly endpoint_input: "tag";
                    readonly request: "PUT /forms/{form_id}/webhooks/{tag}";
                    readonly inputs: readonly [{
                        readonly id: "form_id";
                        readonly label: "Form ID";
                        readonly help: "Find it in your form URL: in https://mysite.typeform.com/to/u6nXL7 the form ID is u6nXL7.";
                    }, {
                        readonly id: "tag";
                        readonly label: "Webhook name";
                        readonly help: "Use a unique tag within the form. Reusing a tag updates the existing webhook.";
                    }];
                    readonly types_as: "flags";
                    readonly body: {
                        readonly url: "{events_url}";
                        readonly enabled: true;
                        readonly secret: "{secret}";
                        readonly event_types: {
                            readonly form_response: false;
                            readonly form_response_partial: false;
                        };
                    };
                    readonly secret: {
                        readonly generate: true;
                    };
                    readonly id: "{tag}";
                    readonly expect: {
                        readonly enabled: true;
                        readonly verify_ssl: true;
                    };
                    readonly unsubscribe: "DELETE /forms/{form_id}/webhooks/{subscription_id}";
                    readonly response_callback_url: "url";
                    readonly response_events: "event_types";
                    readonly response_events_format: "flags";
                    readonly response_example: {
                        readonly source: "https://www.typeform.com/developers/webhooks/reference/create-or-update-webhook/";
                        readonly request_url: "https://test.com/";
                        readonly request_events: readonly ["form_response"];
                        readonly request: {
                            readonly method: "PUT";
                            readonly url: "https://api.typeform.com/forms/abc123/webhooks/phoenix";
                            readonly inputs: {
                                readonly form_id: "abc123";
                                readonly tag: "phoenix";
                            };
                            readonly secret: "typeform-receiver-fixture";
                            readonly body: {
                                readonly url: "https://test.com/";
                                readonly enabled: true;
                                readonly secret: "typeform-receiver-fixture";
                                readonly event_types: {
                                    readonly form_response: true;
                                    readonly form_response_partial: false;
                                };
                            };
                        };
                        readonly body: {
                            readonly id: "yRtagDm8AT";
                            readonly tag: "phoenix";
                            readonly enabled: true;
                            readonly verify_ssl: true;
                            readonly url: "https://test.com/";
                            readonly event_types: {
                                readonly form_response: true;
                                readonly form_response_partial: false;
                            };
                        };
                        readonly cleanup_request: {
                            readonly method: "DELETE";
                            readonly url: "https://api.typeform.com/forms/abc123/webhooks/phoenix";
                        };
                    };
                };
                readonly types: readonly [{
                    readonly type: "form_response";
                    readonly summary: "A new response submission.";
                    readonly subscribe_as: "event_types.form_response";
                }];
            };
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with Typeform";
                readonly permissions: "What the signed-in person can see and do in their Typeform accounts through the MCP tools: forms, pages, themes, response insights, automations and contacts. Typeform says the person cannot choose scopes and must grant all of them. This sign-in works on the MCP server only.";
                readonly discover: "https://api.typeform.com/mcp";
                readonly registration: "metadata_document";
            };
            readonly signing_secret: {
                readonly type: "secret";
                readonly label: "Webhook signing secret";
                readonly permissions: "Proves an event came from Typeform. Grants no access to Typeform.";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "Signing secret";
                    readonly secret: true;
                    readonly help: "Any long random text. Typeform's page generates one with SecureRandom.hex(20). Send the same value as the webhook's secret when you create it.";
                }];
            };
            readonly token: {
                readonly type: "secret";
                readonly label: "Typeform personal access token";
                readonly permissions: "Everything the token's scopes allow in the owner's Typeform account through requests the app writes itself: the Create, Responses and Webhooks APIs.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Personal access token";
                    readonly secret: true;
                    readonly help: "In your Typeform account, open your profile menu, then Personal tokens, and generate a token with the scopes you need. It starts with tfp_.";
                }];
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://www.typeform.com/", "https://www.typeform.com/developers/", "https://www.typeform.com/pricing", "https://status.typeform.com", "https://www.typeform.com/legal/"];
            };
            readonly mcp: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://www.typeform.com/developers/mcp/", "https://www.typeform.com/developers/mcp/core-concepts/", "https://www.typeform.com/developers/mcp/tools/", "https://www.typeform.com/developers/mcp/build-a-connector/"];
            };
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://www.typeform.com/developers/mcp/core-concepts/", "https://www.typeform.com/developers/webhooks/secure-your-webhooks/"];
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://www.typeform.com/developers/webhooks/secure-your-webhooks/", "https://www.typeform.com/developers/webhooks/example-payload/", "https://www.typeform.com/developers/webhooks/", "https://www.typeform.com/developers/webhooks/reference/create-or-update-webhook/", "https://www.typeform.com/developers/webhooks/reference/delete-webhook/", "https://www.typeform.com/developers/webhooks/walkthroughs/", "https://www.typeform.com/developers/get-started/scopes/"];
                readonly quote: "Add prefix sha256= to the binary hash.";
            };
            readonly api: {
                readonly read: "2026-11-30";
                readonly from: readonly ["https://www.typeform.com/developers/get-started/personal-access-token/", "https://www.typeform.com/developers/create/reference/retrieve-forms/", "https://www.typeform.com/developers/webhooks/secure-your-webhooks/"];
            };
        };
    };
};
export default _default;
