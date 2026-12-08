declare const _default: {
    readonly format: 1;
    readonly id: "hibob";
    readonly name: "HiBob";
    readonly surfaces: {
        readonly webhook: {
            readonly setup: "import";
        };
    };
    readonly reference: {
        readonly domain: "hibob.com";
        readonly categories: readonly ["hr"];
        readonly settings: readonly [{
            readonly id: "list_name";
            readonly label: "Company list internal name";
            readonly pattern: "^[A-Za-z0-9][A-Za-z0-9_-]{0,127}$";
            readonly placeholder: "department";
            readonly help: "Use the internal list name from the employee field metadata.";
        }];
        readonly credentials: {
            readonly service_user: {
                readonly type: "secret";
                readonly label: "Bob service user ID and token";
                readonly permissions: "Reading company field and list metadata has no additional permission requirement. Other data is limited to the service user’s permission group.";
                readonly two_secrets: {
                    readonly fields: readonly ["user_id", "token"];
                    readonly reason: "Basic authentication sends the service user ID and token as a colon-delimited pair.";
                    readonly join: "basic_pair";
                };
                readonly fields: readonly [{
                    readonly id: "user_id";
                    readonly label: "Service user ID";
                    readonly secret: true;
                }, {
                    readonly id: "token";
                    readonly label: "Service user token";
                    readonly secret: true;
                }];
            };
            readonly signing_secret: {
                readonly type: "secret";
                readonly label: "Bob webhook signing token";
                readonly permissions: "Verifies Bob webhook notifications.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Signing token";
                    readonly secret: true;
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://api.hibob.com/v1";
                readonly accepts: readonly [{
                    readonly credential: "service_user";
                    readonly send: {
                        readonly basic: {
                            readonly username: "{user_id}";
                            readonly password: "{token}";
                        };
                    };
                }];
                readonly check: {
                    readonly request: "GET /company/named-lists/{list_name}?includeArchived=false";
                };
                readonly actions: readonly [{
                    readonly name: "get_company_list";
                    readonly request: "GET /company/named-lists/{list_name}?includeArchived=false";
                    readonly summary: "Read active values and their IDs from the selected company list.";
                }];
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "signing_secret";
                }];
                readonly by_hand: true;
                readonly setup: readonly ["Configure a v2 webhook in Bob and copy its signing token.", "Bob sends a setup ping and expects an HTTP 200 response before sending events."];
                readonly verify: {
                    readonly type: "hmac_sha512";
                    readonly encoding: "base64";
                    readonly header: "Bob-Signature";
                    readonly header_format: "{signature}";
                    readonly signed_content: "{body}";
                };
                readonly event_type: "{body.type}";
                readonly event_account: "{body.companyId}";
                readonly field_formats: {
                    readonly account: "positive_int64";
                };
                readonly occurred_at: {
                    readonly value: "{body.triggeredAt}";
                    readonly unit: "iso";
                };
                readonly types: readonly [{
                    readonly type: "employee.created";
                    readonly summary: "An employee was created in Bob.";
                }];
                readonly examples: readonly [{
                    readonly name: "V2 employee event signed with the documented Node HMAC";
                    readonly source: "https://apidocs.hibob.com/reference/getting-started-webhooks";
                    readonly at: "2026-12-08T00:00:00Z";
                    readonly secret: "fixture-bob-webhook-secret";
                    readonly headers: {
                        readonly "Bob-Signature": "+Jj5Bo94R3CnmsBHRlUydYxJMxwySq1wiLX9Mp8CDj1uX6HovIDzO5LH/icOLml/rSX3WPL5Sysv/m7mFeQ3pA==";
                    };
                    readonly body: "{\"companyId\":637323,\"type\":\"employee.created\",\"triggeredBy\":\"system\",\"triggeredAt\":\"2026-12-08T00:00:00Z\",\"version\":\"v2\",\"data\":{\"employeeId\":\"fixture-employee\"}}";
                    readonly expected: {
                        readonly proof: "signature";
                        readonly event: "employee.created";
                        readonly id: null;
                        readonly account: "637323";
                    };
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://apidocs.hibob.com/reference/get_company-named-lists-listname", "https://apidocs.hibob.com/reference/metadata", "https://apidocs.hibob.com/docs/fields-metadata"];
            };
            readonly credentials: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://apidocs.hibob.com/reference/authorization", "https://apidocs.hibob.com/docs/api-service-users"];
                readonly quote: "The authentication method must be basic access authentication.";
            };
            readonly events: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://apidocs.hibob.com/reference/getting-started-webhooks", "https://apidocs.hibob.com/reference/post_webhook_employee-created"];
                readonly quote: "The algorithm used for creating the signature is HMAC SHA512.";
            };
            readonly mcp: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://apidocs.hibob.com/docs/hibob-mcp-connector"];
                readonly quote: "https://mcp.hibob.com/mcp/public";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.hibob_owner_list";
            readonly detail: "Verify a named list with a minimally scoped service user. The operation schema shows name and items, while the metadata walkthrough shows a keyed list with values.";
        }, {
            readonly surface: "events";
            readonly needs: "events.hibob_replay_and_ping";
            readonly detail: "Confirm a trusted event key across retries and the initial ping lifecycle before enabling managed routing. Retry can last three days.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.hibob_admin_enablement";
            readonly detail: "Verify company enablement and employee OAuth under an allowed MCP client with a Bob administrator.";
        }];
    };
};
export default _default;
