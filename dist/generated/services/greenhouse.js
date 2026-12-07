export default {
    "format": 1,
    "id": "greenhouse",
    "name": "Greenhouse",
    "reference": {
        "domain": "greenhouse.io",
        "categories": [
            "recruiting"
        ],
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://harvest.greenhouse.io",
                "accepts": [
                    {
                        "credential": "harvest"
                    }
                ],
                "check": {
                    "request": "GET /v3/users"
                },
                "actions": [
                    {
                        "name": "list_users",
                        "request": "GET /v3/users",
                        "summary": "List users. Optional query: per_page (1 to 500, default 100), ids, created_at, updated_at, deactivated, primary_email, office_ids, department_ids, fields, show_service_accounts. Next page: pass the cursor from the previous response's header as cursor, with no other parameters."
                    },
                    {
                        "name": "list_jobs",
                        "request": "GET /v3/jobs",
                        "summary": "List jobs. Optional query: per_page (1 to 500, default 100), ids, status (open, draft, closed), created_at, updated_at, opened_at, closed_at, requisition_id, department_id, office_id, confidential, fields. Next page: pass the cursor from the previous response's header as cursor, with no other parameters."
                    },
                    {
                        "name": "list_candidates",
                        "request": "GET /v3/candidates",
                        "summary": "List candidates. Optional query: per_page (1 to 500, default 100), ids, email, tag, created_at, updated_at, last_activity_at, private, custom_field_option_id, fields. Next page: pass the cursor from the previous response's header as cursor, with no other parameters."
                    }
                ]
            },
            "events": {
                "accepts": [
                    {
                        "credential": "webhook_secret"
                    }
                ],
                "by_hand": true,
                "setup": [
                    "In Greenhouse, create a webhook and give it a name, which is only a label.",
                    "Set the endpoint URL to {events_url}. It must be a valid HTTPS URL. Greenhouse pings it when you save, and if the ping fails the webhook is created disabled and must be enabled by hand.",
                    "Enter a secret key, which Greenhouse uses to generate the signature, and paste the same value into the box below.",
                    "Choose the events you want sent, then save."
                ],
                "verify": {
                    "type": "hmac_sha256",
                    "encoding": "hex",
                    "header": "Signature",
                    "header_format": "sha256 {signature}",
                    "signed_content": "{body}"
                },
                "event_type": "{body.action}",
                "event_id": "{header.Greenhouse-Event-ID}",
                "types": [
                    {
                        "type": "new_candidate_application",
                        "summary": "Application created."
                    },
                    {
                        "type": "delete_application",
                        "summary": "Application deleted."
                    },
                    {
                        "type": "application_updated",
                        "summary": "Application updated."
                    },
                    {
                        "type": "offer_created",
                        "summary": "Offer created."
                    },
                    {
                        "type": "offer_approved",
                        "summary": "Offer approved."
                    },
                    {
                        "type": "offer_updated",
                        "summary": "Offer updated."
                    },
                    {
                        "type": "offer_deleted",
                        "summary": "Offer deleted."
                    },
                    {
                        "type": "new_prospect_application",
                        "summary": "Prospect created."
                    },
                    {
                        "type": "delete_candidate",
                        "summary": "Candidate deleted."
                    },
                    {
                        "type": "hire_candidate",
                        "summary": "Candidate hired."
                    },
                    {
                        "type": "merge_candidate",
                        "summary": "A candidate or prospect is merged into another record."
                    },
                    {
                        "type": "candidate_stage_change",
                        "summary": "A candidate's application moves to a different stage."
                    },
                    {
                        "type": "unhire_candidate",
                        "summary": "The Unhire button is clicked on a hired candidate."
                    },
                    {
                        "type": "reject_candidate",
                        "summary": "A candidate or prospect is rejected for a position."
                    },
                    {
                        "type": "unreject_candidate",
                        "summary": "A candidate or prospect is unrejected."
                    },
                    {
                        "type": "update_candidate",
                        "summary": "A standard or custom candidate field changes."
                    },
                    {
                        "type": "candidate_anonymized",
                        "summary": "A candidate receives an anonymize event."
                    },
                    {
                        "type": "interview_deleted",
                        "summary": "A scheduled interview is cancelled or deleted directly."
                    },
                    {
                        "type": "scorecard_deleted",
                        "summary": "Individual scorecards are destroyed."
                    },
                    {
                        "type": "job_created",
                        "summary": "A job is created from scratch or copied."
                    },
                    {
                        "type": "job_updated",
                        "summary": "Certain job fields or custom fields change."
                    },
                    {
                        "type": "job_deleted",
                        "summary": "A closed job is deleted from the Job Dashboard."
                    },
                    {
                        "type": "job_approved",
                        "summary": "The final approval arrives in a job's approval flow."
                    },
                    {
                        "type": "job_post_created",
                        "summary": "A job post or prospect post is created."
                    },
                    {
                        "type": "job_post_updated",
                        "summary": "A post is edited or its live status is toggled."
                    },
                    {
                        "type": "job_post_deleted",
                        "summary": "A non-live post is deleted."
                    },
                    {
                        "type": "job_interview_stage_deleted",
                        "summary": "An interview stage is removed from a job."
                    },
                    {
                        "type": "department_deleted",
                        "summary": "A department is removed from the Organization screen."
                    },
                    {
                        "type": "office_deleted",
                        "summary": "An office is removed from the Organization screen."
                    }
                ]
            }
        },
        "credentials": {
            "harvest": {
                "type": "client_credentials",
                "label": "Harvest v3 Client ID and Client Secret",
                "permissions": "Acts as the integration service user of the Greenhouse account (no person signs in), with the scopes set on the credentials in Greenhouse: it can call the Harvest v3 API operations those scopes allow, which can include reading candidates, jobs and users.",
                "token_url": "https://auth.greenhouse.io/token",
                "scopes": [],
                "client_auth": "client_secret_basic",
                "client": {
                    "setup": [
                        "In Greenhouse, create Harvest V3 (OAuth) credentials for a custom integration, which gives a Client ID and a Client Secret.",
                        "In Greenhouse, set the scopes the credentials may use, such as the list scopes for users, jobs and candidates.",
                        "Enter the Client ID and Client Secret below."
                    ]
                }
            },
            "webhook_secret": {
                "type": "secret",
                "label": "Greenhouse webhook secret key",
                "permissions": "Proves an event came from a webhook you set up in Greenhouse. Grants no access to Greenhouse.",
                "fields": [
                    {
                        "id": "secret",
                        "label": "Secret key",
                        "secret": true,
                        "help": "The secret key you typed when you created the webhook in Greenhouse. Greenhouse signs every delivery with it."
                    }
                ]
            }
        },
        "sources": {
            "brand": {
                "read": "2026-11-29",
                "from": [
                    "https://developers.greenhouse.io/",
                    "https://www.greenhouse.com/",
                    "https://www.greenhouse.com/pricing",
                    "https://support.greenhouse.io/hc/en-us",
                    "https://brand.greenhouse.com/",
                    "https://brand.greenhouse.com/trademark-guidelines"
                ]
            },
            "credentials": {
                "read": "2026-11-29",
                "from": [
                    "https://docs.greenhouse.io/webhooks.html",
                    "https://harvestdocs.greenhouse.io/docs/authentication.md"
                ]
            },
            "events": {
                "read": "2026-11-29",
                "from": [
                    "https://docs.greenhouse.io/webhooks.html"
                ]
            },
            "api": {
                "read": "2026-11-29",
                "from": [
                    "https://harvestdocs.greenhouse.io/docs/authentication.md",
                    "https://harvestdocs.greenhouse.io/llms.txt",
                    "https://harvestdocs.greenhouse.io/reference/get_v3-users.md",
                    "https://harvestdocs.greenhouse.io/reference/get_v3-jobs.md",
                    "https://harvestdocs.greenhouse.io/reference/get_v3-candidates.md",
                    "https://docs.greenhouse.io/harvest.html"
                ]
            }
        }
    }
};
