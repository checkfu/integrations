declare const _default: {
    readonly format: 1;
    readonly id: "form-io";
    readonly name: "Form.io";
    readonly reference: {
        readonly domain: "form.io";
        readonly categories: readonly ["forms", "databases"];
        readonly settings: readonly [{
            readonly id: "host";
            readonly label: "Form.io project hostname";
            readonly placeholder: "tenant.form.io";
            readonly help: "Enter the hostname of the project when it has its own HTTPS hostname. Use the project URL from the Form.io dashboard.";
            readonly host: {
                readonly owner_named: true;
            };
        }];
        readonly credentials: {
            readonly user_session: {
                readonly type: "secret";
                readonly label: "Form.io user session JWT";
                readonly permissions: "The session acts with the Form.io user's project roles. The form read is limited to a single form definition visible to that user.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Session JWT";
                    readonly secret: true;
                    readonly help: "Use the token issued by your own project login. Form.io invalidates the session when you log out.";
                }];
            };
            readonly project_api_key: {
                readonly type: "secret";
                readonly label: "Form.io project API key";
                readonly permissions: "Form.io's official agent tooling supports a long-lived project key as a distinct API credential.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Project API key";
                    readonly secret: true;
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://{host}";
                readonly url: "https://help.form.io/dev/authentication-and-authorization";
                readonly accepts: readonly [{
                    readonly credential: "user_session";
                    readonly send: {
                        readonly header: "x-jwt-token";
                        readonly value: "{token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /current";
                    readonly account: "{_id}";
                };
                readonly actions: readonly [{
                    readonly name: "get_form";
                    readonly request: "GET /form/{id}";
                    readonly summary: "Read one form definition by ID from the selected project.";
                    readonly input: {
                        readonly id: {
                            readonly type: "string";
                            readonly in: "path";
                            readonly required: true;
                            readonly description: "Form.io ID of the form definition.";
                        };
                    };
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://help.form.io/dev/authentication-and-authorization", "https://raw.githubusercontent.com/formio/ai/main/packages/mcp-server/src/auth-header.ts"];
                readonly quote: "return { 'x-jwt-token': config.jwt };";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://raw.githubusercontent.com/formio/formio/master/src/authentication/index.js", "https://github.com/formio/formio.js/wiki/Form-JSON-Schema", "https://examples.form.io/example"];
            };
            readonly project: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://form.io/json-forms/", "https://github.com/formio/ai"];
                readonly quote: "Your Project Live Endpoint is a URL";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://help.form.io/form-building/actions/webhook-actions", "https://raw.githubusercontent.com/formio/formio/master/src/actions/WebhookAction.js"];
                readonly quote: "If you are using Basic Access Authentication for the webhook request";
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://form.io/features/mcp-server/", "https://form.io/uag/", "https://github.com/formio/ai"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.formio_project_key_and_path_deployment";
            readonly detail: "The official client sends long-lived project keys as x-token. It checks user JWTs through /current separately. A project-key identity check, path-mounted project configuration, and live owner credential checks remain unverified.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.formio_deployment_endpoint";
            readonly detail: "Form.io documents self-hosted Universal Agent Gateway and the local @formio/mcp coding toolset. A first-party hosted HTTP endpoint and owner deployment connection remain unverified.";
        }, {
            readonly surface: "events";
            readonly needs: "events.formio_webhook_action_proof";
            readonly detail: "The form action sends submission payloads to a configured receiver and supports outbound Basic authentication. A vendor-signed delivery specimen and automatic activation remain unqualified.";
        }];
    };
};
export default _default;
