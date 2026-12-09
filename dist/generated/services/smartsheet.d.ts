declare const _default: {
    readonly format: 1;
    readonly id: "smartsheet";
    readonly name: "Smartsheet";
    readonly reference: {
        readonly domain: "smartsheet.com";
        readonly categories: readonly ["project-management"];
        readonly surfaces: {
            readonly mcp: {
                readonly url: "https://mcp.smartsheet.com";
                readonly accepts: readonly [{
                    readonly credential: "api_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
            };
            readonly api: {
                readonly type: "openapi";
                readonly description: "https://developers.smartsheet.com/_bundle/api/smartsheet/openapi.yaml";
                readonly document_operations: readonly ["list_users"];
                readonly base_url: "https://api.smartsheet.com";
                readonly accepts: readonly [{
                    readonly credential: "sign_in";
                }, {
                    readonly credential: "api_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /2.0/users/me";
                };
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "webhook_secret";
                }];
                readonly requires: "A webhook created through the Smartsheet API on a sheet, with a callback address that is HTTPS with a valid certificate on port 443, 8000, 8008, 8080 or 8443.";
                readonly setup: readonly ["Create the webhook with the Create webhook request (POST /webhooks) with callbackUrl set to: {events_url}", "Set scope to sheet, scopeObjectId to the sheet's ID, version to 1 and events to the patterns to receive.", "Copy the sharedSecret from the answer into the box below.", "Set enabled to true with Update webhook. The receiver echoes the challenge before Smartsheet starts sending sheet events."];
                readonly handshake: {
                    readonly when: {
                        readonly header: "Smartsheet-Hook-Challenge";
                    };
                    readonly respond: {
                        readonly status: 200;
                        readonly headers: {
                            readonly "Smartsheet-Hook-Response": "{header.Smartsheet-Hook-Challenge}";
                        };
                    };
                };
                readonly verify: {
                    readonly type: "hmac_sha256";
                    readonly encoding: "hex";
                    readonly header: "Smartsheet-Hmac-SHA256";
                    readonly header_format: "{signature}";
                    readonly signed_content: "{body}";
                };
                readonly batch: "body.events";
                readonly event_type: "{event.objectType}.{event.eventType}";
                readonly subscribe: {
                    readonly credential: "api_token";
                    readonly request: "POST /2.0/webhooks";
                    readonly require_events: true;
                    readonly inputs: readonly [{
                        readonly id: "sheet_id";
                        readonly label: "Sheet ID";
                        readonly placeholder: "3285357287499652";
                        readonly pattern: "^[1-9][0-9]*$";
                        readonly body_type: "integer";
                        readonly help: "The ID of the sheet to watch, shown in the sheet's properties under File, Properties.";
                    }, {
                        readonly id: "name";
                        readonly label: "Webhook name";
                        readonly placeholder: "Sheet row events";
                    }];
                    readonly body: {
                        readonly name: "{name}";
                        readonly callbackUrl: "{events_url}";
                        readonly scope: "sheet";
                        readonly scopeObjectId: "{sheet_id}";
                        readonly events: "{types}";
                        readonly version: 1;
                    };
                    readonly expect: {
                        readonly resultCode: 0;
                    };
                    readonly response_callback_url: "result.callbackUrl";
                    readonly response_events: "result.events";
                    readonly id: "{result.id}";
                    readonly secret: {
                        readonly from_response: "{result.sharedSecret}";
                    };
                    readonly activate: {
                        readonly request: "PUT /2.0/webhooks/{subscription_id}";
                        readonly body: {
                            readonly enabled: true;
                        };
                        readonly create_expect: {
                            readonly "result.enabled": false;
                            readonly "result.status": "NEW_NOT_VERIFIED";
                        };
                        readonly expect: {
                            readonly resultCode: 0;
                            readonly "result.enabled": true;
                            readonly "result.status": "ENABLED";
                        };
                        readonly response_id: "result.id";
                        readonly response_callback_url: "result.callbackUrl";
                        readonly challenge: {
                            readonly header: "Smartsheet-Hook-Challenge";
                            readonly value_field: "challenge";
                            readonly id_field: "webhookId";
                            readonly reply_field: "smartsheetHookResponse";
                        };
                    };
                    readonly unsubscribe: "DELETE /2.0/webhooks/{subscription_id}";
                    readonly unsubscribe_expect: {
                        readonly resultCode: 0;
                    };
                    readonly response_example: {
                        readonly source: "https://developers.smartsheet.com/api/smartsheet/guides/webhooks/launch-a-webhook";
                        readonly request_url: "https://example.com/incoming";
                        readonly request_events: readonly ["*.*"];
                        readonly request: {
                            readonly method: "POST";
                            readonly url: "https://api.smartsheet.com/2.0/webhooks";
                            readonly inputs: {
                                readonly sheet_id: "3285357287499652";
                                readonly name: "Sheet row events";
                            };
                            readonly body: {
                                readonly name: "Sheet row events";
                                readonly callbackUrl: "https://example.com/incoming";
                                readonly scope: "sheet";
                                readonly scopeObjectId: 3285357287499652;
                                readonly events: readonly ["*.*"];
                                readonly version: 1;
                            };
                        };
                        readonly activation: {
                            readonly source: "https://developers.smartsheet.com/api/smartsheet/guides/webhooks/launch-a-webhook";
                            readonly request: {
                                readonly method: "PUT";
                                readonly url: "https://api.smartsheet.com/2.0/webhooks/8444254503626628";
                                readonly body: {
                                    readonly enabled: true;
                                };
                            };
                            readonly body: {
                                readonly resultCode: 0;
                                readonly result: {
                                    readonly id: 8444254503626628;
                                    readonly callbackUrl: "https://example.com/incoming";
                                    readonly enabled: true;
                                    readonly status: "ENABLED";
                                };
                            };
                        };
                        readonly cleanup_request: {
                            readonly method: "DELETE";
                            readonly url: "https://api.smartsheet.com/2.0/webhooks/8444254503626628";
                        };
                        readonly cleanup_response: {
                            readonly source: "https://developers.smartsheet.com/api/smartsheet/openapi/webhooks/deletewebhook";
                            readonly status: 200;
                            readonly body: {
                                readonly resultCode: 0;
                                readonly message: "SUCCESS";
                            };
                        };
                        readonly body: {
                            readonly resultCode: 0;
                            readonly result: {
                                readonly id: 8444254503626628;
                                readonly callbackUrl: "https://example.com/incoming";
                                readonly events: readonly ["*.*"];
                                readonly enabled: false;
                                readonly status: "NEW_NOT_VERIFIED";
                                readonly sharedSecret: "fixture-shared-secret";
                            };
                        };
                    };
                };
                readonly types: readonly [{
                    readonly type: "*.*";
                    readonly summary: "All supported changes on the selected sheet.";
                }, {
                    readonly type: "row.created";
                    readonly summary: "A row was created on the selected sheet.";
                }, {
                    readonly type: "row.updated";
                    readonly summary: "A row was updated on the selected sheet.";
                }, {
                    readonly type: "row.deleted";
                    readonly summary: "A row was deleted from the selected sheet.";
                }];
            };
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth";
                readonly label: "Sign in with Smartsheet, using your own Smartsheet app";
                readonly permissions: "Act as the Smartsheet user who signs in, within the scopes requested: read and change sheet data (READ_SHEETS, WRITE_SHEETS), retrieve org users (READ_USERS) and create, update, delete and list webhooks (ADMIN_WEBHOOKS). Scopes do not override the person's sharing permissions.";
                readonly authorization_url: "https://app.smartsheet.com/b/authorize";
                readonly token_url: "https://api.smartsheet.com/2.0/token";
                readonly scopes: readonly ["READ_SHEETS", "WRITE_SHEETS", "READ_USERS", "ADMIN_WEBHOOKS"];
                readonly refresh: {
                    readonly default_lifetime_seconds: 604799;
                };
                readonly client: {
                    readonly setup: readonly ["Register the Smartsheet account to use at the Developer Tools Registration page and accept the Developer Agreement.", "In Smartsheet, open the Account icon, choose Developer Tools and create a developer profile.", "Choose Create New App and enter the app's details.", "Set the App redirect URL (also called the callback URL) to: {redirect_url}", "Save, then copy the App client ID and App secret into the boxes below."];
                };
            };
            readonly api_token: {
                readonly type: "secret";
                readonly label: "Smartsheet API access token";
                readonly permissions: "Act as the Smartsheet user who owns the token, with everything that user can do. Sent as a bearer token to the Smartsheet API and to its MCP server.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API access token";
                    readonly secret: true;
                    readonly help: "Generate it in Smartsheet as described at https://help.smartsheet.com/articles/2482389-generate-API-key";
                }];
            };
            readonly webhook_secret: {
                readonly type: "secret";
                readonly label: "Webhook shared secret";
                readonly permissions: "Proves a callback came from Smartsheet for one webhook. Grants no access to Smartsheet.";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "Webhook shared secret";
                    readonly secret: true;
                    readonly help: "The sharedSecret returned when the webhook is created.";
                }];
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://www.smartsheet.com", "https://developers.smartsheet.com/"];
            };
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developers.smartsheet.com/api/smartsheet/guides/advanced-topics/oauth", "https://developers.smartsheet.com/api/smartsheet/guides/webhooks/webhook-callbacks"];
            };
            readonly api: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developers.smartsheet.com/api/smartsheet/openapi", "https://developers.smartsheet.com/api/smartsheet/openapi/users/get-current-user.md"];
            };
            readonly events: {
                readonly read: "2026-12-09";
                readonly from: readonly ["https://developers.smartsheet.com/api/smartsheet/guides/webhooks/webhook-verification", "https://developers.smartsheet.com/api/smartsheet/guides/webhooks/webhook-callbacks", "https://developers.smartsheet.com/api/smartsheet/guides/webhooks/launch-a-webhook.md", "https://developers.smartsheet.com/api/smartsheet/openapi/webhooks/createwebhook", "https://developers.smartsheet.com/api/smartsheet/openapi/webhooks/createwebhook.md", "https://developers.smartsheet.com/api/smartsheet/openapi/webhooks/updatewebhook.md", "https://developers.smartsheet.com/api/smartsheet/openapi/webhooks/deletewebhook.md", "https://developers.smartsheet.com/api/smartsheet/webhook-event-types.md", "https://developers.smartsheet.com/_bundle/api/smartsheet/openapi.yaml"];
            };
            readonly mcp: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developers.smartsheet.com/ai-mcp/smartsheet/install-the-smartsheet-mcp-server/manually-configure-the-mcp-server"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "events";
            readonly needs: "webhook.delivery_replay";
            readonly detail: "Managed delivery still needs a signed sheet callback and an observed retry preserving the batch nonce and item identity.";
        }];
    };
};
export default _default;
