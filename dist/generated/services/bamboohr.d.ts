declare const _default: {
    readonly format: 1;
    readonly id: "bamboohr";
    readonly name: "BambooHR";
    readonly reference: {
        readonly domain: "bamboohr.com";
        readonly categories: readonly ["hr"];
        readonly surfaces: {
            readonly mcp: {
                readonly url: "https://{subdomain}.bamboohr.com/api/mcp";
                readonly accepts: readonly [{
                    readonly credential: "mcp_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
            };
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://{subdomain}.bamboohr.com";
                readonly headers: {
                    readonly Accept: "application/json";
                };
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly basic: {
                            readonly username: "{key}";
                            readonly password: "x";
                        };
                    };
                }];
                readonly check: {
                    readonly request: "GET /api/v1/employees/directory";
                };
                readonly actions: readonly [{
                    readonly name: "get_employees_directory";
                    readonly request: "GET /api/v1/employees/directory";
                    readonly summary: "Get the company directory: a fields list (id, type, name) and the employees, each keyed by field id. Optional query onlyCurrent (default true); false includes future-dated hires.";
                }, {
                    readonly name: "create_webhook";
                    readonly request: "POST /api/v1/webhooks";
                    readonly summary: "Create a webhook. Body: name, url (https) and format (json or form-encoded) are required; monitorFields (field names, required unless events is given without employee.updated), postFields, includeCompanyDomain and events (employee.created, employee.updated, employee.deleted, employee_with_fields.created, employee_with_fields.updated, employee_with_fields.deleted, company.updated, company.deleted, company-integrations.updated; the employee_with_fields and employee kinds cannot be mixed). The answer holds the privateKey, shown only once.";
                    readonly input: {
                        readonly name: {
                            readonly type: "string";
                            readonly required: true;
                            readonly description: "A name for the webhook.";
                        };
                        readonly url: {
                            readonly type: "string";
                            readonly required: true;
                            readonly description: "The https address the webhook delivers to.";
                        };
                        readonly format: {
                            readonly type: "string";
                            readonly required: true;
                            readonly description: "The format of the deliveries.";
                            readonly enum: readonly ["json", "form-encoded"];
                        };
                        readonly monitorFields: {
                            readonly type: "array";
                            readonly description: "The field names to watch; required unless events is given without employee.updated.";
                        };
                        readonly events: {
                            readonly type: "array";
                            readonly description: "The events to deliver; the employee_with_fields and employee kinds cannot be mixed.";
                        };
                    };
                }, {
                    readonly name: "delete_webhook";
                    readonly request: "DELETE /api/v1/webhooks/{id}";
                    readonly summary: "Delete a webhook by its id. Only the credentials that created it can delete it.";
                    readonly input: {};
                }];
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "webhook_key";
                }];
                readonly requires: "A webhook sent to an HTTPS address, either created by an administrator in Account Settings or through the API.";
                readonly setup: readonly ["In BambooHR, open Account Settings and then Webhooks, and add a webhook.", "Choose Event-Based, which BambooHR recommends over Field-Based, and choose JSON.", "Enter this as the address to send to: {events_url}", "Copy the private key BambooHR generates into the box below.", "For employee.updated, choose the fields to monitor in the webhook configuration."];
                readonly subscribe: {
                    readonly credential: "api_key";
                    readonly request: "POST /api/v1/webhooks";
                    readonly event_types: readonly ["employee.created", "employee.deleted"];
                    readonly require_events: true;
                    readonly inputs: readonly [{
                        readonly id: "name";
                        readonly label: "Webhook name";
                    }];
                    readonly body: {
                        readonly name: "{name}";
                        readonly url: "{events_url}";
                        readonly format: "json";
                        readonly events: "{types}";
                    };
                    readonly id: "{id}";
                    readonly response_callback_url: "url";
                    readonly secret: {
                        readonly from_response: "{privateKey}";
                    };
                    readonly unsubscribe: "DELETE /api/v1/webhooks/{subscription_id}";
                    readonly response_example: {
                        readonly source: "https://documentation.bamboohr.com/docs/permissioned-webhooks";
                        readonly request_url: "https://example.com/webhooks";
                        readonly request_events: readonly ["employee.created", "employee.deleted"];
                        readonly request: {
                            readonly method: "POST";
                            readonly url: "https://fixture-company.bamboohr.com/api/v1/webhooks";
                            readonly settings: {
                                readonly subdomain: "fixture-company";
                            };
                            readonly inputs: {
                                readonly name: "Employee lifecycle";
                            };
                            readonly body: {
                                readonly name: "Employee lifecycle";
                                readonly url: "https://example.com/webhooks";
                                readonly format: "json";
                                readonly events: readonly ["employee.created", "employee.deleted"];
                            };
                        };
                        readonly body: {
                            readonly id: "123";
                            readonly url: "https://example.com/webhooks";
                            readonly privateKey: "fixture-signing-key";
                        };
                        readonly cleanup_request: {
                            readonly method: "DELETE";
                            readonly url: "https://fixture-company.bamboohr.com/api/v1/webhooks/123";
                        };
                    };
                };
                readonly verify: {
                    readonly type: "hmac_sha256";
                    readonly encoding: "hex";
                    readonly header: "X-BambooHR-Signature";
                    readonly header_format: "{signature}";
                    readonly signed_content: "{body}{header.X-BambooHR-Timestamp}";
                };
                readonly event_type: "{body.type}";
                readonly types: readonly [{
                    readonly type: "employee.created";
                    readonly summary: "An employee record is created.";
                }, {
                    readonly type: "employee.updated";
                    readonly summary: "One of the monitored fields on an employee record changes.";
                }, {
                    readonly type: "employee.deleted";
                    readonly summary: "An employee record is deleted.";
                }];
            };
        };
        readonly settings: readonly [{
            readonly id: "subdomain";
            readonly label: "BambooHR company domain";
            readonly placeholder: "mycompany";
            readonly help: "The text before .bamboohr.com in your company's BambooHR address. If the address is https://mycompany.bamboohr.com, enter mycompany.";
            readonly pattern: "^[A-Za-z0-9-]+$";
        }];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "BambooHR API key";
                readonly permissions: "Everything the key's owner can do through the BambooHR API: the API key identifies that user to the API, and BambooHR says the user must be enabled and have the required permissions.";
                readonly fields: readonly [{
                    readonly id: "key";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "Generated from the user context menu under API Keys, an option shown only to users with sufficient permissions.";
                }];
            };
            readonly mcp_token: {
                readonly type: "secret";
                readonly label: "BambooHR access token for the MCP server";
                readonly permissions: "What the token's scopes and its user's own permissions allow on the MCP server. BambooHR says the server cannot grant access a user does not already have.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Access token";
                    readonly secret: true;
                    readonly help: "A token sent as a bearer token. BambooHR says such a token expires after an hour, so paste a fresh one when it stops working.";
                }];
            };
            readonly webhook_key: {
                readonly type: "secret";
                readonly label: "Webhook private key";
                readonly permissions: "Proves a delivery came from BambooHR for your webhook. Grants no access to BambooHR.";
                readonly fields: readonly [{
                    readonly id: "key";
                    readonly label: "Private key";
                    readonly secret: true;
                    readonly help: "For a webhook made in Account Settings, the key generated there. For one made through the API, the privateKey in the answer that creates it, shown only once.";
                }];
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://www.bamboohr.com/", "https://documentation.bamboohr.com/docs/getting-started"];
            };
            readonly settings: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://documentation.bamboohr.com/docs/getting-started"];
            };
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://documentation.bamboohr.com/docs/getting-started", "https://documentation.bamboohr.com/docs/mcp-server", "https://documentation.bamboohr.com/docs/permissioned-webhooks"];
            };
            readonly mcp: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://documentation.bamboohr.com/docs/mcp-server"];
            };
            readonly api: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://documentation.bamboohr.com/docs/api-details", "https://documentation.bamboohr.com/reference/get-employees-directory.md", "https://documentation.bamboohr.com/reference/create-webhook.md", "https://documentation.bamboohr.com/reference/delete-webhook.md"];
            };
            readonly events: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://documentation.bamboohr.com/docs/webhooks", "https://documentation.bamboohr.com/docs/event-based-webhooks", "https://documentation.bamboohr.com/docs/global-webhooks.md", "https://documentation.bamboohr.com/reference/create-webhook.md", "https://documentation.bamboohr.com/reference/delete-webhook.md", "https://documentation.bamboohr.com/reference/list-monitor-fields.md", "https://documentation.bamboohr.com/docs/event-based-webhooks.md"];
            };
        };
    };
};
export default _default;
