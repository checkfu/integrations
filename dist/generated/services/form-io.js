export default {
    "format": 1,
    "id": "form-io",
    "name": "Form.io",
    "reference": {
        "domain": "form.io",
        "categories": [
            "forms",
            "databases"
        ],
        "settings": [
            {
                "id": "host",
                "label": "Form.io project hostname",
                "placeholder": "tenant.form.io",
                "help": "Enter the hostname of the project when it has its own HTTPS hostname. Use the project URL from the Form.io dashboard.",
                "host": {
                    "owner_named": true
                }
            }
        ],
        "credentials": {
            "user_session": {
                "type": "secret",
                "label": "Form.io user session JWT",
                "permissions": "The session acts with the Form.io user's project roles. The form read is limited to a single form definition visible to that user.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Session JWT",
                        "secret": true,
                        "help": "Use the token issued by your own project login. Form.io invalidates the session when you log out."
                    }
                ]
            },
            "project_api_key": {
                "type": "secret",
                "label": "Form.io project API key",
                "permissions": "Form.io's official agent tooling supports a long-lived project key as a distinct API credential.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Project API key",
                        "secret": true
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://{host}",
                "url": "https://help.form.io/dev/authentication-and-authorization",
                "accepts": [
                    {
                        "credential": "user_session",
                        "send": {
                            "header": "x-jwt-token",
                            "value": "{token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /current",
                    "account": "{_id}"
                },
                "actions": [
                    {
                        "name": "get_form",
                        "request": "GET /form/{id}",
                        "summary": "Read one form definition by ID from the selected project.",
                        "input": {
                            "id": {
                                "type": "string",
                                "in": "path",
                                "required": true,
                                "description": "Form.io ID of the form definition."
                            }
                        }
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://help.form.io/dev/authentication-and-authorization",
                    "https://raw.githubusercontent.com/formio/ai/main/packages/mcp-server/src/auth-header.ts"
                ],
                "quote": "return { 'x-jwt-token': config.jwt };"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://raw.githubusercontent.com/formio/formio/master/src/authentication/index.js",
                    "https://github.com/formio/formio.js/wiki/Form-JSON-Schema",
                    "https://examples.form.io/example"
                ]
            },
            "project": {
                "read": "2026-12-07",
                "from": [
                    "https://form.io/json-forms/",
                    "https://github.com/formio/ai"
                ],
                "quote": "Your Project Live Endpoint is a URL"
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://help.form.io/form-building/actions/webhook-actions",
                    "https://raw.githubusercontent.com/formio/formio/master/src/actions/WebhookAction.js"
                ],
                "quote": "If you are using Basic Access Authentication for the webhook request"
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://form.io/features/mcp-server/",
                    "https://form.io/uag/",
                    "https://github.com/formio/ai"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.formio_project_key_and_path_deployment",
                "detail": "The official client sends long-lived project keys as x-token. It checks user JWTs through /current separately. A project-key identity check, path-mounted project configuration, and live owner credential checks remain unverified."
            },
            {
                "surface": "mcp",
                "needs": "mcp.formio_deployment_endpoint",
                "detail": "Form.io documents self-hosted Universal Agent Gateway and the local @formio/mcp coding toolset. A first-party hosted HTTP endpoint and owner deployment connection remain unverified."
            },
            {
                "surface": "events",
                "needs": "events.formio_webhook_action_proof",
                "detail": "The form action sends submission payloads to a configured receiver and supports outbound Basic authentication. A vendor-signed delivery specimen and automatic activation remain unqualified."
            }
        ]
    }
};
