export default {
    "format": 1,
    "id": "checkr",
    "name": "Checkr",
    "surfaces": {
        "webhook": {
            "setup": "import"
        }
    },
    "reference": {
        "domain": "checkr.com",
        "categories": [
            "background-checks"
        ],
        "surfaces": {
            "mcp": {
                "url": "https://mcp.checkr.com/customer/",
                "registration": "client_id_document",
                "accepts": [
                    {
                        "credential": "sign_in"
                    }
                ]
            },
            "events": {
                "accepts": [
                    {
                        "credential": "api_key"
                    }
                ],
                "setup": [
                    "In the Checkr Dashboard, open Account Settings, then Developer Settings, and add a webhook URL (up to two are allowed).",
                    "URL: {events_url}",
                    "The URL must be HTTPS and publicly reachable.",
                    "Paste the account's oldest Secret API key into the box below. Checkr has no separate webhook signing secret."
                ],
                "verify": {
                    "type": "hmac_sha256",
                    "encoding": "hex",
                    "header": "X-Checkr-Signature",
                    "header_format": "{signature}",
                    "signed_content": "{body}"
                },
                "examples": [
                    {
                        "name": "Checkr verification repository compact JSON vector",
                        "source": "https://github.com/checkr/webhook-verification-examples/blob/eea406d991bec43d6b77932d68f1825d444cc03e/verify_signature.js#L9-L17",
                        "at": "2026-12-07T00:00:00Z",
                        "secret": "test-secret",
                        "headers": {
                            "X-Checkr-Signature": "b7412f05e981a473b5ecbdb5393afaea02a679db6d7c8e56803512ec4ba98151"
                        },
                        "body": "{\"monday\":\"75F\",\"tuesday\":\"80F\"}",
                        "expected": {
                            "proof": "signature",
                            "event": null,
                            "id": null,
                            "account": null
                        }
                    }
                ],
                "occurred_at": {
                    "value": "{body.created_at}",
                    "unit": "iso"
                },
                "event_type": "{body.type}",
                "event_id": "{body.id}",
                "types": [
                    {
                        "type": "candidate.created",
                        "summary": "Sent for the candidate.created event (candidate)."
                    },
                    {
                        "type": "candidate.id_required",
                        "summary": "Sent for the candidate.id_required event (candidate)."
                    },
                    {
                        "type": "candidate.driver_abstract_required",
                        "summary": "Sent for the candidate.driver_abstract_required event (candidate)."
                    },
                    {
                        "type": "candidate.driver_license_required",
                        "summary": "Sent for the candidate.driver_license_required event (candidate)."
                    },
                    {
                        "type": "candidate.updated",
                        "summary": "Sent for the candidate.updated event (candidate)."
                    },
                    {
                        "type": "candidate.pre_adverse_action",
                        "summary": "Sent for the candidate.pre_adverse_action event (candidate)."
                    },
                    {
                        "type": "candidate.post_adverse_action",
                        "summary": "Sent for the candidate.post_adverse_action event (candidate)."
                    },
                    {
                        "type": "invitation.created",
                        "summary": "Sent for the invitation.created event (invitation)."
                    },
                    {
                        "type": "invitation.completed",
                        "summary": "Sent for the invitation.completed event (invitation)."
                    },
                    {
                        "type": "invitation.expired",
                        "summary": "Sent for the invitation.expired event (invitation)."
                    },
                    {
                        "type": "invitation.deleted",
                        "summary": "Sent for the invitation.deleted event (invitation)."
                    },
                    {
                        "type": "verification.created",
                        "summary": "Sent for the verification.created event (verification)."
                    },
                    {
                        "type": "verification.completed",
                        "summary": "Sent for the verification.completed event (verification)."
                    },
                    {
                        "type": "verification.processed",
                        "summary": "Sent for a verification; for automatic verifications it may arrive before or after verification.completed."
                    },
                    {
                        "type": "report.created",
                        "summary": "Sent for the report.created event (report)."
                    },
                    {
                        "type": "report.updated",
                        "summary": "Sent for the report.updated event (report)."
                    },
                    {
                        "type": "report.canceled",
                        "summary": "Sent for the report.canceled event (report)."
                    },
                    {
                        "type": "report.upgraded",
                        "summary": "Sent for the report.upgraded event (report)."
                    },
                    {
                        "type": "report.completed",
                        "summary": "Sent for the report.completed event (report)."
                    },
                    {
                        "type": "report.suspended",
                        "summary": "Sent for the report.suspended event (report)."
                    },
                    {
                        "type": "report.resumed",
                        "summary": "Sent for the report.resumed event (report)."
                    },
                    {
                        "type": "report.paused",
                        "summary": "Sent for Enterprise Progressive reports awaiting a review decision."
                    },
                    {
                        "type": "report.disputed",
                        "summary": "Sent for the report.disputed event (report)."
                    },
                    {
                        "type": "report.dispute_completed",
                        "summary": "Sent when a report dispute completes; the payload includes a dispute_summary with unresolved_disputes and a disputes array."
                    },
                    {
                        "type": "report.pre_adverse_action",
                        "summary": "Sent for the report.pre_adverse_action event (report)."
                    },
                    {
                        "type": "report.post_adverse_action",
                        "summary": "Sent for the report.post_adverse_action event (report)."
                    },
                    {
                        "type": "report.engaged",
                        "summary": "Sent for the report.engaged event (report)."
                    },
                    {
                        "type": "adverse_action.created",
                        "summary": "Sent for the adverse_action.created event (adverse action)."
                    },
                    {
                        "type": "adverse_action.completed",
                        "summary": "Sent for the adverse_action.completed event (adverse action)."
                    },
                    {
                        "type": "adverse_action.paused",
                        "summary": "Sent for the adverse_action.paused event (adverse action)."
                    },
                    {
                        "type": "adverse_action.resumed",
                        "summary": "Sent for the adverse_action.resumed event (adverse action)."
                    },
                    {
                        "type": "adverse_action.canceled",
                        "summary": "Sent for the adverse_action.canceled event (adverse action)."
                    },
                    {
                        "type": "adverse_action.notice_not_delivered",
                        "summary": "Sent for the adverse_action.notice_not_delivered event (adverse action)."
                    },
                    {
                        "type": "package.created",
                        "summary": "Sent for the package.created event (package)."
                    },
                    {
                        "type": "package.updated",
                        "summary": "Sent for the package.updated event (package)."
                    },
                    {
                        "type": "package.deleted",
                        "summary": "Sent for the package.deleted event (package)."
                    },
                    {
                        "type": "continuous_check.subscription_error",
                        "summary": "Sent for the continuous_check.subscription_error event (continuous check)."
                    },
                    {
                        "type": "continuous_check.confirmation_required",
                        "summary": "Sent for the continuous_check.confirmation_required event (continuous check)."
                    },
                    {
                        "type": "form_i9_v2.created",
                        "summary": "Sent for the form_i9_v2.created event (form i9 v2)."
                    },
                    {
                        "type": "form_i9_v2.updated",
                        "summary": "Sent for the form_i9_v2.updated event (form i9 v2)."
                    },
                    {
                        "type": "form_i9_v2.completed",
                        "summary": "Sent for the form_i9_v2.completed event (form i9 v2)."
                    }
                ]
            }
        },
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with Checkr",
                "permissions": "What the signed-in person can see through the Customer MCP server: report and candidate details with full SSN, date of birth, address and record-level detail redacted.",
                "discover": "https://mcp.checkr.com/customer/"
            },
            "api_key": {
                "type": "secret",
                "label": "Secret API key",
                "permissions": "Proves a webhook came from Checkr. Checkr signs webhooks with the account's oldest Secret API key, and the same key has full API access, so keep it private.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Oldest Secret API key",
                        "secret": true,
                        "help": "Created in the Checkr Dashboard under Account Settings, Developer Settings. Checkr signs webhooks with the oldest Secret key, so do not delete it."
                    }
                ]
            }
        },
        "sources": {
            "brand": {
                "read": "2026-11-29",
                "from": [
                    "https://checkr.com",
                    "https://checkr.com/brand",
                    "https://docs.checkr.com/workforce.md"
                ]
            },
            "mcp": {
                "read": "2026-11-29",
                "from": [
                    "https://docs.checkr.com/mcp/customer/introduction"
                ]
            },
            "credentials": {
                "read": "2026-11-29",
                "from": [
                    "https://docs.checkr.com/apis/webhooks",
                    "https://docs.checkr.com/get-started/prerequisites"
                ]
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.checkr.com/apis/webhooks",
                    "https://docs.checkr.com/apis/openapi/webhooks",
                    "https://github.com/checkr/webhook-verification-examples/blob/eea406d991bec43d6b77932d68f1825d444cc03e/verify_signature.js"
                ]
            }
        }
    }
};
