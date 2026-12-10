export const subscriptions = {
    "agentmail": {
        "base": "https://{region.api}/v0",
        "settings": [
            {
                "id": "region",
                "label": "AgentMail API region",
                "help": "Choose the region that issued your API key. AgentMail offers the EU region on its Enterprise plan. Use https://api.agentmail.eu/v0 with an EU key.",
                "default": "us",
                "choices": [
                    {
                        "value": "us",
                        "label": "United States",
                        "hosts": {
                            "api": "api.agentmail.to"
                        },
                        "surfaces": [
                            "api"
                        ]
                    },
                    {
                        "value": "eu",
                        "label": "European Union",
                        "hosts": {
                            "api": "api.agentmail.eu"
                        },
                        "surfaces": [
                            "api"
                        ]
                    }
                ]
            }
        ],
        "types": [
            {
                "type": "message.received"
            },
            {
                "type": "message.sent"
            },
            {
                "type": "message.delivered"
            },
            {
                "type": "message.bounced"
            },
            {
                "type": "message.complained"
            },
            {
                "type": "message.rejected"
            },
            {
                "type": "message.opened"
            },
            {
                "type": "domain.verified"
            }
        ],
        "subscribe": {
            "credential": "api_key",
            "request": "POST /webhooks",
            "require_events": true,
            "body": {
                "url": "{events_url}",
                "event_types": "{types}"
            },
            "secret": {
                "from_response": "{secret}"
            },
            "expect": {
                "enabled": true
            },
            "id": "{webhook_id}",
            "unsubscribe": "DELETE /webhooks/{subscription_id}"
        },
        "send": {
            "header": "Authorization",
            "value": "Bearer {token}"
        }
    },
    "airtable": {
        "base": "https://api.airtable.com",
        "types": [
            {
                "type": "changes"
            }
        ],
        "subscribe": {
            "credential": "token",
            "request": "POST /v0/bases/{baseId}/webhooks",
            "inputs": [
                {
                    "id": "baseId",
                    "label": "Base ID"
                }
            ],
            "body": {
                "notificationUrl": "{events_url}",
                "specification": {
                    "options": {
                        "filters": {
                            "dataTypes": [
                                "tableData"
                            ]
                        }
                    }
                }
            },
            "secret": {
                "from_response": "{macSecretBase64}"
            },
            "id": "{id}",
            "unsubscribe": "DELETE /v0/bases/{baseId}/webhooks/{subscription_id}",
            "lasts_seconds": 604800,
            "expires_at": "{expirationTime}",
            "renew": {
                "request": "POST /v0/bases/{baseId}/webhooks/{subscription_id}/refresh"
            }
        },
        "send": {
            "header": "Authorization",
            "value": "Bearer {token}"
        }
    },
    "ashby": {
        "base": "https://api.ashbyhq.com",
        "types": [
            {
                "type": "applicationSubmit"
            },
            {
                "type": "applicationUpdate"
            },
            {
                "type": "candidateHire"
            },
            {
                "type": "candidateStageChange"
            },
            {
                "type": "candidateDelete"
            },
            {
                "type": "candidateMerge"
            },
            {
                "type": "candidateRecentEmailMessagesUpdated"
            },
            {
                "type": "interviewPlanTransition"
            },
            {
                "type": "interviewScheduleCreate"
            },
            {
                "type": "interviewScheduleUpdate"
            },
            {
                "type": "jobCreate"
            },
            {
                "type": "jobUpdate"
            },
            {
                "type": "jobPostingUpdate"
            },
            {
                "type": "jobPostingPublish"
            },
            {
                "type": "jobPostingUnpublish"
            },
            {
                "type": "jobPostingDelete"
            },
            {
                "type": "openingCreate"
            },
            {
                "type": "openingUpdate"
            },
            {
                "type": "openingDelete"
            },
            {
                "type": "offerCreate"
            },
            {
                "type": "offerUpdate"
            },
            {
                "type": "offerDelete"
            },
            {
                "type": "pushToHRIS"
            },
            {
                "type": "surveySubmit"
            },
            {
                "type": "signatureRequestUpdate"
            },
            {
                "type": "takeHomeAssignmentAssigned"
            },
            {
                "type": "takeHomeAssignmentCancelled"
            },
            {
                "type": "takeHomeAssignmentCompleted"
            },
            {
                "type": "takeHomeAssignmentSubmitted"
            }
        ],
        "subscribe": {
            "credential": "api_key",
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
            }
        },
        "provisioningAcknowledgement": true,
        "send": {
            "basic": {
                "username": "{key}",
                "password": ""
            }
        },
        "headers": {
            "ashby-version": "2026-01-01"
        }
    },
    "attio": {
        "base": "https://api.attio.com",
        "types": [
            {
                "type": "activity.created"
            },
            {
                "type": "activity.updated"
            },
            {
                "type": "activity.deleted"
            },
            {
                "type": "activity-attribute.created"
            },
            {
                "type": "activity-attribute.updated"
            },
            {
                "type": "activity-record.created"
            },
            {
                "type": "activity-record.deleted"
            },
            {
                "type": "call-recording.created"
            },
            {
                "type": "comment.created"
            },
            {
                "type": "comment.resolved"
            },
            {
                "type": "comment.unresolved"
            },
            {
                "type": "comment.deleted"
            },
            {
                "type": "list.created"
            },
            {
                "type": "list.updated"
            },
            {
                "type": "list.deleted"
            },
            {
                "type": "list-attribute.created"
            },
            {
                "type": "list-attribute.updated"
            },
            {
                "type": "list-entry.created"
            },
            {
                "type": "list-entry.updated"
            },
            {
                "type": "list-entry.deleted"
            },
            {
                "type": "object-attribute.created"
            },
            {
                "type": "object-attribute.updated"
            },
            {
                "type": "note.created"
            },
            {
                "type": "note.updated"
            },
            {
                "type": "note.deleted"
            },
            {
                "type": "note-content.updated"
            },
            {
                "type": "record.created"
            },
            {
                "type": "record.merged"
            },
            {
                "type": "record.updated"
            },
            {
                "type": "record.deleted"
            },
            {
                "type": "task.created"
            },
            {
                "type": "task.updated"
            },
            {
                "type": "task.deleted"
            },
            {
                "type": "workspace-member.created"
            }
        ],
        "subscribe": {
            "credential": "api_key",
            "request": "POST /v2/webhooks",
            "require_events": true,
            "types_as": {
                "item_field": "event_type"
            },
            "body": {
                "data": {
                    "target_url": "{events_url}",
                    "subscriptions": "{types}"
                }
            },
            "secret": {
                "from_response": "{data.secret}"
            },
            "id": "{data.id.webhook_id}",
            "unsubscribe": "DELETE /v2/webhooks/{subscription_id}",
            "expect": {
                "data.status": "active"
            },
            "response_callback_url": "data.target_url",
            "response_events": "data.subscriptions",
            "response_events_format": {
                "item_field": "event_type"
            }
        },
        "send": {
            "header": "Authorization",
            "value": "Bearer {token}"
        }
    },
    "bamboohr": {
        "base": "https://{subdomain}.bamboohr.com",
        "settings": [
            {
                "id": "subdomain",
                "label": "BambooHR company domain",
                "placeholder": "mycompany",
                "help": "The text before .bamboohr.com in your company's BambooHR address. If the address is https://mycompany.bamboohr.com, enter mycompany.",
                "pattern": "^[A-Za-z0-9-]+$"
            }
        ],
        "types": [
            {
                "type": "employee.created"
            },
            {
                "type": "employee.deleted"
            }
        ],
        "subscribe": {
            "credential": "api_key",
            "request": "POST /api/v1/webhooks",
            "require_events": true,
            "inputs": [
                {
                    "id": "name",
                    "label": "Webhook name"
                }
            ],
            "body": {
                "name": "{name}",
                "url": "{events_url}",
                "format": "json",
                "events": "{types}"
            },
            "id": "{id}",
            "response_callback_url": "url",
            "secret": {
                "from_response": "{privateKey}"
            },
            "unsubscribe": "DELETE /api/v1/webhooks/{subscription_id}"
        },
        "send": {
            "basic": {
                "username": "{key}",
                "password": "x"
            }
        }
    },
    "bitbucket": {
        "base": "https://api.bitbucket.org",
        "types": [
            {
                "type": "repo:push"
            },
            {
                "type": "repo:fork"
            },
            {
                "type": "repo:updated"
            },
            {
                "type": "repo:transfer"
            },
            {
                "type": "repo:commit_comment_created"
            },
            {
                "type": "repo:commit_status_created"
            },
            {
                "type": "repo:commit_status_updated"
            },
            {
                "type": "repo:deleted"
            },
            {
                "type": "issue:created"
            },
            {
                "type": "issue:updated"
            },
            {
                "type": "issue:comment_created"
            },
            {
                "type": "pullrequest:created"
            },
            {
                "type": "pullrequest:updated"
            },
            {
                "type": "pullrequest:changes_request_created"
            },
            {
                "type": "pullrequest:changes_request_removed"
            },
            {
                "type": "pullrequest:approved"
            },
            {
                "type": "pullrequest:unapproved"
            },
            {
                "type": "pullrequest:fulfilled"
            },
            {
                "type": "pullrequest:rejected"
            },
            {
                "type": "pullrequest:comment_created"
            },
            {
                "type": "pullrequest:comment_updated"
            },
            {
                "type": "pullrequest:comment_deleted"
            },
            {
                "type": "pullrequest:comment_resolved"
            },
            {
                "type": "pullrequest:comment_reopened"
            },
            {
                "type": "pipeline:span_created"
            }
        ],
        "subscribe": {
            "credential": "api_token",
            "request": "POST /2.0/repositories/{workspace}/{repo_slug}/hooks",
            "inputs": [
                {
                    "id": "workspace",
                    "label": "Workspace",
                    "help": "The workspace ID (slug), as in bitbucket.org/WORKSPACE/repository."
                },
                {
                    "id": "repo_slug",
                    "label": "Repository slug",
                    "help": "The repository's slug, as in bitbucket.org/workspace/REPOSITORY."
                }
            ],
            "body": {
                "url": "{events_url}",
                "active": true,
                "secret": "{secret}",
                "events": "{types}"
            },
            "secret": {
                "generate": true
            },
            "id": "{uuid}",
            "unsubscribe": "DELETE /2.0/repositories/{workspace}/{repo_slug}/hooks/{subscription_id}",
            "response_callback_url": "url",
            "response_events": "events",
            "expect": {
                "active": true,
                "secret_set": true,
                "subject_type": "repository"
            }
        },
        "send": {
            "header": "Authorization",
            "value": "Bearer {token}"
        }
    },
    "box": {
        "base": "https://api.box.com",
        "types": [
            {
                "type": "COLLABORATION.CREATED"
            },
            {
                "type": "COLLABORATION.ACCEPTED"
            },
            {
                "type": "COLLABORATION.REJECTED"
            },
            {
                "type": "COLLABORATION.REMOVED"
            },
            {
                "type": "COLLABORATION.UPDATED"
            },
            {
                "type": "FILE.UPLOADED"
            },
            {
                "type": "FOLDER.CREATED"
            },
            {
                "type": "FOLDER.RENAMED"
            },
            {
                "type": "FOLDER.DOWNLOADED"
            },
            {
                "type": "FOLDER.RESTORED"
            },
            {
                "type": "FOLDER.DELETED"
            },
            {
                "type": "FOLDER.COPIED"
            },
            {
                "type": "FOLDER.MOVED"
            },
            {
                "type": "FOLDER.TRASHED"
            },
            {
                "type": "DOCGEN_DOCUMENT_GENERATION_FAILED"
            },
            {
                "type": "DOCGEN_DOCUMENT_GENERATION_STARTED"
            },
            {
                "type": "DOCGEN_DOCUMENT_GENERATION_SUCCEEDED"
            },
            {
                "type": "COMMENT.CREATED"
            },
            {
                "type": "COMMENT.UPDATED"
            },
            {
                "type": "COMMENT.DELETED"
            },
            {
                "type": "FILE.PREVIEWED"
            },
            {
                "type": "FILE.DOWNLOADED"
            },
            {
                "type": "FILE.TRASHED"
            },
            {
                "type": "FILE.DELETED"
            },
            {
                "type": "FILE.RESTORED"
            },
            {
                "type": "FILE.COPIED"
            },
            {
                "type": "FILE.MOVED"
            },
            {
                "type": "FILE.LOCKED"
            },
            {
                "type": "FILE.UNLOCKED"
            },
            {
                "type": "FILE.RENAMED"
            },
            {
                "type": "METADATA_INSTANCE.CREATED"
            },
            {
                "type": "METADATA_INSTANCE.UPDATED"
            },
            {
                "type": "METADATA_INSTANCE.DELETED"
            },
            {
                "type": "SHARED_LINK.DELETED"
            },
            {
                "type": "SHARED_LINK.CREATED"
            },
            {
                "type": "SHARED_LINK.UPDATED"
            },
            {
                "type": "TASK_ASSIGNMENT.CREATED"
            },
            {
                "type": "TASK_ASSIGNMENT.UPDATED"
            },
            {
                "type": "SIGN_REQUEST.COMPLETED"
            },
            {
                "type": "SIGN_REQUEST.DECLINED"
            },
            {
                "type": "SIGN_REQUEST.EXPIRED"
            },
            {
                "type": "SIGN_REQUEST.SIGNER_EMAIL_BOUNCED"
            },
            {
                "type": "SIGN_REQUEST.SIGNER_SIGNED"
            },
            {
                "type": "SIGN_REQUEST.SIGNATURE_REQUESTED"
            },
            {
                "type": "SIGN_REQUEST.ERROR_FINALIZING"
            },
            {
                "type": "WEBHOOK.DELETED"
            }
        ],
        "subscribe": {
            "credential": "oauth_app",
            "request": "POST /2.0/webhooks",
            "inputs": [
                {
                    "id": "target_id",
                    "label": "File or folder ID",
                    "pattern": "^[1-9][0-9]*$",
                    "help": "The ID of the file or folder to watch; Box does not allow a webhook on the root folder (ID 0). Webhooks on a folder also cover its sub-folders."
                },
                {
                    "id": "target_type",
                    "label": "Item type",
                    "placeholder": "folder",
                    "pattern": "^(file|folder)$",
                    "help": "Enter file or folder."
                }
            ],
            "body": {
                "target": {
                    "id": "{target_id}",
                    "type": "{target_type}"
                },
                "address": "{events_url}",
                "triggers": "{types}"
            },
            "secret": {
                "held": true
            },
            "id": "{id}",
            "unsubscribe": "DELETE /2.0/webhooks/{subscription_id}",
            "response_callback_url": "address",
            "response_events": "triggers",
            "expect": {
                "type": "webhook"
            }
        }
    },
    "calcom": {
        "base": "https://api.cal.com",
        "types": [
            {
                "type": "BOOKING_CREATED"
            },
            {
                "type": "BOOKING_PAYMENT_INITIATED"
            },
            {
                "type": "BOOKING_PAID"
            },
            {
                "type": "BOOKING_RESCHEDULED"
            },
            {
                "type": "BOOKING_REQUESTED"
            },
            {
                "type": "BOOKING_CANCELLED"
            },
            {
                "type": "BOOKING_REJECTED"
            },
            {
                "type": "BOOKING_SEAT_REJECTED"
            },
            {
                "type": "BOOKING_NO_SHOW_UPDATED"
            },
            {
                "type": "BOOKING_LOCATION_UPDATED"
            },
            {
                "type": "BOOKING_TITLE_UPDATED"
            },
            {
                "type": "BOOKING_REASSIGNED"
            },
            {
                "type": "BOOKING_SEAT_ACCEPTED"
            },
            {
                "type": "FORM_SUBMITTED"
            },
            {
                "type": "MEETING_ENDED"
            },
            {
                "type": "MEETING_STARTED"
            },
            {
                "type": "RECORDING_READY"
            },
            {
                "type": "INSTANT_MEETING"
            },
            {
                "type": "INSTANT_MEETING_ACCEPTED"
            },
            {
                "type": "RECORDING_TRANSCRIPTION_GENERATED"
            },
            {
                "type": "OOO_CREATED"
            },
            {
                "type": "AFTER_HOSTS_CAL_VIDEO_NO_SHOW"
            },
            {
                "type": "AFTER_GUESTS_CAL_VIDEO_NO_SHOW"
            },
            {
                "type": "FORM_SUBMITTED_NO_EVENT"
            },
            {
                "type": "ROUTING_FORM_FALLBACK_HIT"
            },
            {
                "type": "DELEGATION_CREDENTIAL_ERROR"
            },
            {
                "type": "WRONG_ASSIGNMENT_REPORT"
            },
            {
                "type": "DELEGATION_CREDENTIAL_SECRET_ROTATION_FAILED"
            },
            {
                "type": "DELEGATION_CREDENTIAL_ROTATION_REQUIRED"
            },
            {
                "type": "DELEGATION_CREDENTIAL_SECRET_ROTATED"
            },
            {
                "type": "CALENDAR_ENTRY_REJECTED"
            },
            {
                "type": "CAL_EVENT_REGISTRATION_REQUESTED"
            },
            {
                "type": "CAL_EVENT_REGISTRATION_CONFIRMED"
            },
            {
                "type": "CAL_EVENT_REGISTRATION_WAITLISTED"
            },
            {
                "type": "CAL_EVENT_REGISTRATION_DECLINED"
            },
            {
                "type": "CAL_EVENT_REGISTRATION_CANCELLED"
            },
            {
                "type": "SEQUENCE_BOOKING_CREATED"
            }
        ],
        "subscribe": {
            "credential": "api_key",
            "request": "POST /v2/webhooks",
            "body": {
                "active": true,
                "subscriberUrl": "{events_url}",
                "triggers": "{types}",
                "secret": "{secret}"
            },
            "secret": {
                "generate": true
            },
            "id": "{data.id}",
            "unsubscribe": "DELETE /v2/webhooks/{subscription_id}",
            "response_callback_url": "data.subscriberUrl",
            "response_events": "data.triggers",
            "expect": {
                "status": "success",
                "data.active": true
            }
        },
        "send": {
            "header": "Authorization",
            "value": "Bearer {token}"
        }
    },
    "circleci": {
        "base": "https://circleci.com",
        "types": [
            {
                "type": "workflow-completed"
            },
            {
                "type": "job-completed"
            }
        ],
        "subscribe": {
            "credential": "api_token",
            "request": "POST /api/v2/webhook",
            "inputs": [
                {
                    "id": "project_id",
                    "label": "Project ID"
                },
                {
                    "id": "name",
                    "label": "Webhook name"
                }
            ],
            "body": {
                "name": "{name}",
                "events": "{types}",
                "url": "{events_url}",
                "verify-tls": true,
                "signing-secret": "{secret}",
                "scope": {
                    "id": "{project_id}",
                    "type": "project"
                }
            },
            "secret": {
                "generate": true
            },
            "id": "{id}",
            "unsubscribe": "DELETE /api/v2/webhook/{subscription_id}",
            "response_callback_url": "url",
            "response_events": "events"
        },
        "send": {
            "header": "Circle-Token",
            "value": "{token}"
        }
    },
    "clickfunnels": {
        "base": "https://{subdomain}.myclickfunnels.com",
        "settings": [
            {
                "id": "subdomain",
                "label": "ClickFunnels team or workspace subdomain",
                "help": "Enter the subdomain of the team or workspace you use to access the API.",
                "placeholder": "myteam",
                "pattern": "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$"
            },
            {
                "id": "workspace_id",
                "label": "Workspace ID",
                "help": "Enter the numeric ID for the workspace the token can read.",
                "placeholder": "12345",
                "pattern": "^[1-9][0-9]{0,15}$"
            }
        ],
        "types": [
            {
                "type": "survey_workflow_run.completed"
            }
        ],
        "subscribe": {
            "credential": "token",
            "request": "POST /api/v2/workspaces/{workspace_id}/webhooks/outgoing/endpoints",
            "account_input": "workspace_id",
            "require_events": true,
            "inputs": [
                {
                    "id": "workspace_id",
                    "label": "Workspace ID",
                    "pattern": "^[1-9][0-9]{0,15}$"
                },
                {
                    "id": "name",
                    "label": "Webhook name"
                }
            ],
            "body": {
                "webhooks_outgoing_endpoint": {
                    "url": "{events_url}",
                    "name": "{name}",
                    "event_type_ids": "{types}"
                }
            },
            "secret": {
                "from_response": "{webhook_secret}"
            },
            "expect": {
                "api_version": 2
            },
            "id": "{id}",
            "unsubscribe": "DELETE /api/v2/webhooks/outgoing/endpoints/{subscription_id}",
            "response_callback_url": "url",
            "response_events": "event_type_ids"
        },
        "send": {
            "header": "Authorization",
            "value": "Bearer {token}"
        },
        "headers": {
            "user-agent": "integrations-client"
        }
    },
    "clickup": {
        "base": "https://api.clickup.com",
        "types": [
            {
                "type": "taskCreated"
            },
            {
                "type": "taskUpdated"
            },
            {
                "type": "taskDeleted"
            },
            {
                "type": "taskPriorityUpdated"
            },
            {
                "type": "taskStatusUpdated"
            },
            {
                "type": "taskAssigneeUpdated"
            },
            {
                "type": "taskDueDateUpdated"
            },
            {
                "type": "taskTagUpdated"
            },
            {
                "type": "taskMoved"
            },
            {
                "type": "taskCommentPosted"
            },
            {
                "type": "taskCommentUpdated"
            },
            {
                "type": "taskTimeEstimateUpdated"
            },
            {
                "type": "taskTimeTrackedUpdated"
            },
            {
                "type": "listCreated"
            },
            {
                "type": "listUpdated"
            },
            {
                "type": "listDeleted"
            },
            {
                "type": "folderCreated"
            },
            {
                "type": "folderUpdated"
            },
            {
                "type": "folderDeleted"
            },
            {
                "type": "spaceCreated"
            },
            {
                "type": "spaceUpdated"
            },
            {
                "type": "spaceDeleted"
            },
            {
                "type": "goalCreated"
            },
            {
                "type": "goalUpdated"
            },
            {
                "type": "goalDeleted"
            },
            {
                "type": "keyResultCreated"
            },
            {
                "type": "keyResultUpdated"
            },
            {
                "type": "keyResultDeleted"
            }
        ],
        "subscribe": {
            "credential": "token",
            "request": "POST /api/v2/team/{team_id}/webhook",
            "inputs": [
                {
                    "id": "team_id",
                    "label": "Workspace ID",
                    "help": "The Workspace the webhook is made in (a team in the API)."
                }
            ],
            "body": {
                "endpoint": "{events_url}",
                "events": "{types}"
            },
            "secret": {
                "from_response": "{webhook.secret}"
            },
            "id": "{id}",
            "unsubscribe": "DELETE /api/v2/webhook/{subscription_id}",
            "response_callback_url": "webhook.endpoint",
            "response_events": "webhook.events"
        },
        "send": {
            "header": "Authorization",
            "value": "{token}"
        }
    },
    "copper": {
        "base": "https://api.copper.com/developer_api/v1",
        "settings": [
            {
                "id": "user_email",
                "label": "Copper API key owner's email",
                "placeholder": "owner@example.com",
                "pattern": "^[^@\\s]+@[^@\\s]+$",
                "help": "Use the email address of the Copper administrator who generated the API key."
            }
        ],
        "types": [
            {
                "type": "lead.update"
            }
        ],
        "subscribe": {
            "credential": "api_key",
            "request": "POST /webhooks",
            "body": {
                "target": "{events_url}",
                "type": "lead",
                "event": "update",
                "secret": {
                    "secret": "{secret}"
                },
                "custom_field_computed_values": false
            },
            "secret": {
                "generate": true
            },
            "expect": {
                "type": "lead",
                "event": "update"
            },
            "id": "{id}",
            "unsubscribe": "DELETE /webhooks/{subscription_id}",
            "response_callback_url": "target"
        },
        "send": {
            "header": "X-PW-AccessToken",
            "value": "{token}"
        },
        "headers": {
            "content-type": "application/json",
            "x-pw-application": "developer_api",
            "x-pw-useremail": "{user_email}"
        }
    },
    "figma": {
        "base": "https://{version.api}",
        "settings": [
            {
                "id": "version",
                "label": "Version",
                "choices": [
                    {
                        "value": "common",
                        "label": "Figma",
                        "hosts": {
                            "api": "api.figma.com",
                            "mcp": "mcp.figma.com"
                        }
                    },
                    {
                        "value": "government",
                        "label": "Figma for Government",
                        "hosts": {
                            "api": "api.figma-gov.com",
                            "mcp": "mcp.figma-gov.com"
                        }
                    }
                ]
            }
        ],
        "types": [
            {
                "type": "FILE_UPDATE"
            },
            {
                "type": "FILE_DELETE"
            },
            {
                "type": "FILE_VERSION_UPDATE"
            },
            {
                "type": "LIBRARY_PUBLISH"
            },
            {
                "type": "FILE_COMMENT"
            },
            {
                "type": "DEV_MODE_STATUS_UPDATE"
            }
        ],
        "subscribe": {
            "credential": "token",
            "request": "POST /v2/webhooks",
            "types_as": "single",
            "require_events": true,
            "inputs": [
                {
                    "id": "context",
                    "label": "Where the webhook is attached",
                    "help": "One of team, project (Figma's word for a folder) or file.",
                    "placeholder": "team",
                    "pattern": "^(team|project|file)$"
                },
                {
                    "id": "context_id",
                    "label": "Id of that team, folder or file"
                }
            ],
            "secret": {
                "generate": {
                    "max_length": 100
                }
            },
            "body": {
                "context": "{context}",
                "context_id": "{context_id}",
                "endpoint": "{events_url}",
                "event_type": "{types}",
                "passcode": "{secret}",
                "status": "PAUSED"
            },
            "id": "{id}",
            "response_callback_url": "endpoint",
            "response_events": "event_type",
            "response_events_format": "single",
            "activate": {
                "request": "PUT /v2/webhooks/{subscription_id}",
                "body": {
                    "status": "ACTIVE"
                },
                "create_expect": {
                    "status": "PAUSED"
                },
                "expect": {
                    "status": "ACTIVE"
                },
                "response_id": "id",
                "response_callback_url": "endpoint"
            },
            "unsubscribe": "DELETE /v2/webhooks/{subscription_id}",
            "unsubscribe_response_id": "id"
        },
        "send": {
            "header": "X-Figma-Token",
            "value": "{token}"
        }
    },
    "github": {
        "base": "https://api.github.com",
        "types": [
            {
                "type": "branch_protection_configuration"
            },
            {
                "type": "branch_protection_rule"
            },
            {
                "type": "check_run"
            },
            {
                "type": "check_suite"
            },
            {
                "type": "code_scanning_alert"
            },
            {
                "type": "commit_comment"
            },
            {
                "type": "create"
            },
            {
                "type": "custom_property"
            },
            {
                "type": "custom_property_values"
            },
            {
                "type": "delete"
            },
            {
                "type": "dependabot_alert"
            },
            {
                "type": "deploy_key"
            },
            {
                "type": "deployment"
            },
            {
                "type": "deployment_protection_rule"
            },
            {
                "type": "deployment_review"
            },
            {
                "type": "deployment_status"
            },
            {
                "type": "discussion"
            },
            {
                "type": "discussion_comment"
            },
            {
                "type": "fork"
            },
            {
                "type": "github_app_authorization"
            },
            {
                "type": "gollum"
            },
            {
                "type": "installation"
            },
            {
                "type": "installation_repositories"
            },
            {
                "type": "installation_target"
            },
            {
                "type": "issue_comment"
            },
            {
                "type": "issue_dependencies"
            },
            {
                "type": "issue_relates_to"
            },
            {
                "type": "issues"
            },
            {
                "type": "label"
            },
            {
                "type": "marketplace_purchase"
            },
            {
                "type": "member"
            },
            {
                "type": "membership"
            },
            {
                "type": "merge_group"
            },
            {
                "type": "meta"
            },
            {
                "type": "milestone"
            },
            {
                "type": "org_block"
            },
            {
                "type": "organization"
            },
            {
                "type": "package"
            },
            {
                "type": "page_build"
            },
            {
                "type": "personal_access_token_request"
            },
            {
                "type": "project"
            },
            {
                "type": "project_card"
            },
            {
                "type": "project_column"
            },
            {
                "type": "projects_v2"
            },
            {
                "type": "projects_v2_item"
            },
            {
                "type": "projects_v2_status_update"
            },
            {
                "type": "public"
            },
            {
                "type": "pull_request"
            },
            {
                "type": "pull_request_review"
            },
            {
                "type": "pull_request_review_comment"
            },
            {
                "type": "pull_request_review_thread"
            },
            {
                "type": "push"
            },
            {
                "type": "registry_package"
            },
            {
                "type": "release"
            },
            {
                "type": "repository"
            },
            {
                "type": "repository_advisory"
            },
            {
                "type": "repository_dispatch"
            },
            {
                "type": "repository_import"
            },
            {
                "type": "repository_ruleset"
            },
            {
                "type": "repository_vulnerability_alert"
            },
            {
                "type": "secret_scanning_alert"
            },
            {
                "type": "secret_scanning_alert_location"
            },
            {
                "type": "secret_scanning_scan"
            },
            {
                "type": "security_advisory"
            },
            {
                "type": "security_and_analysis"
            },
            {
                "type": "sponsorship"
            },
            {
                "type": "star"
            },
            {
                "type": "status"
            },
            {
                "type": "sub_issues"
            },
            {
                "type": "team"
            },
            {
                "type": "team_add"
            },
            {
                "type": "watch"
            },
            {
                "type": "workflow_dispatch"
            },
            {
                "type": "workflow_job"
            },
            {
                "type": "workflow_run"
            }
        ],
        "subscribe": {
            "credential": "token",
            "request": "POST /repos/{owner}/{repo}/hooks",
            "inputs": [
                {
                    "id": "owner",
                    "label": "Repository owner",
                    "help": "The account that owns the repository, as in github.com/OWNER/repository."
                },
                {
                    "id": "repo",
                    "label": "Repository name",
                    "help": "The repository's name, without .git."
                }
            ],
            "body": {
                "name": "web",
                "active": true,
                "events": "{types}",
                "config": {
                    "url": "{events_url}",
                    "content_type": "json",
                    "secret": "{secret}"
                }
            },
            "secret": {
                "generate": true
            },
            "id": "{id}",
            "unsubscribe": "DELETE /repos/{owner}/{repo}/hooks/{subscription_id}",
            "response_callback_url": "config.url",
            "response_events": "events"
        },
        "send": {
            "header": "Authorization",
            "value": "Bearer {token}"
        }
    },
    "granola": {
        "base": "https://public-api.granola.ai/v1",
        "types": [
            {
                "type": "note.generated"
            },
            {
                "type": "note.edited"
            },
            {
                "type": "note.access_granted"
            }
        ],
        "subscribe": {
            "credential": "api_key",
            "request": "POST /webhook-endpoints",
            "require_events": true,
            "inputs": [
                {
                    "id": "scope",
                    "label": "Granola note scope",
                    "pattern": "^(?:personal|public|workspace)$",
                    "help": "Enter personal or public for a personal API key, or workspace for a workspace key."
                }
            ],
            "body": {
                "url": "{events_url}",
                "scopes": [
                    "{scope}"
                ],
                "events": "{types}"
            },
            "secret": {
                "from_response": "{signing_secret}"
            },
            "id": "{id}",
            "expect": {
                "object": "webhook_endpoint",
                "enabled": true
            },
            "unsubscribe": "DELETE /webhook-endpoints/{subscription_id}"
        },
        "send": {
            "header": "Authorization",
            "value": "Bearer {token}"
        }
    },
    "kit": {
        "base": "https://api.kit.com",
        "types": [
            {
                "type": "subscriber.created"
            },
            {
                "type": "subscriber.activated"
            },
            {
                "type": "tag.created"
            }
        ],
        "subscribe": {
            "credential": "api_key",
            "request": "POST /v4/webhook_endpoints",
            "body": {
                "url": "{events_url}",
                "events": "{types}"
            },
            "secret": {
                "from_response": "{webhook_endpoint.secret}"
            },
            "id": "{webhook_endpoint.id}",
            "unsubscribe": "DELETE /v4/webhook_endpoints/{subscription_id}",
            "response_callback_url": "webhook_endpoint.url",
            "response_events": "webhook_endpoint.events",
            "expect": {
                "webhook_endpoint.status": "active"
            }
        },
        "send": {
            "header": "X-Kit-Api-Key",
            "value": "{key}"
        }
    },
    "launchdarkly": {
        "base": "https://{host}",
        "settings": [
            {
                "id": "host",
                "label": "LaunchDarkly instance",
                "placeholder": "app.launchdarkly.com",
                "help": "The host of your LaunchDarkly instance, which is the base URI of its REST API; app.launchdarkly.com for the commercial instance, app.eu.launchdarkly.com for the EU instance or app.launchdarkly.us for the federal instance. The hosted MCP server is not available on the EU and federal instances.",
                "host": {
                    "suffixes": [
                        "app.launchdarkly.com",
                        "app.eu.launchdarkly.com",
                        "app.launchdarkly.us"
                    ]
                }
            }
        ],
        "subscribe": {
            "credential": "api_token",
            "request": "POST /api/v2/webhooks",
            "body": {
                "url": "{events_url}",
                "sign": true,
                "on": true
            },
            "secret": {
                "from_response": "{secret}"
            },
            "id": "{_id}",
            "unsubscribe": "DELETE /api/v2/webhooks/{subscription_id}",
            "response_callback_url": "url"
        },
        "send": {
            "header": "Authorization",
            "value": "{token}"
        }
    },
    "lemonsqueezy": {
        "base": "https://api.lemonsqueezy.com",
        "types": [
            {
                "type": "order_created"
            },
            {
                "type": "order_refunded"
            },
            {
                "type": "customer_updated"
            },
            {
                "type": "subscription_created"
            },
            {
                "type": "subscription_updated"
            },
            {
                "type": "subscription_cancelled"
            },
            {
                "type": "subscription_resumed"
            },
            {
                "type": "subscription_expired"
            },
            {
                "type": "subscription_paused"
            },
            {
                "type": "subscription_unpaused"
            },
            {
                "type": "subscription_payment_success"
            },
            {
                "type": "subscription_payment_failed"
            },
            {
                "type": "subscription_payment_recovered"
            },
            {
                "type": "subscription_payment_refunded"
            },
            {
                "type": "license_key_created"
            },
            {
                "type": "license_key_updated"
            },
            {
                "type": "affiliate_activated"
            }
        ],
        "subscribe": {
            "credential": "api_key",
            "request": "POST /v1/webhooks",
            "require_events": true,
            "inputs": [
                {
                    "id": "store_id",
                    "label": "Store ID",
                    "help": "The ID of the store the webhook belongs to, as listed by GET /v1/stores."
                }
            ],
            "body": {
                "data": {
                    "type": "webhooks",
                    "attributes": {
                        "url": "{events_url}",
                        "events": "{types}",
                        "secret": "{secret}"
                    },
                    "relationships": {
                        "store": {
                            "data": {
                                "type": "stores",
                                "id": "{store_id}"
                            }
                        }
                    }
                }
            },
            "secret": {
                "generate": {
                    "max_length": 40
                }
            },
            "id": "{data.id}",
            "unsubscribe": "DELETE /v1/webhooks/{subscription_id}",
            "expect": {
                "data.type": "webhooks"
            },
            "response_callback_url": "data.attributes.url",
            "response_events": "data.attributes.events"
        },
        "send": {
            "header": "Authorization",
            "value": "Bearer {token}"
        },
        "headers": {
            "accept": "application/vnd.api+json",
            "content-type": "application/vnd.api+json"
        }
    },
    "linq": {
        "base": "https://api.linqapp.com/api/partner/v3",
        "types": [
            {
                "type": "message.received"
            }
        ],
        "subscribe": {
            "credential": "api_key",
            "request": "POST /webhook-subscriptions",
            "require_events": true,
            "body": {
                "target_url": "{events_url}",
                "subscribed_events": "{types}"
            },
            "secret": {
                "from_response": "{signing_secret}"
            },
            "expect": {
                "is_active": true
            },
            "id": "{id}",
            "unsubscribe": "DELETE /webhook-subscriptions/{subscription_id}",
            "response_callback_url": "target_url",
            "response_events": "subscribed_events"
        },
        "send": {
            "header": "Authorization",
            "value": "Bearer {token}"
        }
    },
    "mailerlite": {
        "base": "https://connect.mailerlite.com",
        "types": [
            {
                "type": "subscriber.created"
            },
            {
                "type": "subscriber.updated"
            },
            {
                "type": "subscriber.bounced"
            }
        ],
        "subscribe": {
            "credential": "api_key",
            "request": "POST /api/webhooks",
            "body": {
                "url": "{events_url}",
                "events": "{types}",
                "enabled": true,
                "batchable": false
            },
            "secret": {
                "from_response": "{data.secret}"
            },
            "id": "{data.id}",
            "unsubscribe": "DELETE /api/webhooks/{subscription_id}",
            "response_callback_url": "data.url",
            "response_events": "data.events",
            "expect": {
                "data.enabled": true
            }
        },
        "send": {
            "header": "Authorization",
            "value": "Bearer {token}"
        }
    },
    "mautic": {
        "base": "https://{host}",
        "settings": [
            {
                "id": "host",
                "label": "Mautic hostname",
                "placeholder": "mautic.example.com",
                "help": "Enter the hostname of your HTTPS Mautic site with the REST API enabled at /api.",
                "host": {
                    "owner_named": true
                }
            }
        ],
        "types": [
            {
                "type": "mautic.lead_post_save_new"
            },
            {
                "type": "mautic.lead_post_save_update"
            }
        ],
        "subscribe": {
            "credential": "access_token",
            "request": "POST /api/hooks/new",
            "inputs": [
                {
                    "id": "name",
                    "label": "Webhook name"
                }
            ],
            "body": {
                "name": "{name}",
                "webhookUrl": "{events_url}",
                "triggers": "{types}",
                "secret": "{secret}",
                "isPublished": true
            },
            "secret": {
                "generate": true
            },
            "expect": {
                "hook.isPublished": true
            },
            "id": "{hook.id}",
            "unsubscribe": "DELETE /api/hooks/{subscription_id}/delete"
        },
        "send": {
            "header": "Authorization",
            "value": "Bearer {token}"
        }
    },
    "mux": {
        "base": "https://api.mux.com",
        "subscribe": {
            "credential": "access_token",
            "request": "POST /system/v1/webhooks",
            "body": {
                "address": "{events_url}"
            },
            "secret": {
                "from_response": "{data.signing_secret}"
            },
            "id": "{data.id}",
            "unsubscribe": "DELETE /system/v1/webhooks/{subscription_id}",
            "expect": {
                "data.enabled": true
            },
            "response_callback_url": "data.address"
        },
        "send": {
            "basic": {
                "username": "{token_id}",
                "password": "{token_secret}"
            }
        }
    },
    "okta": {
        "base": "https://{host}",
        "settings": [
            {
                "id": "host",
                "label": "Okta org domain",
                "placeholder": "acme.okta.com",
                "help": "Your org's whole Okta address, without https://. For https://acme.okta.com enter acme.okta.com. An org on okta.com, oktapreview.com or okta-emea.com can be entered. An org that reaches Okta only through a custom domain, or on another Okta domain, cannot be entered yet: Okta's pages do not say its OAuth sign-in addresses answer on a custom domain.",
                "host": {
                    "suffixes": [
                        "okta.com",
                        "oktapreview.com",
                        "okta-emea.com"
                    ]
                }
            }
        ],
        "types": [
            {
                "type": "group.user_membership.add"
            }
        ],
        "subscribe": {
            "credential": "api_token",
            "request": "POST /api/v1/eventHooks",
            "require_events": true,
            "inputs": [
                {
                    "id": "name",
                    "label": "Event hook name"
                }
            ],
            "body": {
                "name": "{name}",
                "channel": {
                    "type": "HTTP",
                    "version": "1.0.0",
                    "config": {
                        "uri": "{events_url}",
                        "authScheme": {
                            "type": "HEADER",
                            "key": "Authorization",
                            "value": "{secret}"
                        }
                    }
                },
                "events": {
                    "type": "EVENT_TYPE",
                    "items": "{types}"
                }
            },
            "id": "{id}",
            "response_callback_url": "channel.config.uri",
            "response_events": "events.items",
            "secret": {
                "generate": true
            },
            "activate": {
                "request": "POST /api/v1/eventHooks/{subscription_id}/lifecycle/verify",
                "create_expect": {
                    "status": "ACTIVE",
                    "verificationStatus": "UNVERIFIED"
                },
                "response_id": "id",
                "response_callback_url": "channel.config.uri",
                "expect": {
                    "status": "ACTIVE",
                    "verificationStatus": "VERIFIED"
                },
                "get_challenge": {
                    "header": "x-okta-verification-challenge",
                    "auth_header": "Authorization",
                    "reply_field": "verification"
                }
            },
            "deactivate": {
                "request": "POST /api/v1/eventHooks/{subscription_id}/lifecycle/deactivate",
                "response_id": "id",
                "expect": {
                    "status": "INACTIVE"
                }
            },
            "unsubscribe": "DELETE /api/v1/eventHooks/{subscription_id}"
        },
        "send": {
            "header": "Authorization",
            "value": "SSWS {token}"
        }
    },
    "onedrive": {
        "base": "https://graph.microsoft.com",
        "types": [
            {
                "type": "updated"
            }
        ],
        "subscribe": {
            "credential": "entra_app",
            "request": "POST /v1.0/subscriptions",
            "body": {
                "changeType": "{types}",
                "notificationUrl": "{events_url}",
                "resource": "me/drive/root",
                "expirationDateTime": "{expires_at}",
                "clientState": "{secret}"
            },
            "types_as": "comma",
            "secret": {
                "generate": {
                    "max_length": 128
                }
            },
            "id": "{id}",
            "expires_at": "{expirationDateTime}",
            "lasts_seconds": 2538000,
            "renew": {
                "request": "PATCH /v1.0/subscriptions/{subscription_id}",
                "response_id": "id",
                "body": {
                    "expirationDateTime": "{expires_at}"
                }
            },
            "unsubscribe": "DELETE /v1.0/subscriptions/{subscription_id}",
            "response_callback_url": "notificationUrl",
            "response_events": "changeType",
            "response_events_format": "comma"
        }
    },
    "outlook": {
        "base": "https://graph.microsoft.com",
        "types": [
            {
                "type": "created"
            },
            {
                "type": "updated"
            },
            {
                "type": "deleted"
            }
        ],
        "subscribe": {
            "credential": "sign_in",
            "request": "POST /v1.0/subscriptions",
            "inputs": [
                {
                    "id": "resource",
                    "label": "Resource",
                    "placeholder": "me/events",
                    "help": "me/mailFolders('Inbox')/messages for new mail in the inbox, me/messages for every folder, or me/events for calendar events.",
                    "pattern": "^me/(messages|events|mailFolders\\('[A-Za-z]+'\\)/messages)$"
                }
            ],
            "body": {
                "changeType": "{types}",
                "notificationUrl": "{events_url}",
                "resource": "{resource}",
                "expirationDateTime": "{expires_at}",
                "clientState": "{secret}"
            },
            "types_as": "comma",
            "lasts_seconds": 604800,
            "renew": {
                "request": "PATCH /v1.0/subscriptions/{subscription_id}",
                "response_id": "id",
                "body": {
                    "expirationDateTime": "{expires_at}"
                }
            },
            "secret": {
                "generate": {
                    "max_length": 128
                }
            },
            "id": "{id}",
            "expires_at": "{expirationDateTime}",
            "unsubscribe": "DELETE /v1.0/subscriptions/{subscription_id}",
            "response_callback_url": "notificationUrl",
            "response_events": "changeType",
            "response_events_format": "comma"
        }
    },
    "paddle": {
        "base": "https://api.paddle.com",
        "types": [
            {
                "type": "address.created"
            },
            {
                "type": "address.imported"
            },
            {
                "type": "address.updated"
            },
            {
                "type": "adjustment.created"
            },
            {
                "type": "adjustment.updated"
            },
            {
                "type": "api_key_exposure.created"
            },
            {
                "type": "api_key.created"
            },
            {
                "type": "api_key.expired"
            },
            {
                "type": "api_key.expiring"
            },
            {
                "type": "api_key.revoked"
            },
            {
                "type": "api_key.updated"
            },
            {
                "type": "business.created"
            },
            {
                "type": "business.imported"
            },
            {
                "type": "business.updated"
            },
            {
                "type": "client_token.created"
            },
            {
                "type": "client_token.revoked"
            },
            {
                "type": "client_token.updated"
            },
            {
                "type": "customer.created"
            },
            {
                "type": "customer.imported"
            },
            {
                "type": "customer.updated"
            },
            {
                "type": "discount_group.created"
            },
            {
                "type": "discount_group.updated"
            },
            {
                "type": "discount.created"
            },
            {
                "type": "discount.imported"
            },
            {
                "type": "discount.updated"
            },
            {
                "type": "payment_method.deleted"
            },
            {
                "type": "payment_method.saved"
            },
            {
                "type": "payout.created"
            },
            {
                "type": "payout.paid"
            },
            {
                "type": "price.created"
            },
            {
                "type": "price.imported"
            },
            {
                "type": "price.updated"
            },
            {
                "type": "product.created"
            },
            {
                "type": "product.imported"
            },
            {
                "type": "product.updated"
            },
            {
                "type": "report.created"
            },
            {
                "type": "report.updated"
            },
            {
                "type": "subscription.activated"
            },
            {
                "type": "subscription.canceled"
            },
            {
                "type": "subscription.created"
            },
            {
                "type": "subscription.imported"
            },
            {
                "type": "subscription.past_due"
            },
            {
                "type": "subscription.paused"
            },
            {
                "type": "subscription.resumed"
            },
            {
                "type": "subscription.trialing"
            },
            {
                "type": "subscription.updated"
            },
            {
                "type": "transaction.billed"
            },
            {
                "type": "transaction.canceled"
            },
            {
                "type": "transaction.completed"
            },
            {
                "type": "transaction.created"
            },
            {
                "type": "transaction.paid"
            },
            {
                "type": "transaction.past_due"
            },
            {
                "type": "transaction.payment_failed"
            },
            {
                "type": "transaction.ready"
            },
            {
                "type": "transaction.revised"
            },
            {
                "type": "transaction.updated"
            }
        ],
        "subscribe": {
            "credential": "api_key",
            "request": "POST /notification-settings",
            "body": {
                "description": "Agent events",
                "type": "url",
                "destination": "{events_url}",
                "subscribed_events": "{types}"
            },
            "secret": {
                "from_response": "{data.endpoint_secret_key}"
            },
            "id": "{data.id}",
            "unsubscribe": "DELETE /notification-settings/{subscription_id}",
            "expect": {
                "data.active": true,
                "data.type": "url"
            },
            "response_callback_url": "data.destination",
            "response_events": "data.subscribed_events",
            "response_events_format": {
                "item_field": "name"
            }
        },
        "send": {
            "header": "Authorization",
            "value": "Bearer {key}"
        }
    },
    "pagerduty": {
        "base": "https://api.{host}",
        "settings": [
            {
                "id": "host",
                "label": "PagerDuty service region",
                "placeholder": "pagerduty.com",
                "pattern": "^(?:eu\\.)?pagerduty\\.com$",
                "help": "Enter pagerduty.com if your PagerDuty account is in the US service region, or eu.pagerduty.com if it is in the EU service region. EU-based accounts have eu in their web address, such as your-subdomain.eu.pagerduty.com.",
                "host": {
                    "suffixes": [
                        "pagerduty.com",
                        "eu.pagerduty.com"
                    ]
                }
            }
        ],
        "types": [
            {
                "type": "incident.acknowledged"
            },
            {
                "type": "incident.annotated"
            },
            {
                "type": "incident.conference_bridge.updated"
            },
            {
                "type": "incident.custom_field_values.updated"
            },
            {
                "type": "incident.delegated"
            },
            {
                "type": "incident.escalated"
            },
            {
                "type": "incident.incident_type.changed"
            },
            {
                "type": "incident.priority_updated"
            },
            {
                "type": "incident.reassigned"
            },
            {
                "type": "incident.reopened"
            },
            {
                "type": "incident.resolved"
            },
            {
                "type": "incident.responder.added"
            },
            {
                "type": "incident.responder.replied"
            },
            {
                "type": "incident.role.assigned"
            },
            {
                "type": "incident.service_updated"
            },
            {
                "type": "incident.status_update_published"
            },
            {
                "type": "incident.task.completed"
            },
            {
                "type": "incident.task.created"
            },
            {
                "type": "incident.task.updated"
            },
            {
                "type": "incident.triggered"
            },
            {
                "type": "incident.unacknowledged"
            },
            {
                "type": "incident.action_invocation.created"
            },
            {
                "type": "incident.action_invocation.terminated"
            },
            {
                "type": "incident.action_invocation.updated"
            },
            {
                "type": "incident.workflow.started"
            },
            {
                "type": "incident.workflow.completed"
            },
            {
                "type": "scribe.summary.created"
            },
            {
                "type": "service.created"
            },
            {
                "type": "service.custom_field_values.updated"
            },
            {
                "type": "service.deleted"
            },
            {
                "type": "service.updated"
            }
        ],
        "subscribe": {
            "credential": "api_key",
            "request": "POST /webhook_subscriptions",
            "require_events": true,
            "body": {
                "webhook_subscription": {
                    "type": "webhook_subscription",
                    "delivery_method": {
                        "type": "http_delivery_method",
                        "url": "{events_url}"
                    },
                    "events": "{types}",
                    "filter": {
                        "type": "account_reference"
                    }
                }
            },
            "secret": {
                "from_response": "{webhook_subscription.delivery_method.secret}"
            },
            "id": "{webhook_subscription.id}",
            "unsubscribe": "DELETE /webhook_subscriptions/{subscription_id}",
            "expect": {
                "webhook_subscription.active": true,
                "webhook_subscription.delivery_method.type": "http_delivery_method"
            },
            "response_callback_url": "webhook_subscription.delivery_method.url",
            "response_events": "webhook_subscription.events"
        },
        "send": {
            "header": "Authorization",
            "value": "Token token={token}"
        },
        "headers": {
            "accept": "application/vnd.pagerduty+json;version=2"
        }
    },
    "persona": {
        "base": "https://api.withpersona.com",
        "types": [
            {
                "type": "account.created"
            },
            {
                "type": "verification.created"
            }
        ],
        "subscribe": {
            "credential": "api_key",
            "request": "POST /api/v1/webhooks",
            "require_events": true,
            "inputs": [
                {
                    "id": "name",
                    "label": "Webhook name"
                }
            ],
            "body": {
                "data": {
                    "attributes": {
                        "name": "{name}",
                        "url": "{events_url}",
                        "enabled-events": "{types}"
                    }
                }
            },
            "id": "{data.id}",
            "response_callback_url": "data.attributes.url",
            "response_events": "data.attributes.enabled-events",
            "secret": {
                "from_response": "{data.attributes.secrets.0.value}"
            },
            "activate": {
                "request": "POST /api/v1/webhooks/{subscription_id}/enable",
                "create_expect": {
                    "data.attributes.status": "disabled"
                },
                "response_id": "data.id",
                "response_callback_url": "data.attributes.url",
                "expect": {
                    "data.attributes.status": "enabled"
                }
            },
            "unsubscribe": "POST /api/v1/webhooks/{subscription_id}/archive",
            "unsubscribe_response_id": "data.id",
            "unsubscribe_expect": {
                "data.attributes.status": "archived"
            }
        },
        "send": {
            "header": "Authorization",
            "value": "Bearer {key}"
        },
        "headers": {
            "persona-version": "2026-09-29",
            "key-inflection": "kebab"
        }
    },
    "polar": {
        "base": "https://api.polar.sh",
        "types": [
            {
                "type": "checkout.created"
            },
            {
                "type": "checkout.updated"
            },
            {
                "type": "checkout.expired"
            },
            {
                "type": "customer.created"
            },
            {
                "type": "customer.updated"
            },
            {
                "type": "customer.deleted"
            },
            {
                "type": "customer.state_changed"
            },
            {
                "type": "customer_seat.assigned"
            },
            {
                "type": "customer_seat.claimed"
            },
            {
                "type": "customer_seat.revoked"
            },
            {
                "type": "member.created"
            },
            {
                "type": "member.updated"
            },
            {
                "type": "member.deleted"
            },
            {
                "type": "order.created"
            },
            {
                "type": "order.updated"
            },
            {
                "type": "order.paid"
            },
            {
                "type": "order.refunded"
            },
            {
                "type": "subscription.created"
            },
            {
                "type": "subscription.updated"
            },
            {
                "type": "subscription.active"
            },
            {
                "type": "subscription.canceled"
            },
            {
                "type": "subscription.uncanceled"
            },
            {
                "type": "subscription.cycled"
            },
            {
                "type": "subscription.revoked"
            },
            {
                "type": "subscription.past_due"
            },
            {
                "type": "subscription.paused"
            },
            {
                "type": "subscription.resumed"
            },
            {
                "type": "subscription.migrated"
            },
            {
                "type": "refund.created"
            },
            {
                "type": "refund.updated"
            },
            {
                "type": "product.created"
            },
            {
                "type": "product.updated"
            },
            {
                "type": "discount.created"
            },
            {
                "type": "discount.updated"
            },
            {
                "type": "discount.deleted"
            },
            {
                "type": "benefit.created"
            },
            {
                "type": "benefit.updated"
            },
            {
                "type": "benefit_grant.created"
            },
            {
                "type": "benefit_grant.cycled"
            },
            {
                "type": "benefit_grant.updated"
            },
            {
                "type": "benefit_grant.revoked"
            },
            {
                "type": "organization.updated"
            }
        ],
        "subscribe": {
            "credential": "access_token",
            "request": "POST /v1/webhooks/endpoints",
            "body": {
                "url": "{events_url}",
                "format": "raw",
                "events": "{types}"
            },
            "secret": {
                "from_response": "{secret}"
            },
            "id": "{id}",
            "unsubscribe": "DELETE /v1/webhooks/endpoints/{subscription_id}",
            "response_callback_url": "url",
            "response_events": "events",
            "expect": {
                "enabled": true,
                "format": "raw"
            }
        },
        "send": {
            "header": "Authorization",
            "value": "Bearer {token}"
        }
    },
    "postmark": {
        "base": "https://api.postmarkapp.com",
        "types": [
            {
                "type": "Delivery",
                "subscribe_as": "Triggers.Delivery.Enabled"
            },
            {
                "type": "Bounce",
                "subscribe_as": "Triggers.Bounce.Enabled"
            },
            {
                "type": "SpamComplaint",
                "subscribe_as": "Triggers.SpamComplaint.Enabled"
            },
            {
                "type": "Open",
                "subscribe_as": "Triggers.Open.Enabled"
            },
            {
                "type": "Click",
                "subscribe_as": "Triggers.Click.Enabled"
            },
            {
                "type": "SubscriptionChange",
                "subscribe_as": "Triggers.SubscriptionChange.Enabled"
            }
        ],
        "subscribe": {
            "credential": "server_token",
            "request": "POST /webhooks",
            "types_as": "flags",
            "require_events": true,
            "body": {
                "Url": "{events_url}",
                "Verify": false,
                "HttpHeaders": [
                    {
                        "Name": "X-Webhook-Token",
                        "Value": "{secret}"
                    }
                ]
            },
            "secret": {
                "generate": true
            },
            "id": "{ID}",
            "response_callback_url": "Url",
            "activate": {
                "request": "POST /webhooks/{subscription_id}/verify",
                "create_expect": {
                    "Status": "unverified"
                },
                "expect": {
                    "Success": true
                },
                "response_id": "Id",
                "response_callback_url": "Url"
            },
            "unsubscribe": "DELETE /webhooks/{subscription_id}",
            "unsubscribe_expect": {
                "ErrorCode": 0
            }
        },
        "send": {
            "header": "X-Postmark-Server-Token",
            "value": "{token}"
        }
    },
    "render": {
        "base": "https://api.render.com",
        "types": [
            {
                "type": "branch_deleted"
            },
            {
                "type": "build_started"
            },
            {
                "type": "build_ended"
            },
            {
                "type": "commit_ignored"
            },
            {
                "type": "deploy_started"
            },
            {
                "type": "deploy_ended"
            },
            {
                "type": "image_pull_failed"
            },
            {
                "type": "job_run_ended"
            },
            {
                "type": "pipeline_minutes_exhausted"
            },
            {
                "type": "pre_deploy_started"
            },
            {
                "type": "pre_deploy_ended"
            },
            {
                "type": "maintenance_started"
            },
            {
                "type": "maintenance_ended"
            },
            {
                "type": "maintenance_mode_enabled"
            },
            {
                "type": "maintenance_mode_uri_updated"
            },
            {
                "type": "server_available"
            },
            {
                "type": "server_failed"
            },
            {
                "type": "server_hardware_failure"
            },
            {
                "type": "server_restarted"
            },
            {
                "type": "service_suspended"
            },
            {
                "type": "service_resumed"
            },
            {
                "type": "zero_downtime_redeploy_started"
            },
            {
                "type": "zero_downtime_redeploy_ended"
            },
            {
                "type": "instance_count_changed"
            },
            {
                "type": "autoscaling_started"
            },
            {
                "type": "autoscaling_ended"
            },
            {
                "type": "autoscaling_config_changed"
            },
            {
                "type": "plan_changed"
            },
            {
                "type": "cron_job_run_started"
            },
            {
                "type": "cron_job_run_ended"
            },
            {
                "type": "postgres_created"
            },
            {
                "type": "postgres_available"
            },
            {
                "type": "postgres_unavailable"
            },
            {
                "type": "postgres_restarted"
            },
            {
                "type": "postgres_backup_started"
            },
            {
                "type": "postgres_backup_completed"
            },
            {
                "type": "postgres_backup_failed"
            },
            {
                "type": "postgres_pitr_checkpoint_started"
            },
            {
                "type": "postgres_pitr_checkpoint_completed"
            },
            {
                "type": "postgres_pitr_checkpoint_failed"
            },
            {
                "type": "postgres_wal_archive_failed"
            },
            {
                "type": "postgres_restore_failed"
            },
            {
                "type": "postgres_restore_succeeded"
            },
            {
                "type": "postgres_upgrade_started"
            },
            {
                "type": "postgres_upgrade_succeeded"
            },
            {
                "type": "postgres_upgrade_failed"
            },
            {
                "type": "postgres_cluster_leader_changed"
            },
            {
                "type": "postgres_ha_status_changed"
            },
            {
                "type": "postgres_connection_pool_changed"
            },
            {
                "type": "postgres_connection_pool_enabled_changed"
            },
            {
                "type": "postgres_credentials_created"
            },
            {
                "type": "postgres_credentials_deleted"
            },
            {
                "type": "postgres_disk_size_changed"
            },
            {
                "type": "postgres_disk_autoscaling_enabled_changed"
            },
            {
                "type": "postgres_read_replicas_changed"
            },
            {
                "type": "postgres_read_replica_stale"
            },
            {
                "type": "key_value_available"
            },
            {
                "type": "key_value_config_restart"
            },
            {
                "type": "key_value_unhealthy"
            },
            {
                "type": "disk_created"
            },
            {
                "type": "disk_updated"
            },
            {
                "type": "disk_deleted"
            }
        ],
        "subscribe": {
            "credential": "api_key",
            "request": "POST /v1/webhooks",
            "require_events": true,
            "inputs": [
                {
                    "id": "ownerId",
                    "label": "Workspace ID"
                },
                {
                    "id": "name",
                    "label": "Webhook name",
                    "help": "The name the webhook is shown under in Render."
                }
            ],
            "body": {
                "ownerId": "{ownerId}",
                "url": "{events_url}",
                "name": "{name}",
                "enabled": true,
                "eventFilter": "{types}"
            },
            "secret": {
                "from_response": "{secret}"
            },
            "expect": {
                "enabled": true
            },
            "id": "{id}",
            "unsubscribe": "DELETE /v1/webhooks/{subscription_id}",
            "response_callback_url": "url",
            "response_events": "eventFilter"
        },
        "send": {
            "header": "Authorization",
            "value": "Bearer {token}"
        }
    },
    "resend": {
        "base": "https://api.resend.com",
        "types": [
            {
                "type": "email.sent"
            },
            {
                "type": "email.delivered"
            },
            {
                "type": "email.delivery_delayed"
            },
            {
                "type": "email.bounced"
            },
            {
                "type": "email.complained"
            },
            {
                "type": "email.opened"
            },
            {
                "type": "email.clicked"
            },
            {
                "type": "email.failed"
            },
            {
                "type": "email.scheduled"
            },
            {
                "type": "email.suppressed"
            },
            {
                "type": "email.received"
            },
            {
                "type": "domain.created"
            },
            {
                "type": "domain.updated"
            },
            {
                "type": "domain.deleted"
            },
            {
                "type": "contact.created"
            },
            {
                "type": "contact.updated"
            },
            {
                "type": "contact.deleted"
            },
            {
                "type": "contact.topics.updated"
            },
            {
                "type": "suppression.added"
            },
            {
                "type": "suppression.removed"
            },
            {
                "type": "topic.created"
            },
            {
                "type": "topic.updated"
            },
            {
                "type": "topic.deleted"
            },
            {
                "type": "inbox.created"
            },
            {
                "type": "inbox.updated"
            },
            {
                "type": "inbox.deleted"
            },
            {
                "type": "inbox.thread.created"
            },
            {
                "type": "inbox.thread.folder.updated"
            },
            {
                "type": "inbox.thread.assigned"
            },
            {
                "type": "inbox.thread.unassigned"
            },
            {
                "type": "inbox.thread.labels.updated"
            },
            {
                "type": "inbox.email.received"
            },
            {
                "type": "inbox.email.sent"
            },
            {
                "type": "inbox.draft.created"
            },
            {
                "type": "inbox.draft.updated"
            },
            {
                "type": "inbox.draft.sent"
            },
            {
                "type": "inbox.draft.deleted"
            }
        ],
        "subscribe": {
            "credential": "api_key",
            "request": "POST /webhooks",
            "body": {
                "endpoint": "{events_url}",
                "events": "{types}"
            },
            "secret": {
                "from_response": "{signing_secret}"
            },
            "id": "{id}",
            "unsubscribe": "DELETE /webhooks/{subscription_id}"
        },
        "send": {
            "header": "Authorization",
            "value": "Bearer {key}"
        }
    },
    "sanity": {
        "base": "https://{settings.project_id}.api.sanity.io",
        "settings": [
            {
                "id": "project_id",
                "label": "Sanity project ID",
                "placeholder": "abc123xy",
                "help": "The ID of the Sanity project, shown in the project's settings at sanity.io/manage. Webhooks are created per project, at an address that starts with this ID.",
                "pattern": "^[A-Za-z0-9-]+$"
            }
        ],
        "types": [
            {
                "type": "create"
            },
            {
                "type": "update"
            },
            {
                "type": "delete"
            }
        ],
        "subscribe": {
            "credential": "token",
            "request": "POST /v2025-02-19/hooks/projects/{settings.project_id}",
            "require_events": true,
            "inputs": [
                {
                    "id": "name",
                    "label": "Webhook name",
                    "help": "The name the webhook is shown under in the project. Names are unique in a project."
                },
                {
                    "id": "dataset",
                    "label": "Dataset",
                    "help": "A dataset name, or * for all datasets in the project."
                }
            ],
            "body": {
                "type": "document",
                "name": "{name}",
                "url": "{events_url}",
                "dataset": "{dataset}",
                "apiVersion": "v2025-02-19",
                "rule": {
                    "on": "{types}"
                },
                "secret": "{secret}"
            },
            "secret": {
                "generate": true
            },
            "id": "{id}",
            "unsubscribe": "DELETE /v2025-02-19/hooks/projects/{settings.project_id}/{subscription_id}",
            "expect": {
                "type": "document"
            },
            "response_callback_url": "url",
            "response_events": "rule.on"
        },
        "send": {
            "header": "Authorization",
            "value": "Bearer {token}"
        }
    },
    "shopify": {
        "base": "https://{shop}.myshopify.com",
        "settings": [
            {
                "id": "shop",
                "label": "Store subdomain",
                "placeholder": "your-development-store",
                "help": "The first part of your store's myshopify.com address. If the address is your-development-store.myshopify.com, enter your-development-store.",
                "pattern": "^[a-zA-Z0-9][a-zA-Z0-9-]*$"
            }
        ],
        "types": [
            {
                "type": "orders/create",
                "subscribe_as": "ORDERS_CREATE"
            },
            {
                "type": "products/update",
                "subscribe_as": "PRODUCTS_UPDATE"
            }
        ],
        "subscribe": {
            "credential": "access_token",
            "request": "POST /admin/api/2026-10/graphql.json",
            "require_events": true,
            "types_as": "single",
            "body": {
                "query": "mutation RegisterWebhook($topic: WebhookSubscriptionTopic!, $input: WebhookSubscriptionInput!) { webhookSubscriptionCreate(topic: $topic, webhookSubscription: $input) { webhookSubscription { id topic uri } userErrors { message } } }",
                "variables": {
                    "topic": "{types}",
                    "input": {
                        "uri": "{events_url}"
                    }
                }
            },
            "id": "{data.webhookSubscriptionCreate.webhookSubscription.id}",
            "response_callback_url": "data.webhookSubscriptionCreate.webhookSubscription.uri",
            "response_events": "data.webhookSubscriptionCreate.webhookSubscription.topic",
            "response_events_format": "single",
            "expect": {
                "data.webhookSubscriptionCreate.userErrors": []
            },
            "secret": {
                "held": true
            },
            "unsubscribe": "POST /admin/api/2026-10/graphql.json",
            "unsubscribe_body": {
                "query": "mutation RemoveWebhook($id: ID!) { webhookSubscriptionDelete(id: $id) { deletedWebhookSubscriptionId userErrors { message } } }",
                "variables": {
                    "id": "{subscription_id}"
                }
            },
            "unsubscribe_response_id": "data.webhookSubscriptionDelete.deletedWebhookSubscriptionId",
            "unsubscribe_expect": {
                "data.webhookSubscriptionDelete.userErrors": []
            }
        },
        "send": {
            "header": "X-Shopify-Access-Token",
            "value": "{token}"
        }
    },
    "smartsheet": {
        "base": "https://api.smartsheet.com",
        "types": [
            {
                "type": "*.*"
            },
            {
                "type": "row.created"
            },
            {
                "type": "row.updated"
            },
            {
                "type": "row.deleted"
            }
        ],
        "subscribe": {
            "credential": "api_token",
            "request": "POST /2.0/webhooks",
            "require_events": true,
            "inputs": [
                {
                    "id": "sheet_id",
                    "label": "Sheet ID",
                    "placeholder": "3285357287499652",
                    "pattern": "^[1-9][0-9]*$",
                    "body_type": "integer",
                    "help": "The ID of the sheet to watch, shown in the sheet's properties under File, Properties."
                },
                {
                    "id": "name",
                    "label": "Webhook name",
                    "placeholder": "Sheet row events"
                }
            ],
            "body": {
                "name": "{name}",
                "callbackUrl": "{events_url}",
                "scope": "sheet",
                "scopeObjectId": "{sheet_id}",
                "events": "{types}",
                "version": 1
            },
            "expect": {
                "resultCode": 0
            },
            "response_callback_url": "result.callbackUrl",
            "response_events": "result.events",
            "id": "{result.id}",
            "secret": {
                "from_response": "{result.sharedSecret}"
            },
            "activate": {
                "request": "PUT /2.0/webhooks/{subscription_id}",
                "body": {
                    "enabled": true
                },
                "create_expect": {
                    "result.enabled": false,
                    "result.status": "NEW_NOT_VERIFIED"
                },
                "expect": {
                    "resultCode": 0,
                    "result.enabled": true,
                    "result.status": "ENABLED"
                },
                "response_id": "result.id",
                "response_callback_url": "result.callbackUrl",
                "challenge": {
                    "header": "Smartsheet-Hook-Challenge",
                    "value_field": "challenge",
                    "id_field": "webhookId",
                    "reply_field": "smartsheetHookResponse"
                }
            },
            "unsubscribe": "DELETE /2.0/webhooks/{subscription_id}",
            "unsubscribe_expect": {
                "resultCode": 0
            }
        },
        "send": {
            "header": "Authorization",
            "value": "Bearer {token}"
        }
    },
    "square": {
        "base": "https://connect.squareup.com",
        "types": [
            {
                "type": "bank_account.created"
            },
            {
                "type": "bank_account.disabled"
            },
            {
                "type": "bank_account.verified"
            },
            {
                "type": "booking.created"
            },
            {
                "type": "booking.updated"
            },
            {
                "type": "card.automatically_updated"
            },
            {
                "type": "card.created"
            },
            {
                "type": "card.disabled"
            },
            {
                "type": "card.forgotten"
            },
            {
                "type": "card.updated"
            },
            {
                "type": "catalog.version.updated"
            },
            {
                "type": "online_checkout.location_settings.updated"
            },
            {
                "type": "online_checkout.merchant_settings.updated"
            },
            {
                "type": "customer.created"
            },
            {
                "type": "customer.deleted"
            },
            {
                "type": "customer.updated"
            },
            {
                "type": "device.code.paired"
            },
            {
                "type": "device.created"
            },
            {
                "type": "dispute.created"
            },
            {
                "type": "dispute.state.updated"
            },
            {
                "type": "gift_card.created"
            },
            {
                "type": "gift_card.updated"
            },
            {
                "type": "gift_card.customer_linked"
            },
            {
                "type": "gift_card.customer_unlinked"
            },
            {
                "type": "gift_card.activity.created"
            },
            {
                "type": "gift_card.activity.updated"
            },
            {
                "type": "inventory.count.updated"
            },
            {
                "type": "invoice.created"
            },
            {
                "type": "invoice.published"
            },
            {
                "type": "invoice.updated"
            },
            {
                "type": "invoice.payment_made"
            },
            {
                "type": "invoice.scheduled_charge_failed"
            },
            {
                "type": "invoice.canceled"
            },
            {
                "type": "invoice.refunded"
            },
            {
                "type": "invoice.deleted"
            },
            {
                "type": "labor.scheduled_shift.created"
            },
            {
                "type": "labor.scheduled_shift.updated"
            },
            {
                "type": "labor.scheduled_shift.published"
            },
            {
                "type": "labor.scheduled_shift.deleted"
            },
            {
                "type": "labor.timecard.created"
            },
            {
                "type": "labor.timecard.updated"
            },
            {
                "type": "labor.timecard.deleted"
            },
            {
                "type": "labor.shift.created"
            },
            {
                "type": "labor.shift.updated"
            },
            {
                "type": "labor.shift.deleted"
            },
            {
                "type": "location.created"
            },
            {
                "type": "location.updated"
            },
            {
                "type": "loyalty.account.created"
            },
            {
                "type": "loyalty.account.updated"
            },
            {
                "type": "loyalty.account.deleted"
            },
            {
                "type": "loyalty.program.created"
            },
            {
                "type": "loyalty.program.updated"
            },
            {
                "type": "loyalty.promotion.created"
            },
            {
                "type": "loyalty.promotion.updated"
            },
            {
                "type": "loyalty.event.created"
            },
            {
                "type": "oauth.authorization.revoked"
            },
            {
                "type": "order.created"
            },
            {
                "type": "order.fulfillment.updated"
            },
            {
                "type": "order.updated"
            },
            {
                "type": "payment.created"
            },
            {
                "type": "payment.updated"
            },
            {
                "type": "payout.failed"
            },
            {
                "type": "payout.paid"
            },
            {
                "type": "payout.sent"
            },
            {
                "type": "refund.created"
            },
            {
                "type": "refund.updated"
            },
            {
                "type": "subscription.created"
            },
            {
                "type": "subscription.updated"
            },
            {
                "type": "team_member.created"
            },
            {
                "type": "team_member.updated"
            },
            {
                "type": "team_member.wage_setting.updated"
            },
            {
                "type": "job.created"
            },
            {
                "type": "job.updated"
            },
            {
                "type": "terminal.checkout.created"
            },
            {
                "type": "terminal.checkout.updated"
            },
            {
                "type": "terminal.refund.created"
            },
            {
                "type": "terminal.refund.updated"
            },
            {
                "type": "terminal.action.created"
            },
            {
                "type": "terminal.action.updated"
            },
            {
                "type": "vendor.created"
            },
            {
                "type": "vendor.updated"
            },
            {
                "type": "booking.custom_attribute_definition.owned.created"
            },
            {
                "type": "booking.custom_attribute_definition.owned.updated"
            },
            {
                "type": "booking.custom_attribute_definition.owned.deleted"
            },
            {
                "type": "booking.custom_attribute.owned.updated"
            },
            {
                "type": "booking.custom_attribute.owned.deleted"
            },
            {
                "type": "booking.custom_attribute_definition.visible.created"
            },
            {
                "type": "booking.custom_attribute_definition.visible.updated"
            },
            {
                "type": "booking.custom_attribute_definition.visible.deleted"
            },
            {
                "type": "booking.custom_attribute.visible.updated"
            },
            {
                "type": "booking.custom_attribute.visible.deleted"
            },
            {
                "type": "customer.custom_attribute_definition.owned.created"
            },
            {
                "type": "customer.custom_attribute_definition.owned.updated"
            },
            {
                "type": "customer.custom_attribute_definition.owned.deleted"
            },
            {
                "type": "customer.custom_attribute.owned.updated"
            },
            {
                "type": "customer.custom_attribute.owned.deleted"
            },
            {
                "type": "customer.custom_attribute_definition.visible.created"
            },
            {
                "type": "customer.custom_attribute_definition.visible.updated"
            },
            {
                "type": "customer.custom_attribute_definition.visible.deleted"
            },
            {
                "type": "customer.custom_attribute.visible.updated"
            },
            {
                "type": "customer.custom_attribute.visible.deleted"
            },
            {
                "type": "location.custom_attribute_definition.owned.created"
            },
            {
                "type": "location.custom_attribute_definition.owned.updated"
            },
            {
                "type": "location.custom_attribute_definition.owned.deleted"
            },
            {
                "type": "location.custom_attribute.owned.updated"
            },
            {
                "type": "location.custom_attribute.owned.deleted"
            },
            {
                "type": "location.custom_attribute_definition.visible.created"
            },
            {
                "type": "location.custom_attribute_definition.visible.updated"
            },
            {
                "type": "location.custom_attribute_definition.visible.deleted"
            },
            {
                "type": "location.custom_attribute.visible.updated"
            },
            {
                "type": "location.custom_attribute.visible.deleted"
            },
            {
                "type": "merchant.custom_attribute_definition.owned.created"
            },
            {
                "type": "merchant.custom_attribute_definition.owned.updated"
            },
            {
                "type": "merchant.custom_attribute_definition.owned.deleted"
            },
            {
                "type": "merchant.custom_attribute.owned.updated"
            },
            {
                "type": "merchant.custom_attribute.owned.deleted"
            },
            {
                "type": "merchant.custom_attribute_definition.visible.created"
            },
            {
                "type": "merchant.custom_attribute_definition.visible.updated"
            },
            {
                "type": "merchant.custom_attribute_definition.visible.deleted"
            },
            {
                "type": "merchant.custom_attribute.visible.updated"
            },
            {
                "type": "merchant.custom_attribute.visible.deleted"
            },
            {
                "type": "order.custom_attribute_definition.owned.created"
            },
            {
                "type": "order.custom_attribute_definition.owned.updated"
            },
            {
                "type": "order.custom_attribute_definition.owned.deleted"
            },
            {
                "type": "order.custom_attribute.owned.updated"
            },
            {
                "type": "order.custom_attribute.owned.deleted"
            },
            {
                "type": "order.custom_attribute_definition.visible.created"
            },
            {
                "type": "order.custom_attribute_definition.visible.updated"
            },
            {
                "type": "order.custom_attribute_definition.visible.deleted"
            },
            {
                "type": "order.custom_attribute.visible.updated"
            },
            {
                "type": "order.custom_attribute.visible.deleted"
            }
        ],
        "subscribe": {
            "credential": "access_token",
            "request": "POST /v2/webhooks/subscriptions",
            "inputs": [
                {
                    "id": "name",
                    "label": "Subscription name",
                    "help": "Use a label that identifies the receiver in the Square Developer Console."
                }
            ],
            "body": {
                "subscription": {
                    "name": "{name}",
                    "event_types": "{types}",
                    "notification_url": "{events_url}",
                    "api_version": "2026-11-18",
                    "enabled": true
                }
            },
            "secret": {
                "from_response": "{subscription.signature_key}"
            },
            "expect": {
                "subscription.enabled": true
            },
            "id": "{subscription.id}",
            "unsubscribe": "DELETE /v2/webhooks/subscriptions/{subscription_id}",
            "response_callback_url": "subscription.notification_url",
            "response_events": "subscription.event_types"
        },
        "send": {
            "header": "Authorization",
            "value": "Bearer {token}"
        },
        "headers": {
            "square-version": "2026-11-18"
        }
    },
    "squarespace": {
        "base": "https://api.squarespace.com",
        "settings": [
            {
                "id": "user_agent",
                "label": "Application user agent",
                "placeholder": "ExampleApp/1.0",
                "pattern": "^[!-~][ -~]{0,127}$",
                "help": "Send the application name and release version in the required User-Agent header."
            }
        ],
        "types": [
            {
                "type": "order.create"
            },
            {
                "type": "order.update"
            },
            {
                "type": "contact.create"
            },
            {
                "type": "contact.update"
            },
            {
                "type": "contact.delete"
            },
            {
                "type": "address.create"
            },
            {
                "type": "address.update"
            },
            {
                "type": "address.delete"
            },
            {
                "type": "extension.uninstall"
            }
        ],
        "subscribe": {
            "credential": "extension_token",
            "request": "POST /1.0/webhook_subscriptions",
            "account_input": "website_id",
            "account_check": true,
            "require_events": true,
            "inputs": [
                {
                    "id": "website_id",
                    "label": "Website ID",
                    "pattern": "^[A-Za-z0-9_-]{1,128}$",
                    "help": "Use the id returned by the authorization website read."
                }
            ],
            "body": {
                "endpointUrl": "{events_url}",
                "topics": "{types}"
            },
            "id": "{id}",
            "secret": {
                "from_response": "{secret}",
                "pattern": "^(?:[a-fA-F0-9]{2}){8,256}$"
            },
            "response_account": "websiteId",
            "unsubscribe": "DELETE /1.0/webhook_subscriptions/{subscription_id}",
            "response_callback_url": "endpointUrl",
            "response_events": "topics"
        },
        "send": {
            "header": "Authorization",
            "value": "Bearer {token}"
        },
        "headers": {
            "user-agent": "{user_agent}"
        }
    },
    "stripe": {
        "base": "https://api.stripe.com",
        "types": [
            {
                "type": "account.application.authorized"
            },
            {
                "type": "account.application.deauthorized"
            },
            {
                "type": "account.external_account.created"
            },
            {
                "type": "account.external_account.deleted"
            },
            {
                "type": "account.external_account.updated"
            },
            {
                "type": "account.updated"
            },
            {
                "type": "application_fee.created"
            },
            {
                "type": "application_fee.refund.updated"
            },
            {
                "type": "application_fee.refunded"
            },
            {
                "type": "apps.install.created"
            },
            {
                "type": "apps.install.deleted"
            },
            {
                "type": "apps.install.updated"
            },
            {
                "type": "balance.available"
            },
            {
                "type": "balance_settings.updated"
            },
            {
                "type": "billing.alert.triggered"
            },
            {
                "type": "billing.credit_balance_transaction.created"
            },
            {
                "type": "billing.credit_grant.created"
            },
            {
                "type": "billing.credit_grant.updated"
            },
            {
                "type": "billing.meter.created"
            },
            {
                "type": "billing.meter.deactivated"
            },
            {
                "type": "billing.meter.reactivated"
            },
            {
                "type": "billing.meter.updated"
            },
            {
                "type": "billing_portal.configuration.created"
            },
            {
                "type": "billing_portal.configuration.updated"
            },
            {
                "type": "billing_portal.session.created"
            },
            {
                "type": "capability.updated"
            },
            {
                "type": "cash_balance.funds_available"
            },
            {
                "type": "charge.captured"
            },
            {
                "type": "charge.dispute.closed"
            },
            {
                "type": "charge.dispute.created"
            },
            {
                "type": "charge.dispute.funds_reinstated"
            },
            {
                "type": "charge.dispute.funds_withdrawn"
            },
            {
                "type": "charge.dispute.updated"
            },
            {
                "type": "charge.expired"
            },
            {
                "type": "charge.failed"
            },
            {
                "type": "charge.pending"
            },
            {
                "type": "charge.refund.updated"
            },
            {
                "type": "charge.refunded"
            },
            {
                "type": "charge.succeeded"
            },
            {
                "type": "charge.updated"
            },
            {
                "type": "checkout.session.async_payment_failed"
            },
            {
                "type": "checkout.session.async_payment_succeeded"
            },
            {
                "type": "checkout.session.completed"
            },
            {
                "type": "checkout.session.expired"
            },
            {
                "type": "climate.order.canceled"
            },
            {
                "type": "climate.order.created"
            },
            {
                "type": "climate.order.delayed"
            },
            {
                "type": "climate.order.delivered"
            },
            {
                "type": "climate.order.product_substituted"
            },
            {
                "type": "climate.product.created"
            },
            {
                "type": "climate.product.pricing_updated"
            },
            {
                "type": "coupon.created"
            },
            {
                "type": "coupon.deleted"
            },
            {
                "type": "coupon.updated"
            },
            {
                "type": "credit_note.created"
            },
            {
                "type": "credit_note.updated"
            },
            {
                "type": "credit_note.voided"
            },
            {
                "type": "customer.created"
            },
            {
                "type": "customer.deleted"
            },
            {
                "type": "customer.discount.created"
            },
            {
                "type": "customer.discount.deleted"
            },
            {
                "type": "customer.discount.updated"
            },
            {
                "type": "customer.source.created"
            },
            {
                "type": "customer.source.deleted"
            },
            {
                "type": "customer.source.expiring"
            },
            {
                "type": "customer.source.updated"
            },
            {
                "type": "customer.subscription.created"
            },
            {
                "type": "customer.subscription.deleted"
            },
            {
                "type": "customer.subscription.paused"
            },
            {
                "type": "customer.subscription.pending_update_applied"
            },
            {
                "type": "customer.subscription.pending_update_expired"
            },
            {
                "type": "customer.subscription.resumed"
            },
            {
                "type": "customer.subscription.trial_will_end"
            },
            {
                "type": "customer.subscription.updated"
            },
            {
                "type": "customer.tax_id.created"
            },
            {
                "type": "customer.tax_id.deleted"
            },
            {
                "type": "customer.tax_id.updated"
            },
            {
                "type": "customer.updated"
            },
            {
                "type": "customer_cash_balance_transaction.created"
            },
            {
                "type": "entitlements.active_entitlement_summary.updated"
            },
            {
                "type": "file.created"
            },
            {
                "type": "financial_connections.account.account_numbers_updated"
            },
            {
                "type": "financial_connections.account.created"
            },
            {
                "type": "financial_connections.account.deactivated"
            },
            {
                "type": "financial_connections.account.disconnected"
            },
            {
                "type": "financial_connections.account.expected_deactivation_date_updated"
            },
            {
                "type": "financial_connections.account.reactivated"
            },
            {
                "type": "financial_connections.account.refreshed_balance"
            },
            {
                "type": "financial_connections.account.refreshed_ownership"
            },
            {
                "type": "financial_connections.account.refreshed_transactions"
            },
            {
                "type": "financial_connections.account.supported_payment_method_types_updated"
            },
            {
                "type": "financial_connections.account.upcoming_account_number_expiry"
            },
            {
                "type": "financial_connections.account.upcoming_deactivation"
            },
            {
                "type": "financial_connections.authorization.expected_deactivation_date_updated"
            },
            {
                "type": "financial_connections.authorization.upcoming_deactivation"
            },
            {
                "type": "identity.verification_session.canceled"
            },
            {
                "type": "identity.verification_session.created"
            },
            {
                "type": "identity.verification_session.processing"
            },
            {
                "type": "identity.verification_session.redacted"
            },
            {
                "type": "identity.verification_session.requires_input"
            },
            {
                "type": "identity.verification_session.verified"
            },
            {
                "type": "invoice.created"
            },
            {
                "type": "invoice.deleted"
            },
            {
                "type": "invoice.finalization_failed"
            },
            {
                "type": "invoice.finalized"
            },
            {
                "type": "invoice.marked_uncollectible"
            },
            {
                "type": "invoice.overdue"
            },
            {
                "type": "invoice.overpaid"
            },
            {
                "type": "invoice.paid"
            },
            {
                "type": "invoice.payment_action_required"
            },
            {
                "type": "invoice.payment_attempt_required"
            },
            {
                "type": "invoice.payment_failed"
            },
            {
                "type": "invoice.payment_succeeded"
            },
            {
                "type": "invoice.sent"
            },
            {
                "type": "invoice.upcoming"
            },
            {
                "type": "invoice.updated"
            },
            {
                "type": "invoice.voided"
            },
            {
                "type": "invoice.will_be_due"
            },
            {
                "type": "invoice_payment.paid"
            },
            {
                "type": "invoiceitem.created"
            },
            {
                "type": "invoiceitem.deleted"
            },
            {
                "type": "issuing_authorization.created"
            },
            {
                "type": "issuing_authorization.request"
            },
            {
                "type": "issuing_authorization.updated"
            },
            {
                "type": "issuing_card.created"
            },
            {
                "type": "issuing_card.updated"
            },
            {
                "type": "issuing_cardholder.created"
            },
            {
                "type": "issuing_cardholder.updated"
            },
            {
                "type": "issuing_dispute.closed"
            },
            {
                "type": "issuing_dispute.created"
            },
            {
                "type": "issuing_dispute.funds_reinstated"
            },
            {
                "type": "issuing_dispute.funds_rescinded"
            },
            {
                "type": "issuing_dispute.submitted"
            },
            {
                "type": "issuing_dispute.updated"
            },
            {
                "type": "issuing_personalization_design.activated"
            },
            {
                "type": "issuing_personalization_design.deactivated"
            },
            {
                "type": "issuing_personalization_design.rejected"
            },
            {
                "type": "issuing_personalization_design.updated"
            },
            {
                "type": "issuing_token.created"
            },
            {
                "type": "issuing_token.updated"
            },
            {
                "type": "issuing_transaction.created"
            },
            {
                "type": "issuing_transaction.purchase_details_receipt_updated"
            },
            {
                "type": "issuing_transaction.updated"
            },
            {
                "type": "mandate.updated"
            },
            {
                "type": "payment_intent.amount_capturable_updated"
            },
            {
                "type": "payment_intent.canceled"
            },
            {
                "type": "payment_intent.created"
            },
            {
                "type": "payment_intent.partially_funded"
            },
            {
                "type": "payment_intent.payment_failed"
            },
            {
                "type": "payment_intent.processing"
            },
            {
                "type": "payment_intent.requires_action"
            },
            {
                "type": "payment_intent.succeeded"
            },
            {
                "type": "payment_link.created"
            },
            {
                "type": "payment_link.updated"
            },
            {
                "type": "payment_method.attached"
            },
            {
                "type": "payment_method.automatically_updated"
            },
            {
                "type": "payment_method.detached"
            },
            {
                "type": "payment_method.updated"
            },
            {
                "type": "payout.canceled"
            },
            {
                "type": "payout.created"
            },
            {
                "type": "payout.failed"
            },
            {
                "type": "payout.paid"
            },
            {
                "type": "payout.reconciliation_completed"
            },
            {
                "type": "payout.updated"
            },
            {
                "type": "person.created"
            },
            {
                "type": "person.deleted"
            },
            {
                "type": "person.updated"
            },
            {
                "type": "plan.created"
            },
            {
                "type": "plan.deleted"
            },
            {
                "type": "plan.updated"
            },
            {
                "type": "price.created"
            },
            {
                "type": "price.deleted"
            },
            {
                "type": "price.updated"
            },
            {
                "type": "product.created"
            },
            {
                "type": "product.deleted"
            },
            {
                "type": "product.updated"
            },
            {
                "type": "promotion_code.created"
            },
            {
                "type": "promotion_code.updated"
            },
            {
                "type": "quote.accepted"
            },
            {
                "type": "quote.canceled"
            },
            {
                "type": "quote.created"
            },
            {
                "type": "quote.finalized"
            },
            {
                "type": "radar.early_fraud_warning.created"
            },
            {
                "type": "radar.early_fraud_warning.updated"
            },
            {
                "type": "refund.created"
            },
            {
                "type": "refund.failed"
            },
            {
                "type": "refund.updated"
            },
            {
                "type": "reporting.report_run.failed"
            },
            {
                "type": "reporting.report_run.succeeded"
            },
            {
                "type": "reporting.report_type.updated"
            },
            {
                "type": "reserve.hold.created"
            },
            {
                "type": "reserve.hold.updated"
            },
            {
                "type": "reserve.plan.created"
            },
            {
                "type": "reserve.plan.disabled"
            },
            {
                "type": "reserve.plan.expired"
            },
            {
                "type": "reserve.plan.updated"
            },
            {
                "type": "reserve.release.created"
            },
            {
                "type": "review.closed"
            },
            {
                "type": "review.opened"
            },
            {
                "type": "setup_intent.canceled"
            },
            {
                "type": "setup_intent.created"
            },
            {
                "type": "setup_intent.requires_action"
            },
            {
                "type": "setup_intent.setup_failed"
            },
            {
                "type": "setup_intent.succeeded"
            },
            {
                "type": "sigma.scheduled_query_run.created"
            },
            {
                "type": "source.canceled"
            },
            {
                "type": "source.chargeable"
            },
            {
                "type": "source.failed"
            },
            {
                "type": "source.mandate_notification"
            },
            {
                "type": "source.refund_attributes_required"
            },
            {
                "type": "source.transaction.created"
            },
            {
                "type": "source.transaction.updated"
            },
            {
                "type": "subscription_schedule.aborted"
            },
            {
                "type": "subscription_schedule.canceled"
            },
            {
                "type": "subscription_schedule.completed"
            },
            {
                "type": "subscription_schedule.created"
            },
            {
                "type": "subscription_schedule.expiring"
            },
            {
                "type": "subscription_schedule.released"
            },
            {
                "type": "subscription_schedule.updated"
            },
            {
                "type": "tax.settings.updated"
            },
            {
                "type": "tax_rate.created"
            },
            {
                "type": "tax_rate.updated"
            },
            {
                "type": "terminal.reader.action_failed"
            },
            {
                "type": "terminal.reader.action_succeeded"
            },
            {
                "type": "terminal.reader.action_updated"
            },
            {
                "type": "test_helpers.test_clock.advancing"
            },
            {
                "type": "test_helpers.test_clock.created"
            },
            {
                "type": "test_helpers.test_clock.deleted"
            },
            {
                "type": "test_helpers.test_clock.internal_failure"
            },
            {
                "type": "test_helpers.test_clock.ready"
            },
            {
                "type": "three_d_secure.authentication.canceled"
            },
            {
                "type": "three_d_secure.authentication.challenge_started"
            },
            {
                "type": "three_d_secure.authentication.errored"
            },
            {
                "type": "three_d_secure.authentication.failed"
            },
            {
                "type": "three_d_secure.authentication.requires_challenge"
            },
            {
                "type": "three_d_secure.authentication.requires_submission"
            },
            {
                "type": "three_d_secure.authentication.succeeded"
            },
            {
                "type": "topup.canceled"
            },
            {
                "type": "topup.created"
            },
            {
                "type": "topup.failed"
            },
            {
                "type": "topup.reversed"
            },
            {
                "type": "topup.succeeded"
            },
            {
                "type": "transfer.created"
            },
            {
                "type": "transfer.reversed"
            },
            {
                "type": "transfer.updated"
            },
            {
                "type": "treasury.credit_reversal.created"
            },
            {
                "type": "treasury.credit_reversal.posted"
            },
            {
                "type": "treasury.debit_reversal.completed"
            },
            {
                "type": "treasury.debit_reversal.created"
            },
            {
                "type": "treasury.debit_reversal.initial_credit_granted"
            },
            {
                "type": "treasury.financial_account.closed"
            },
            {
                "type": "treasury.financial_account.created"
            },
            {
                "type": "treasury.financial_account.features_status_updated"
            },
            {
                "type": "treasury.inbound_transfer.canceled"
            },
            {
                "type": "treasury.inbound_transfer.created"
            },
            {
                "type": "treasury.inbound_transfer.failed"
            },
            {
                "type": "treasury.inbound_transfer.succeeded"
            },
            {
                "type": "treasury.outbound_payment.canceled"
            },
            {
                "type": "treasury.outbound_payment.created"
            },
            {
                "type": "treasury.outbound_payment.expected_arrival_date_updated"
            },
            {
                "type": "treasury.outbound_payment.failed"
            },
            {
                "type": "treasury.outbound_payment.posted"
            },
            {
                "type": "treasury.outbound_payment.returned"
            },
            {
                "type": "treasury.outbound_payment.tracking_details_updated"
            },
            {
                "type": "treasury.outbound_transfer.canceled"
            },
            {
                "type": "treasury.outbound_transfer.created"
            },
            {
                "type": "treasury.outbound_transfer.expected_arrival_date_updated"
            },
            {
                "type": "treasury.outbound_transfer.failed"
            },
            {
                "type": "treasury.outbound_transfer.posted"
            },
            {
                "type": "treasury.outbound_transfer.returned"
            },
            {
                "type": "treasury.outbound_transfer.tracking_details_updated"
            },
            {
                "type": "treasury.received_credit.created"
            },
            {
                "type": "treasury.received_credit.failed"
            },
            {
                "type": "treasury.received_credit.succeeded"
            },
            {
                "type": "treasury.received_debit.created"
            }
        ],
        "subscribe": {
            "credential": "api_key",
            "request": "POST /v1/webhook_endpoints",
            "body_encoding": "form",
            "body": {
                "url": "{events_url}",
                "enabled_events": "{types}"
            },
            "secret": {
                "from_response": "{secret}"
            },
            "id": "{id}",
            "unsubscribe": "DELETE /v1/webhook_endpoints/{subscription_id}",
            "response_callback_url": "url",
            "response_events": "enabled_events",
            "expect": {
                "object": "webhook_endpoint",
                "status": "enabled"
            }
        },
        "send": {
            "header": "Authorization",
            "value": "Bearer {key}"
        }
    },
    "tally": {
        "base": "https://api.tally.so",
        "types": [
            {
                "type": "FORM_RESPONSE"
            }
        ],
        "subscribe": {
            "credential": "api_key",
            "request": "POST /webhooks",
            "inputs": [
                {
                    "id": "form_id",
                    "label": "Form ID",
                    "help": "The ID of the form to send responses from."
                }
            ],
            "body": {
                "formId": "{form_id}",
                "url": "{events_url}",
                "eventTypes": "{types}",
                "signingSecret": "{secret}"
            },
            "secret": {
                "generate": true
            },
            "id": "{id}",
            "unsubscribe": "DELETE /webhooks/{subscription_id}",
            "response_callback_url": "url",
            "response_events": "eventTypes"
        },
        "send": {
            "header": "Authorization",
            "value": "Bearer {token}"
        }
    },
    "telegram": {
        "base": "https://api.telegram.org",
        "types": [
            {
                "type": "message"
            },
            {
                "type": "edited_message"
            },
            {
                "type": "channel_post"
            },
            {
                "type": "edited_channel_post"
            },
            {
                "type": "business_connection"
            },
            {
                "type": "business_message"
            },
            {
                "type": "edited_business_message"
            },
            {
                "type": "deleted_business_messages"
            },
            {
                "type": "guest_message"
            },
            {
                "type": "message_reaction"
            },
            {
                "type": "message_reaction_count"
            },
            {
                "type": "inline_query"
            },
            {
                "type": "chosen_inline_result"
            },
            {
                "type": "callback_query"
            },
            {
                "type": "widget_query"
            },
            {
                "type": "shared_widget_query"
            },
            {
                "type": "shipping_query"
            },
            {
                "type": "pre_checkout_query"
            },
            {
                "type": "purchased_paid_media"
            },
            {
                "type": "poll"
            },
            {
                "type": "poll_answer"
            },
            {
                "type": "my_chat_member"
            },
            {
                "type": "chat_member"
            },
            {
                "type": "chat_join_request"
            },
            {
                "type": "chat_boost"
            },
            {
                "type": "removed_chat_boost"
            },
            {
                "type": "managed_bot"
            },
            {
                "type": "subscription"
            },
            {
                "type": "stopped_message_generation"
            }
        ],
        "subscribe": {
            "credential": "bot_token",
            "request": "POST /setWebhook",
            "body": {
                "url": "{events_url}",
                "allowed_updates": "{types}",
                "secret_token": "{secret}"
            },
            "secret": {
                "generate": true,
                "pattern": "^[A-Za-z0-9_-]{1,256}$"
            },
            "expect": {
                "ok": true,
                "result": true
            },
            "unsubscribe": "POST /deleteWebhook"
        },
        "send": {
            "path": "/bot{token}"
        }
    },
    "typeform": {
        "base": "https://api.typeform.com",
        "types": [
            {
                "type": "form_response",
                "subscribe_as": "event_types.form_response"
            }
        ],
        "subscribe": {
            "credential": "token",
            "account_input": "form_id",
            "endpoint_input": "tag",
            "request": "PUT /forms/{form_id}/webhooks/{tag}",
            "inputs": [
                {
                    "id": "form_id",
                    "label": "Form ID",
                    "help": "Find it in your form URL: in https://mysite.typeform.com/to/u6nXL7 the form ID is u6nXL7."
                },
                {
                    "id": "tag",
                    "label": "Webhook name",
                    "help": "Use a unique tag within the form. Reusing a tag updates the existing webhook."
                }
            ],
            "types_as": "flags",
            "body": {
                "url": "{events_url}",
                "enabled": true,
                "secret": "{secret}",
                "event_types": {
                    "form_response": false,
                    "form_response_partial": false
                }
            },
            "secret": {
                "generate": true
            },
            "id": "{tag}",
            "expect": {
                "enabled": true,
                "verify_ssl": true
            },
            "unsubscribe": "DELETE /forms/{form_id}/webhooks/{subscription_id}",
            "response_callback_url": "url",
            "response_events": "event_types",
            "response_events_format": "flags"
        },
        "send": {
            "header": "Authorization",
            "value": "Bearer {token}"
        }
    },
    "vercel": {
        "base": "https://api.vercel.com",
        "types": [
            {
                "type": "deployment.canceled"
            },
            {
                "type": "deployment.check-rerequested"
            },
            {
                "type": "deployment.cleanup"
            },
            {
                "type": "deployment.created"
            },
            {
                "type": "deployment.error"
            },
            {
                "type": "deployment.integration.action.cancel"
            },
            {
                "type": "deployment.integration.action.cleanup"
            },
            {
                "type": "deployment.integration.action.start"
            },
            {
                "type": "deployment.promoted"
            },
            {
                "type": "deployment.rollback"
            },
            {
                "type": "deployment.ready"
            },
            {
                "type": "deployment.succeeded"
            },
            {
                "type": "domain.created"
            },
            {
                "type": "domain.auto-renew.changed"
            },
            {
                "type": "domain.certificate.add"
            },
            {
                "type": "domain.certificate.add.failed"
            },
            {
                "type": "domain.certificate.deleted"
            },
            {
                "type": "domain.certificate.renew"
            },
            {
                "type": "domain.certificate.renew.failed"
            },
            {
                "type": "domain.dns.records.changed"
            },
            {
                "type": "domain.renewal"
            },
            {
                "type": "domain.renewal.failed"
            },
            {
                "type": "domain.transfer-in.completed"
            },
            {
                "type": "domain.transfer-in.failed"
            },
            {
                "type": "domain.transfer-in.started"
            },
            {
                "type": "project.domain.created"
            },
            {
                "type": "project.domain.deleted"
            },
            {
                "type": "project.domain.moved"
            },
            {
                "type": "project.domain.unverified"
            },
            {
                "type": "project.domain.updated"
            },
            {
                "type": "project.domain.verified"
            },
            {
                "type": "integration-configuration.permission-upgraded"
            },
            {
                "type": "integration-configuration.removed"
            },
            {
                "type": "integration-configuration.scope-change-confirmed"
            },
            {
                "type": "integration-configuration.transferred"
            },
            {
                "type": "integration-resource.project-connected"
            },
            {
                "type": "integration-resource.project-disconnected"
            },
            {
                "type": "marketplace.invoice.created"
            },
            {
                "type": "marketplace.invoice.notpaid"
            },
            {
                "type": "marketplace.invoice.paid"
            },
            {
                "type": "marketplace.invoice.overdue"
            },
            {
                "type": "marketplace.invoice.refunded"
            },
            {
                "type": "marketplace.member.changed"
            },
            {
                "type": "alerts.triggered"
            },
            {
                "type": "project.created"
            },
            {
                "type": "project.env-variable.created"
            },
            {
                "type": "project.env-variable.updated"
            },
            {
                "type": "project.env-variable.deleted"
            },
            {
                "type": "project.removed"
            },
            {
                "type": "project.renamed"
            },
            {
                "type": "project.rolling-release.approved"
            },
            {
                "type": "project.rolling-release.completed"
            },
            {
                "type": "project.rolling-release.aborted"
            },
            {
                "type": "project.rolling-release.started"
            },
            {
                "type": "flag.created"
            },
            {
                "type": "flag.updated"
            },
            {
                "type": "flag.deleted"
            },
            {
                "type": "flag.segment.created"
            },
            {
                "type": "flag.segment.updated"
            },
            {
                "type": "flag.segment.deleted"
            },
            {
                "type": "sandbox.session.started"
            },
            {
                "type": "sandbox.session.expiring"
            },
            {
                "type": "sandbox.session.stopped"
            }
        ],
        "subscribe": {
            "credential": "access_token",
            "request": "POST /v1/webhooks",
            "body": {
                "url": "{events_url}",
                "events": "{types}"
            },
            "secret": {
                "from_response": "{secret}"
            },
            "id": "{id}",
            "unsubscribe": "DELETE /v1/webhooks/{subscription_id}",
            "response_callback_url": "url",
            "response_events": "events"
        },
        "send": {
            "header": "Authorization",
            "value": "Bearer {token}"
        }
    },
    "webflow": {
        "base": "https://api.webflow.com",
        "types": [
            {
                "type": "form_submission"
            }
        ],
        "subscribe": {
            "credential": "app",
            "request": "POST /v2/sites/{site_id}/webhooks",
            "types_as": "single",
            "require_events": true,
            "account_input": "site_id",
            "response_account": "siteId",
            "inputs": [
                {
                    "id": "site_id",
                    "label": "Site ID",
                    "pattern": "^[0-9a-fA-F]{24}$",
                    "help": "The ID of the Webflow site the webhooks are made for."
                }
            ],
            "body": {
                "triggerType": "{types}",
                "url": "{events_url}"
            },
            "id": "{id}",
            "response_callback_url": "url",
            "response_events": "triggerType",
            "response_events_format": "single",
            "secret": {
                "held": true
            },
            "unsubscribe": "DELETE /v2/webhooks/{subscription_id}"
        },
        "send": {
            "header": "Authorization",
            "value": "Bearer {token}"
        }
    },
    "zendesk": {
        "base": "https://{subdomain}.zendesk.com",
        "settings": [
            {
                "id": "subdomain",
                "label": "Zendesk subdomain",
                "placeholder": "mondocam",
                "help": "The first part of your Zendesk address. If the address is https://mondocam.zendesk.com, enter mondocam. Use your Zendesk core subdomain, not a host-mapped one.",
                "pattern": "^[A-Za-z0-9-]+$"
            }
        ],
        "types": [
            {
                "type": "zen:event-type:ticket.agent_assignment_changed"
            },
            {
                "type": "zen:event-type:ticket.created"
            }
        ],
        "subscribe": {
            "credential": "api_token",
            "account_input": "account_id",
            "account_via_signing_key": true,
            "request": "POST /api/v2/webhooks",
            "require_events": true,
            "inputs": [
                {
                    "id": "name",
                    "label": "Webhook name"
                },
                {
                    "id": "account_id",
                    "label": "Zendesk account ID",
                    "pattern": "^[1-9][0-9]*$"
                }
            ],
            "body": {
                "webhook": {
                    "name": "{name}",
                    "endpoint": "{events_url}",
                    "http_method": "POST",
                    "request_format": "json",
                    "status": "inactive",
                    "subscriptions": "{types}"
                }
            },
            "id": "{webhook.id}",
            "response_callback_url": "webhook.endpoint",
            "response_events": "webhook.subscriptions",
            "secret": {
                "retrieve": {
                    "request": "GET /api/v2/webhooks/{subscription_id}/signing_secret",
                    "field": "signing_secret.secret",
                    "expect": {
                        "signing_secret.algorithm": "SHA256"
                    }
                }
            },
            "activate": {
                "request": "PATCH /api/v2/webhooks/{subscription_id}",
                "request_media_type": "application/merge-patch+json",
                "body": {
                    "webhook": {
                        "status": "active"
                    }
                },
                "create_expect": {
                    "webhook.status": "inactive"
                },
                "response_id": "webhook.id",
                "response_callback_url": "webhook.endpoint",
                "expect": {
                    "webhook.status": "active"
                },
                "confirm": {
                    "request": "GET /api/v2/webhooks/{subscription_id}",
                    "acknowledgement_status": 204
                }
            },
            "unsubscribe": "DELETE /api/v2/webhooks/{subscription_id}"
        },
        "send": {
            "basic": {
                "username": "{email}/token",
                "password": "{api_token}"
            }
        }
    }
};
