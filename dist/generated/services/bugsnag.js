export default {
    "format": 1,
    "id": "bugsnag",
    "name": "BugSnag",
    "reference": {
        "domain": "bugsnag.com",
        "categories": [
            "monitoring"
        ],
        "settings": [
            {
                "id": "api_host",
                "label": "BugSnag Cloud API host",
                "placeholder": "api.bugsnag.com",
                "default": "api.bugsnag.com",
                "pattern": "^api\\.bugsnag\\.(?:com|smartbear\\.com)$",
                "help": "Use api.bugsnag.com for the BugSnag dashboard or api.bugsnag.smartbear.com for the SmartBear dashboard."
            },
            {
                "id": "organization_id",
                "label": "BugSnag organization ID",
                "placeholder": "000000000000000000000000",
                "pattern": "^[A-Za-z0-9_-]{1,64}$",
                "help": "Use the organization ID from the Data Access API."
            }
        ],
        "credentials": {
            "personal_token": {
                "type": "secret",
                "label": "BugSnag personal auth token",
                "permissions": "BugSnag applies the token owner's role and access rights. These calls check access to an organization and list event field metadata for one accessible project.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Personal auth token",
                        "secret": true,
                        "help": "Generate a token in My account, Personal auth tokens."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://developer.smartbear.com/bugsnag/docs/data-access",
                "base_url": "https://{api_host}",
                "accepts": [
                    {
                        "credential": "personal_token",
                        "send": {
                            "header": "Authorization",
                            "value": "token {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /organizations/{organization_id}",
                    "account": "{id}",
                    "response_fields": [
                        "id"
                    ]
                },
                "actions": [
                    {
                        "name": "list_project_event_field_metadata",
                        "request": "GET /projects/{project_id}/event_fields?per_page=10",
                        "summary": "Read the first page of up to ten event field definitions for a project.",
                        "input": {
                            "project_id": {
                                "type": "string",
                                "description": "ID of the BugSnag project accessible to the token owner.",
                                "required": true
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
                    "https://developer.smartbear.com/bugsnag/docs/data-access-authentication",
                    "https://docs.bugsnag.com/security/overview/"
                ],
                "quote": "Personal Auth Tokens can be generated in the My account"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://developer.smartbear.com/bugsnag/docs/data-access-base-server-url",
                    "https://github.com/bugsnag/bugsnag-api-ruby/blob/master/lib/bugsnag/api/client/organizations.rb",
                    "https://github.com/bugsnag/bugsnag-api-ruby/blob/master/lib/bugsnag/api/client/eventfields.rb"
                ],
                "quote": "View an Organization"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.bugsnag_owner_organization_receipt",
                "detail": "The Data Access and SDK sources describe the hosted token and reads. An authenticated organization check and project event field read remain unverified. Self-hosted API domains require a separate definition."
            }
        ]
    }
};
