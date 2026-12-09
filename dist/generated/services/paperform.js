export default {
    "format": 1,
    "id": "paperform",
    "name": "Paperform",
    "reference": {
        "domain": "paperform.com",
        "categories": [
            "forms"
        ],
        "settings": [
            {
                "id": "region",
                "label": "Paperform API region",
                "help": "Select your Paperform region. Australia and Europe are secondary Enterprise regions.",
                "choices": [
                    {
                        "value": "global",
                        "label": "Global",
                        "hosts": {
                            "api": "api.paperform.co"
                        },
                        "surfaces": [
                            "api"
                        ]
                    },
                    {
                        "value": "au",
                        "label": "Australia (Enterprise)",
                        "hosts": {
                            "api": "api.au.paperform.co"
                        },
                        "surfaces": [
                            "api"
                        ]
                    },
                    {
                        "value": "eu",
                        "label": "Europe (Enterprise)",
                        "hosts": {
                            "api": "api.eu.paperform.co"
                        },
                        "surfaces": [
                            "api"
                        ]
                    }
                ]
            }
        ],
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Paperform API access token",
                "permissions": "The read uses the Standard API, available on Pro, Business, Enterprise, and legacy Agency plans. Results are limited to forms accessible to the authorized user. The key can also access submissions and other operations granted to the user and plan. Paperform's REST authentication guide describes no form-metadata-only key scope.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API access token",
                        "secret": true,
                        "help": "Generate an API key under Account settings, Sign-in and security, Access tokens."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://paperform.readme.io/reference/listforms",
                "base_url": "https://{region.api}/v1",
                "headers": {
                    "Accept": "application/json"
                },
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /forms?limit=1&skip=0",
                    "expect": {
                        "status": "ok",
                        "limit": 1,
                        "skip": 0
                    },
                    "response_fields": [
                        "results.forms",
                        "total",
                        "has_more"
                    ]
                },
                "actions": [
                    {
                        "name": "list_first_form",
                        "request": "GET /forms?limit=1&skip=0",
                        "response_media_type": "application/json",
                        "summary": "Read metadata for at most one form accessible to the key owner. The receipt can include ID, title, description, slugs, space ID, links, live status, tags, timestamps, account time zone, aggregate submission count, and pagination."
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-08",
                "from": [
                    "https://paperform.readme.io/reference/getting-started-1.md",
                    "https://paperform.com/help/articles/whats-the-difference-between-account-settings-and-team-settings/",
                    "https://paperform.com/help/articles/paperform-api/",
                    "https://paperform.co/pricing/"
                ],
                "quote": "\"Authorization\": \"Bearer"
            },
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://paperform.readme.io/reference/listforms",
                    "https://paperform.readme.io/openapi/628f104209e221006e6c52fc",
                    "https://paperform.co/help/articles/how-do-i-use-the-stepper-http-request-step/"
                ],
                "quote": "This endpoint returns a list of forms that are accessible by the authorized user."
            },
            "events": {
                "read": "2026-12-08",
                "from": [
                    "https://paperform.com/help/articles/how-to-use-webhooks/",
                    "https://paperform.readme.io/reference/createformwebhook",
                    "https://paperform.readme.io/reference/deleteformwebhook"
                ],
                "quote": "Paperform webhooks support custom headers."
            },
            "mcp": {
                "read": "2026-12-08",
                "from": [
                    "https://paperform.com/help/articles/how-do-i-use-paperforms-mcp/",
                    "https://paperform.com/mcp/",
                    "https://api.paperform.app/.well-known/oauth-protected-resource",
                    "https://api.paperform.app/.well-known/oauth-authorization-server"
                ],
                "quote": "https://api.paperform.app/mcp"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.paperform_owner_key",
                "detail": "The documented one-item list returned HTTP 401 with status error, error_type authentication, and message Could not authenticate without a key at all three regional hosts. The successful schema has status ok, results.forms, and pagination. An empty form list is a valid result, and form IDs identify resources. The check reports no account ID. An authorized success with an owner key remains pending. The broad vendor OpenAPI includes submissions and mutations. The named read exposes one page of form metadata without submission records or answers."
            },
            {
                "surface": "events",
                "needs": "events.paperform_unsigned_submission_delivery",
                "detail": "The form editor sends submission and partial_submission events with answer values and supports manually configured static headers. A shared header token does not authenticate the body or establish a trusted event ID. The Business API documents form-scoped webhook creation and ID-based deletion. Its create schema takes the URL and triggers and has no header or signing key input. A first-party signed-delivery protocol and a qualified registration remain unverified."
            },
            {
                "surface": "mcp",
                "needs": "mcp.paperform_forms_only_grant",
                "detail": "Public Streamable HTTP initialization returned 401 with matching protected-resource and issuer metadata. The OAuth issuer advertises client ID metadata documents, dynamic registration, S256 and public-client authentication method none. The scope list includes classic:forms:read and also authorizes submission reads, exports, and mutations under separate grants. Setup remains pending confirmation of a forms-metadata-only grant. The current discovered connector description cannot restrict requested scopes. No client registration, owner consent, or tool access was tested."
            }
        ]
    }
};
