export default {
    "format": 1,
    "id": "ashby",
    "name": "Ashby",
    "surfaces": {
        "webhook": {
            "setup": "import"
        }
    },
    "reference": {
        "domain": "ashbyhq.com",
        "categories": [
            "recruiting"
        ],
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://api.ashbyhq.com",
                "headers": {
                    "Ashby-Version": "2026-01-01"
                },
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "basic": {
                                "username": "{key}",
                                "password": ""
                            }
                        }
                    }
                ],
                "check": {
                    "request": "POST /apiKey.info",
                    "account": "{results.title}"
                },
                "actions": [
                    {
                        "name": "api_key_info",
                        "request": "POST /apiKey.info",
                        "summary": "Return details about the API key that made the request (title, creation time, scopes).",
                        "input": {}
                    },
                    {
                        "name": "create_webhook",
                        "request": "POST /webhook.create",
                        "summary": "Create a webhook setting from webhookType, requestUrl and secretToken (all required). Needs the apiKeysWrite permission.",
                        "input": {
                            "webhookType": {
                                "type": "string",
                                "required": true,
                                "description": "The type of webhook to create",
                                "enum": [
                                    "applicationSubmit",
                                    "applicationUpdate",
                                    "candidateHire",
                                    "candidateStageChange",
                                    "candidateDelete",
                                    "candidateMerge",
                                    "candidateRecentEmailMessagesUpdated",
                                    "interviewPlanTransition",
                                    "interviewScheduleCreate",
                                    "interviewScheduleUpdate",
                                    "jobCreate",
                                    "jobUpdate",
                                    "jobPostingUpdate",
                                    "jobPostingDelete",
                                    "jobPostingPublish",
                                    "jobPostingUnpublish",
                                    "openingCreate",
                                    "openingDelete",
                                    "openingUpdate",
                                    "offerCreate",
                                    "offerUpdate",
                                    "offerDelete",
                                    "pushToHRIS",
                                    "surveySubmit",
                                    "takeHomeAssignmentAssigned",
                                    "takeHomeAssignmentCancelled",
                                    "takeHomeAssignmentCompleted",
                                    "takeHomeAssignmentSubmitted",
                                    "signatureRequestUpdate"
                                ]
                            },
                            "requestUrl": {
                                "type": "string",
                                "required": true,
                                "description": "The URL the webhook will send requests to"
                            },
                            "secretToken": {
                                "type": "string",
                                "required": true,
                                "description": "The secret token used to sign the webhook request."
                            }
                        }
                    },
                    {
                        "name": "delete_webhook",
                        "request": "POST /webhook.delete",
                        "summary": "Delete a webhook setting by its webhookId. Needs the apiKeysWrite permission.",
                        "input": {
                            "webhookId": {
                                "type": "string",
                                "required": true,
                                "description": "The id of the webhook setting to delete"
                            }
                        }
                    }
                ]
            },
            "events": {
                "accepts": [
                    {
                        "credential": "webhook_secret"
                    }
                ],
                "setup": [
                    "In Ashby, go to Admin, Integrations, Webhooks and click New.",
                    "Set the request URL to {events_url} and choose the webhook event type from the dropdown.",
                    "Enter a secret token and paste the same value into the box below. Create one webhook for each event type you want.",
                    "Ashby sends a ping when a webhook is created or edited. If the address does not answer, or answers with an error code above 400, the webhook is created but disabled; fix the address, check the enabled box and click Update."
                ],
                "subscribe": {
                    "credential": "api_key",
                    "api_headers": [
                        "Ashby-Version"
                    ],
                    "request": "POST /webhook.create",
                    "require_events": true,
                    "types_as": "single",
                    "body": {
                        "webhookType": "{types}",
                        "requestUrl": "{events_url}",
                        "secretToken": "{secret}"
                    },
                    "id": "{results.id}",
                    "expect": {
                        "success": true,
                        "results.enabled": true
                    },
                    "response_callback_url": "results.requestUrl",
                    "response_events": "results.webhookType",
                    "response_events_format": "single",
                    "secret": {
                        "generate": true
                    },
                    "unsubscribe": "POST /webhook.delete",
                    "unsubscribe_body": {
                        "webhookId": "{subscription_id}"
                    },
                    "unsubscribe_response_id": "results.webhookId",
                    "unsubscribe_expect": {
                        "success": true
                    },
                    "response_example": {
                        "source": "https://developers.ashbyhq.com/reference/webhookcreate-1",
                        "request_url": "https://example.com/webhooks",
                        "request_events": [
                            "applicationSubmit"
                        ],
                        "request": {
                            "method": "POST",
                            "url": "https://api.ashbyhq.com/webhook.create",
                            "headers": {
                                "Ashby-Version": "2026-01-01"
                            },
                            "secret": "fixture-signing-token",
                            "body": {
                                "webhookType": "applicationSubmit",
                                "requestUrl": "https://example.com/webhooks",
                                "secretToken": "fixture-signing-token"
                            }
                        },
                        "body": {
                            "success": true,
                            "results": {
                                "id": "e9ed20fd-d45f-4aad-8a00-a19bfba0083e",
                                "enabled": true,
                                "requestUrl": "https://example.com/webhooks",
                                "webhookType": "applicationSubmit",
                                "secretToken": "fixture-signing-token"
                            }
                        },
                        "cleanup_request": {
                            "method": "POST",
                            "url": "https://api.ashbyhq.com/webhook.delete",
                            "headers": {
                                "Ashby-Version": "2026-01-01"
                            },
                            "body": {
                                "webhookId": "e9ed20fd-d45f-4aad-8a00-a19bfba0083e"
                            }
                        },
                        "cleanup_response": {
                            "source": "https://developers.ashbyhq.com/reference/webhookdelete-1",
                            "status": 200,
                            "body": {
                                "success": true,
                                "results": {
                                    "webhookId": "e9ed20fd-d45f-4aad-8a00-a19bfba0083e"
                                }
                            }
                        }
                    }
                },
                "verify": {
                    "type": "hmac_sha256",
                    "encoding": "hex",
                    "header": "Ashby-Signature",
                    "header_format": "sha256={signature}",
                    "signed_content": "{body}"
                },
                "handshake": {
                    "when": {
                        "method": "POST",
                        "values": {
                            "{body.action}": "ping"
                        }
                    },
                    "verify": true,
                    "respond": {
                        "status": 200
                    }
                },
                "event_type": "{body.action}",
                "event_id": "{body.webhookActionId}",
                "field_formats": {
                    "id": "uuid"
                },
                "examples": [
                    {
                        "name": "Documented HMAC recipe with a synthetic event",
                        "source": "https://developers.ashbyhq.com/docs/authenticating-webhooks",
                        "at": "2026-12-09T00:00:00Z",
                        "secret": "fixture-rpc-hook-signing-key",
                        "headers": {
                            "Ashby-Signature": "sha256=6ad112137023e0b73d85209764fed5f87528f7cf454c12c56a2495437b4a7106"
                        },
                        "body": "{\"webhookActionId\":\"75395d87-4044-4dc4-bc29-0cec185e5f06\",\"action\":\"candidateStageChange\",\"data\":{}}",
                        "expected": {
                            "proof": "signature",
                            "event": "candidateStageChange",
                            "id": "75395d87-4044-4dc4-bc29-0cec185e5f06",
                            "account": null
                        }
                    }
                ],
                "ignore_types": [
                    "ping"
                ],
                "types": [
                    {
                        "type": "applicationSubmit",
                        "summary": "A candidate submits an application or is manually added to Ashby, but not for bulk imports or integration syncs."
                    },
                    {
                        "type": "applicationUpdate",
                        "summary": "There is an update to an application."
                    },
                    {
                        "type": "candidateHire",
                        "summary": "A candidate is hired (including candidates that are hired on confidential jobs)."
                    },
                    {
                        "type": "candidateStageChange",
                        "summary": "A candidate changes stages in an application."
                    },
                    {
                        "type": "candidateDelete",
                        "summary": "A candidate is deleted."
                    },
                    {
                        "type": "candidateMerge",
                        "summary": "A candidate is merged."
                    },
                    {
                        "type": "candidateRecentEmailMessagesUpdated",
                        "summary": "A candidate's recent email messages may have changed."
                    },
                    {
                        "type": "interviewPlanTransition",
                        "summary": "A job's interview plan is switched to a different plan."
                    },
                    {
                        "type": "interviewScheduleCreate",
                        "summary": "An interview schedule is created."
                    },
                    {
                        "type": "interviewScheduleUpdate",
                        "summary": "An interview schedule is updated, including when interviews within a schedule are booked, changed, or canceled."
                    },
                    {
                        "type": "jobCreate",
                        "summary": "A job is created."
                    },
                    {
                        "type": "jobUpdate",
                        "summary": "A job is updated. Also sent for interviewPlanTransition."
                    },
                    {
                        "type": "jobPostingUpdate",
                        "summary": "A job posting is updated."
                    },
                    {
                        "type": "jobPostingPublish",
                        "summary": "A job posting is published. Also sends jobPostingUpdate."
                    },
                    {
                        "type": "jobPostingUnpublish",
                        "summary": "A job posting is unpublished."
                    },
                    {
                        "type": "jobPostingDelete",
                        "summary": "A job posting is deleted."
                    },
                    {
                        "type": "openingCreate",
                        "summary": "An opening is created."
                    },
                    {
                        "type": "openingUpdate",
                        "summary": "An opening is updated."
                    },
                    {
                        "type": "openingDelete",
                        "summary": "An opening is deleted."
                    },
                    {
                        "type": "offerCreate",
                        "summary": "A new offer process is created for a candidate."
                    },
                    {
                        "type": "offerUpdate",
                        "summary": "An offer is updated."
                    },
                    {
                        "type": "offerDelete",
                        "summary": "An offer process is deleted."
                    },
                    {
                        "type": "pushToHRIS",
                        "summary": "A candidate is pushed to an HRIS system."
                    },
                    {
                        "type": "surveySubmit",
                        "summary": "A candidate submits a non-anonymous survey; not sent for anonymous survey submissions."
                    },
                    {
                        "type": "signatureRequestUpdate",
                        "summary": "Requests for e-signatures are sent, cancelled, completed, or deleted."
                    },
                    {
                        "type": "takeHomeAssignmentAssigned",
                        "summary": "A candidate's take-home assignment enters Waiting On Submission."
                    },
                    {
                        "type": "takeHomeAssignmentCancelled",
                        "summary": "A candidate's take-home assignment is cancelled."
                    },
                    {
                        "type": "takeHomeAssignmentCompleted",
                        "summary": "A candidate's take-home assignment is completed."
                    },
                    {
                        "type": "takeHomeAssignmentSubmitted",
                        "summary": "A candidate submits their take-home assignment and it enters Waiting On Feedback."
                    }
                ]
            }
        },
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Ashby API key",
                "permissions": "Reads and changes the Ashby account's data through the API, limited to the permissions given to that key; creating or deleting webhooks needs the apiKeysWrite permission.",
                "fields": [
                    {
                        "id": "key",
                        "label": "API key",
                        "secret": true,
                        "help": "An Ashby Admin manages API keys, and the permissions of existing keys, in the Ashby web app at https://app.ashbyhq.com/admin/api/credentials."
                    }
                ]
            },
            "webhook_secret": {
                "type": "secret",
                "label": "Webhook secret token",
                "permissions": "Proves an event came from the Ashby webhook it was set up on. Grants no access to Ashby.",
                "fields": [
                    {
                        "id": "secret",
                        "label": "Secret token",
                        "secret": true,
                        "help": "The secret token entered when the webhook was created in Ashby. Ashby recommends one, though it is optional."
                    }
                ]
            }
        },
        "sources": {
            "brand": {
                "read": "2026-11-29",
                "from": [
                    "https://www.ashbyhq.com",
                    "https://developers.ashbyhq.com/llms.txt",
                    "https://www.ashbyhq.com/pricing",
                    "https://status.ashbyhq.com/",
                    "https://www.ashbyhq.com/support",
                    "https://www.ashbyhq.com/product-updates"
                ]
            },
            "credentials": {
                "read": "2026-11-29",
                "from": [
                    "https://developers.ashbyhq.com/reference/authentication",
                    "https://developers.ashbyhq.com/docs/authenticating-webhooks"
                ]
            },
            "api": {
                "read": "2026-11-29",
                "from": [
                    "https://developers.ashbyhq.com/reference/authentication",
                    "https://developers.ashbyhq.com/reference/apikeyinfo",
                    "https://developers.ashbyhq.com/reference/versioning",
                    "https://developers.ashbyhq.com/reference/webhookcreate-1",
                    "https://developers.ashbyhq.com/reference/webhookdelete-1"
                ]
            },
            "events": {
                "read": "2026-11-29",
                "from": [
                    "https://developers.ashbyhq.com/docs/setting-up-webhooks.md",
                    "https://developers.ashbyhq.com/docs/authenticating-webhooks",
                    "https://developers.ashbyhq.com/docs/common-payload-data",
                    "https://developers.ashbyhq.com/docs/retries.md",
                    "https://developers.ashbyhq.com/reference/versioning",
                    "https://developers.ashbyhq.com/reference/webhookcreate-1",
                    "https://developers.ashbyhq.com/reference/webhookcreate-1.md",
                    "https://developers.ashbyhq.com/reference/webhookdelete-1",
                    "https://developers.ashbyhq.com/reference/webhookdelete-1.md",
                    "https://developers.ashbyhq.com/reference/pingwebhook",
                    "https://developers.ashbyhq.com/reference/applicationsubmitwebhook",
                    "https://developers.ashbyhq.com/reference/applicationupdatewebhook",
                    "https://developers.ashbyhq.com/reference/candidatehirewebhook",
                    "https://developers.ashbyhq.com/reference/candidatestagechangewebhook",
                    "https://developers.ashbyhq.com/reference/candidatedeletewebhook",
                    "https://developers.ashbyhq.com/reference/candidatemergewebhook",
                    "https://developers.ashbyhq.com/reference/candidaterecentemailmessagesupdatedwebhook",
                    "https://developers.ashbyhq.com/reference/interviewplantransitionwebhook",
                    "https://developers.ashbyhq.com/reference/interviewschedulecreatewebhook",
                    "https://developers.ashbyhq.com/reference/interviewscheduleupdatewebhook",
                    "https://developers.ashbyhq.com/reference/jobcreatewebhook",
                    "https://developers.ashbyhq.com/reference/jobupdatewebhook",
                    "https://developers.ashbyhq.com/reference/jobpostingupdatewebhook",
                    "https://developers.ashbyhq.com/reference/jobpostingpublishwebhook",
                    "https://developers.ashbyhq.com/reference/jobpostingunpublishwebhook",
                    "https://developers.ashbyhq.com/reference/jobpostingdeletewebhook",
                    "https://developers.ashbyhq.com/reference/openingcreatewebhook",
                    "https://developers.ashbyhq.com/reference/openingupdatewebhook",
                    "https://developers.ashbyhq.com/reference/openingdeletewebhook",
                    "https://developers.ashbyhq.com/reference/offercreatewebhook",
                    "https://developers.ashbyhq.com/reference/offerupdatewebhook",
                    "https://developers.ashbyhq.com/reference/offerdeletewebhook",
                    "https://developers.ashbyhq.com/reference/pushtohriswebhook",
                    "https://developers.ashbyhq.com/reference/surveysubmitwebhook",
                    "https://developers.ashbyhq.com/reference/signaturerequestupdatewebhook",
                    "https://developers.ashbyhq.com/reference/takehomeassignmentassignedwebhook",
                    "https://developers.ashbyhq.com/reference/takehomeassignmentcancelledwebhook",
                    "https://developers.ashbyhq.com/reference/takehomeassignmentcompletedwebhook",
                    "https://developers.ashbyhq.com/reference/takehomeassignmentsubmittedwebhook"
                ]
            }
        }
    }
};
