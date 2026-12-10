export declare const subscriptions: {
    readonly agentmail: {
        readonly base: "https://{region.api}/v0";
        readonly settings: readonly [{
            readonly id: "region";
            readonly label: "AgentMail API region";
            readonly help: "Choose the region that issued your API key. AgentMail offers the EU region on its Enterprise plan. Use https://api.agentmail.eu/v0 with an EU key.";
            readonly default: "us";
            readonly choices: readonly [{
                readonly value: "us";
                readonly label: "United States";
                readonly hosts: {
                    readonly api: "api.agentmail.to";
                };
                readonly surfaces: readonly ["api"];
            }, {
                readonly value: "eu";
                readonly label: "European Union";
                readonly hosts: {
                    readonly api: "api.agentmail.eu";
                };
                readonly surfaces: readonly ["api"];
            }];
        }];
        readonly types: readonly [{
            readonly type: "message.received";
        }, {
            readonly type: "message.sent";
        }, {
            readonly type: "message.delivered";
        }, {
            readonly type: "message.bounced";
        }, {
            readonly type: "message.complained";
        }, {
            readonly type: "message.rejected";
        }, {
            readonly type: "message.opened";
        }, {
            readonly type: "domain.verified";
        }];
        readonly subscribe: {
            readonly credential: "api_key";
            readonly request: "POST /webhooks";
            readonly require_events: true;
            readonly body: {
                readonly url: "{events_url}";
                readonly event_types: "{types}";
            };
            readonly secret: {
                readonly from_response: "{secret}";
            };
            readonly expect: {
                readonly enabled: true;
            };
            readonly id: "{webhook_id}";
            readonly unsubscribe: "DELETE /webhooks/{subscription_id}";
        };
        readonly send: {
            readonly header: "Authorization";
            readonly value: "Bearer {token}";
        };
    };
    readonly airtable: {
        readonly base: "https://api.airtable.com";
        readonly types: readonly [{
            readonly type: "changes";
        }];
        readonly subscribe: {
            readonly credential: "token";
            readonly request: "POST /v0/bases/{baseId}/webhooks";
            readonly inputs: readonly [{
                readonly id: "baseId";
                readonly label: "Base ID";
            }];
            readonly body: {
                readonly notificationUrl: "{events_url}";
                readonly specification: {
                    readonly options: {
                        readonly filters: {
                            readonly dataTypes: readonly ["tableData"];
                        };
                    };
                };
            };
            readonly secret: {
                readonly from_response: "{macSecretBase64}";
            };
            readonly id: "{id}";
            readonly unsubscribe: "DELETE /v0/bases/{baseId}/webhooks/{subscription_id}";
            readonly lasts_seconds: 604800;
            readonly expires_at: "{expirationTime}";
            readonly renew: {
                readonly request: "POST /v0/bases/{baseId}/webhooks/{subscription_id}/refresh";
            };
        };
        readonly send: {
            readonly header: "Authorization";
            readonly value: "Bearer {token}";
        };
    };
    readonly ashby: {
        readonly base: "https://api.ashbyhq.com";
        readonly types: readonly [{
            readonly type: "applicationSubmit";
        }, {
            readonly type: "applicationUpdate";
        }, {
            readonly type: "candidateHire";
        }, {
            readonly type: "candidateStageChange";
        }, {
            readonly type: "candidateDelete";
        }, {
            readonly type: "candidateMerge";
        }, {
            readonly type: "candidateRecentEmailMessagesUpdated";
        }, {
            readonly type: "interviewPlanTransition";
        }, {
            readonly type: "interviewScheduleCreate";
        }, {
            readonly type: "interviewScheduleUpdate";
        }, {
            readonly type: "jobCreate";
        }, {
            readonly type: "jobUpdate";
        }, {
            readonly type: "jobPostingUpdate";
        }, {
            readonly type: "jobPostingPublish";
        }, {
            readonly type: "jobPostingUnpublish";
        }, {
            readonly type: "jobPostingDelete";
        }, {
            readonly type: "openingCreate";
        }, {
            readonly type: "openingUpdate";
        }, {
            readonly type: "openingDelete";
        }, {
            readonly type: "offerCreate";
        }, {
            readonly type: "offerUpdate";
        }, {
            readonly type: "offerDelete";
        }, {
            readonly type: "pushToHRIS";
        }, {
            readonly type: "surveySubmit";
        }, {
            readonly type: "signatureRequestUpdate";
        }, {
            readonly type: "takeHomeAssignmentAssigned";
        }, {
            readonly type: "takeHomeAssignmentCancelled";
        }, {
            readonly type: "takeHomeAssignmentCompleted";
        }, {
            readonly type: "takeHomeAssignmentSubmitted";
        }];
        readonly subscribe: {
            readonly credential: "api_key";
            readonly request: "POST /webhook.create";
            readonly require_events: true;
            readonly types_as: "single";
            readonly body: {
                readonly webhookType: "{types}";
                readonly requestUrl: "{events_url}";
                readonly secretToken: "{secret}";
            };
            readonly id: "{results.id}";
            readonly expect: {
                readonly success: true;
                readonly "results.enabled": true;
            };
            readonly response_callback_url: "results.requestUrl";
            readonly response_events: "results.webhookType";
            readonly response_events_format: "single";
            readonly secret: {
                readonly generate: true;
            };
            readonly unsubscribe: "POST /webhook.delete";
            readonly unsubscribe_body: {
                readonly webhookId: "{subscription_id}";
            };
            readonly unsubscribe_response_id: "results.webhookId";
            readonly unsubscribe_expect: {
                readonly success: true;
            };
        };
        readonly provisioningAcknowledgement: true;
        readonly send: {
            readonly basic: {
                readonly username: "{key}";
                readonly password: "";
            };
        };
        readonly headers: {
            readonly "ashby-version": "2026-01-01";
        };
    };
    readonly attio: {
        readonly base: "https://api.attio.com";
        readonly types: readonly [{
            readonly type: "activity.created";
        }, {
            readonly type: "activity.updated";
        }, {
            readonly type: "activity.deleted";
        }, {
            readonly type: "activity-attribute.created";
        }, {
            readonly type: "activity-attribute.updated";
        }, {
            readonly type: "activity-record.created";
        }, {
            readonly type: "activity-record.deleted";
        }, {
            readonly type: "call-recording.created";
        }, {
            readonly type: "comment.created";
        }, {
            readonly type: "comment.resolved";
        }, {
            readonly type: "comment.unresolved";
        }, {
            readonly type: "comment.deleted";
        }, {
            readonly type: "list.created";
        }, {
            readonly type: "list.updated";
        }, {
            readonly type: "list.deleted";
        }, {
            readonly type: "list-attribute.created";
        }, {
            readonly type: "list-attribute.updated";
        }, {
            readonly type: "list-entry.created";
        }, {
            readonly type: "list-entry.updated";
        }, {
            readonly type: "list-entry.deleted";
        }, {
            readonly type: "object-attribute.created";
        }, {
            readonly type: "object-attribute.updated";
        }, {
            readonly type: "note.created";
        }, {
            readonly type: "note.updated";
        }, {
            readonly type: "note.deleted";
        }, {
            readonly type: "note-content.updated";
        }, {
            readonly type: "record.created";
        }, {
            readonly type: "record.merged";
        }, {
            readonly type: "record.updated";
        }, {
            readonly type: "record.deleted";
        }, {
            readonly type: "task.created";
        }, {
            readonly type: "task.updated";
        }, {
            readonly type: "task.deleted";
        }, {
            readonly type: "workspace-member.created";
        }];
        readonly subscribe: {
            readonly credential: "api_key";
            readonly request: "POST /v2/webhooks";
            readonly require_events: true;
            readonly types_as: {
                readonly item_field: "event_type";
            };
            readonly body: {
                readonly data: {
                    readonly target_url: "{events_url}";
                    readonly subscriptions: "{types}";
                };
            };
            readonly secret: {
                readonly from_response: "{data.secret}";
            };
            readonly id: "{data.id.webhook_id}";
            readonly unsubscribe: "DELETE /v2/webhooks/{subscription_id}";
            readonly expect: {
                readonly "data.status": "active";
            };
            readonly response_callback_url: "data.target_url";
            readonly response_events: "data.subscriptions";
            readonly response_events_format: {
                readonly item_field: "event_type";
            };
        };
        readonly send: {
            readonly header: "Authorization";
            readonly value: "Bearer {token}";
        };
    };
    readonly bamboohr: {
        readonly base: "https://{subdomain}.bamboohr.com";
        readonly settings: readonly [{
            readonly id: "subdomain";
            readonly label: "BambooHR company domain";
            readonly placeholder: "mycompany";
            readonly help: "The text before .bamboohr.com in your company's BambooHR address. If the address is https://mycompany.bamboohr.com, enter mycompany.";
            readonly pattern: "^[A-Za-z0-9-]+$";
        }];
        readonly types: readonly [{
            readonly type: "employee.created";
        }, {
            readonly type: "employee.deleted";
        }];
        readonly subscribe: {
            readonly credential: "api_key";
            readonly request: "POST /api/v1/webhooks";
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
        };
        readonly send: {
            readonly basic: {
                readonly username: "{key}";
                readonly password: "x";
            };
        };
    };
    readonly bitbucket: {
        readonly base: "https://api.bitbucket.org";
        readonly types: readonly [{
            readonly type: "repo:push";
        }, {
            readonly type: "repo:fork";
        }, {
            readonly type: "repo:updated";
        }, {
            readonly type: "repo:transfer";
        }, {
            readonly type: "repo:commit_comment_created";
        }, {
            readonly type: "repo:commit_status_created";
        }, {
            readonly type: "repo:commit_status_updated";
        }, {
            readonly type: "repo:deleted";
        }, {
            readonly type: "issue:created";
        }, {
            readonly type: "issue:updated";
        }, {
            readonly type: "issue:comment_created";
        }, {
            readonly type: "pullrequest:created";
        }, {
            readonly type: "pullrequest:updated";
        }, {
            readonly type: "pullrequest:changes_request_created";
        }, {
            readonly type: "pullrequest:changes_request_removed";
        }, {
            readonly type: "pullrequest:approved";
        }, {
            readonly type: "pullrequest:unapproved";
        }, {
            readonly type: "pullrequest:fulfilled";
        }, {
            readonly type: "pullrequest:rejected";
        }, {
            readonly type: "pullrequest:comment_created";
        }, {
            readonly type: "pullrequest:comment_updated";
        }, {
            readonly type: "pullrequest:comment_deleted";
        }, {
            readonly type: "pullrequest:comment_resolved";
        }, {
            readonly type: "pullrequest:comment_reopened";
        }, {
            readonly type: "pipeline:span_created";
        }];
        readonly subscribe: {
            readonly credential: "api_token";
            readonly request: "POST /2.0/repositories/{workspace}/{repo_slug}/hooks";
            readonly inputs: readonly [{
                readonly id: "workspace";
                readonly label: "Workspace";
                readonly help: "The workspace ID (slug), as in bitbucket.org/WORKSPACE/repository.";
            }, {
                readonly id: "repo_slug";
                readonly label: "Repository slug";
                readonly help: "The repository's slug, as in bitbucket.org/workspace/REPOSITORY.";
            }];
            readonly body: {
                readonly url: "{events_url}";
                readonly active: true;
                readonly secret: "{secret}";
                readonly events: "{types}";
            };
            readonly secret: {
                readonly generate: true;
            };
            readonly id: "{uuid}";
            readonly unsubscribe: "DELETE /2.0/repositories/{workspace}/{repo_slug}/hooks/{subscription_id}";
            readonly response_callback_url: "url";
            readonly response_events: "events";
            readonly expect: {
                readonly active: true;
                readonly secret_set: true;
                readonly subject_type: "repository";
            };
        };
        readonly send: {
            readonly header: "Authorization";
            readonly value: "Bearer {token}";
        };
    };
    readonly box: {
        readonly base: "https://api.box.com";
        readonly types: readonly [{
            readonly type: "COLLABORATION.CREATED";
        }, {
            readonly type: "COLLABORATION.ACCEPTED";
        }, {
            readonly type: "COLLABORATION.REJECTED";
        }, {
            readonly type: "COLLABORATION.REMOVED";
        }, {
            readonly type: "COLLABORATION.UPDATED";
        }, {
            readonly type: "FILE.UPLOADED";
        }, {
            readonly type: "FOLDER.CREATED";
        }, {
            readonly type: "FOLDER.RENAMED";
        }, {
            readonly type: "FOLDER.DOWNLOADED";
        }, {
            readonly type: "FOLDER.RESTORED";
        }, {
            readonly type: "FOLDER.DELETED";
        }, {
            readonly type: "FOLDER.COPIED";
        }, {
            readonly type: "FOLDER.MOVED";
        }, {
            readonly type: "FOLDER.TRASHED";
        }, {
            readonly type: "DOCGEN_DOCUMENT_GENERATION_FAILED";
        }, {
            readonly type: "DOCGEN_DOCUMENT_GENERATION_STARTED";
        }, {
            readonly type: "DOCGEN_DOCUMENT_GENERATION_SUCCEEDED";
        }, {
            readonly type: "COMMENT.CREATED";
        }, {
            readonly type: "COMMENT.UPDATED";
        }, {
            readonly type: "COMMENT.DELETED";
        }, {
            readonly type: "FILE.PREVIEWED";
        }, {
            readonly type: "FILE.DOWNLOADED";
        }, {
            readonly type: "FILE.TRASHED";
        }, {
            readonly type: "FILE.DELETED";
        }, {
            readonly type: "FILE.RESTORED";
        }, {
            readonly type: "FILE.COPIED";
        }, {
            readonly type: "FILE.MOVED";
        }, {
            readonly type: "FILE.LOCKED";
        }, {
            readonly type: "FILE.UNLOCKED";
        }, {
            readonly type: "FILE.RENAMED";
        }, {
            readonly type: "METADATA_INSTANCE.CREATED";
        }, {
            readonly type: "METADATA_INSTANCE.UPDATED";
        }, {
            readonly type: "METADATA_INSTANCE.DELETED";
        }, {
            readonly type: "SHARED_LINK.DELETED";
        }, {
            readonly type: "SHARED_LINK.CREATED";
        }, {
            readonly type: "SHARED_LINK.UPDATED";
        }, {
            readonly type: "TASK_ASSIGNMENT.CREATED";
        }, {
            readonly type: "TASK_ASSIGNMENT.UPDATED";
        }, {
            readonly type: "SIGN_REQUEST.COMPLETED";
        }, {
            readonly type: "SIGN_REQUEST.DECLINED";
        }, {
            readonly type: "SIGN_REQUEST.EXPIRED";
        }, {
            readonly type: "SIGN_REQUEST.SIGNER_EMAIL_BOUNCED";
        }, {
            readonly type: "SIGN_REQUEST.SIGNER_SIGNED";
        }, {
            readonly type: "SIGN_REQUEST.SIGNATURE_REQUESTED";
        }, {
            readonly type: "SIGN_REQUEST.ERROR_FINALIZING";
        }, {
            readonly type: "WEBHOOK.DELETED";
        }];
        readonly subscribe: {
            readonly credential: "oauth_app";
            readonly request: "POST /2.0/webhooks";
            readonly inputs: readonly [{
                readonly id: "target_id";
                readonly label: "File or folder ID";
                readonly pattern: "^[1-9][0-9]*$";
                readonly help: "The ID of the file or folder to watch; Box does not allow a webhook on the root folder (ID 0). Webhooks on a folder also cover its sub-folders.";
            }, {
                readonly id: "target_type";
                readonly label: "Item type";
                readonly placeholder: "folder";
                readonly pattern: "^(file|folder)$";
                readonly help: "Enter file or folder.";
            }];
            readonly body: {
                readonly target: {
                    readonly id: "{target_id}";
                    readonly type: "{target_type}";
                };
                readonly address: "{events_url}";
                readonly triggers: "{types}";
            };
            readonly secret: {
                readonly held: true;
            };
            readonly id: "{id}";
            readonly unsubscribe: "DELETE /2.0/webhooks/{subscription_id}";
            readonly response_callback_url: "address";
            readonly response_events: "triggers";
            readonly expect: {
                readonly type: "webhook";
            };
        };
    };
    readonly calcom: {
        readonly base: "https://api.cal.com";
        readonly types: readonly [{
            readonly type: "BOOKING_CREATED";
        }, {
            readonly type: "BOOKING_PAYMENT_INITIATED";
        }, {
            readonly type: "BOOKING_PAID";
        }, {
            readonly type: "BOOKING_RESCHEDULED";
        }, {
            readonly type: "BOOKING_REQUESTED";
        }, {
            readonly type: "BOOKING_CANCELLED";
        }, {
            readonly type: "BOOKING_REJECTED";
        }, {
            readonly type: "BOOKING_SEAT_REJECTED";
        }, {
            readonly type: "BOOKING_NO_SHOW_UPDATED";
        }, {
            readonly type: "BOOKING_LOCATION_UPDATED";
        }, {
            readonly type: "BOOKING_TITLE_UPDATED";
        }, {
            readonly type: "BOOKING_REASSIGNED";
        }, {
            readonly type: "BOOKING_SEAT_ACCEPTED";
        }, {
            readonly type: "FORM_SUBMITTED";
        }, {
            readonly type: "MEETING_ENDED";
        }, {
            readonly type: "MEETING_STARTED";
        }, {
            readonly type: "RECORDING_READY";
        }, {
            readonly type: "INSTANT_MEETING";
        }, {
            readonly type: "INSTANT_MEETING_ACCEPTED";
        }, {
            readonly type: "RECORDING_TRANSCRIPTION_GENERATED";
        }, {
            readonly type: "OOO_CREATED";
        }, {
            readonly type: "AFTER_HOSTS_CAL_VIDEO_NO_SHOW";
        }, {
            readonly type: "AFTER_GUESTS_CAL_VIDEO_NO_SHOW";
        }, {
            readonly type: "FORM_SUBMITTED_NO_EVENT";
        }, {
            readonly type: "ROUTING_FORM_FALLBACK_HIT";
        }, {
            readonly type: "DELEGATION_CREDENTIAL_ERROR";
        }, {
            readonly type: "WRONG_ASSIGNMENT_REPORT";
        }, {
            readonly type: "DELEGATION_CREDENTIAL_SECRET_ROTATION_FAILED";
        }, {
            readonly type: "DELEGATION_CREDENTIAL_ROTATION_REQUIRED";
        }, {
            readonly type: "DELEGATION_CREDENTIAL_SECRET_ROTATED";
        }, {
            readonly type: "CALENDAR_ENTRY_REJECTED";
        }, {
            readonly type: "CAL_EVENT_REGISTRATION_REQUESTED";
        }, {
            readonly type: "CAL_EVENT_REGISTRATION_CONFIRMED";
        }, {
            readonly type: "CAL_EVENT_REGISTRATION_WAITLISTED";
        }, {
            readonly type: "CAL_EVENT_REGISTRATION_DECLINED";
        }, {
            readonly type: "CAL_EVENT_REGISTRATION_CANCELLED";
        }, {
            readonly type: "SEQUENCE_BOOKING_CREATED";
        }];
        readonly subscribe: {
            readonly credential: "api_key";
            readonly request: "POST /v2/webhooks";
            readonly body: {
                readonly active: true;
                readonly subscriberUrl: "{events_url}";
                readonly triggers: "{types}";
                readonly secret: "{secret}";
            };
            readonly secret: {
                readonly generate: true;
            };
            readonly id: "{data.id}";
            readonly unsubscribe: "DELETE /v2/webhooks/{subscription_id}";
            readonly response_callback_url: "data.subscriberUrl";
            readonly response_events: "data.triggers";
            readonly expect: {
                readonly status: "success";
                readonly "data.active": true;
            };
        };
        readonly send: {
            readonly header: "Authorization";
            readonly value: "Bearer {token}";
        };
    };
    readonly circleci: {
        readonly base: "https://circleci.com";
        readonly types: readonly [{
            readonly type: "workflow-completed";
        }, {
            readonly type: "job-completed";
        }];
        readonly subscribe: {
            readonly credential: "api_token";
            readonly request: "POST /api/v2/webhook";
            readonly inputs: readonly [{
                readonly id: "project_id";
                readonly label: "Project ID";
            }, {
                readonly id: "name";
                readonly label: "Webhook name";
            }];
            readonly body: {
                readonly name: "{name}";
                readonly events: "{types}";
                readonly url: "{events_url}";
                readonly "verify-tls": true;
                readonly "signing-secret": "{secret}";
                readonly scope: {
                    readonly id: "{project_id}";
                    readonly type: "project";
                };
            };
            readonly secret: {
                readonly generate: true;
            };
            readonly id: "{id}";
            readonly unsubscribe: "DELETE /api/v2/webhook/{subscription_id}";
            readonly response_callback_url: "url";
            readonly response_events: "events";
        };
        readonly send: {
            readonly header: "Circle-Token";
            readonly value: "{token}";
        };
    };
    readonly clickfunnels: {
        readonly base: "https://{subdomain}.myclickfunnels.com";
        readonly settings: readonly [{
            readonly id: "subdomain";
            readonly label: "ClickFunnels team or workspace subdomain";
            readonly help: "Enter the subdomain of the team or workspace you use to access the API.";
            readonly placeholder: "myteam";
            readonly pattern: "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$";
        }, {
            readonly id: "workspace_id";
            readonly label: "Workspace ID";
            readonly help: "Enter the numeric ID for the workspace the token can read.";
            readonly placeholder: "12345";
            readonly pattern: "^[1-9][0-9]{0,15}$";
        }];
        readonly types: readonly [{
            readonly type: "survey_workflow_run.completed";
        }];
        readonly subscribe: {
            readonly credential: "token";
            readonly request: "POST /api/v2/workspaces/{workspace_id}/webhooks/outgoing/endpoints";
            readonly account_input: "workspace_id";
            readonly require_events: true;
            readonly inputs: readonly [{
                readonly id: "workspace_id";
                readonly label: "Workspace ID";
                readonly pattern: "^[1-9][0-9]{0,15}$";
            }, {
                readonly id: "name";
                readonly label: "Webhook name";
            }];
            readonly body: {
                readonly webhooks_outgoing_endpoint: {
                    readonly url: "{events_url}";
                    readonly name: "{name}";
                    readonly event_type_ids: "{types}";
                };
            };
            readonly secret: {
                readonly from_response: "{webhook_secret}";
            };
            readonly expect: {
                readonly api_version: 2;
            };
            readonly id: "{id}";
            readonly unsubscribe: "DELETE /api/v2/webhooks/outgoing/endpoints/{subscription_id}";
            readonly response_callback_url: "url";
            readonly response_events: "event_type_ids";
        };
        readonly send: {
            readonly header: "Authorization";
            readonly value: "Bearer {token}";
        };
        readonly headers: {
            readonly "user-agent": "integrations-client";
        };
    };
    readonly clickup: {
        readonly base: "https://api.clickup.com";
        readonly types: readonly [{
            readonly type: "taskCreated";
        }, {
            readonly type: "taskUpdated";
        }, {
            readonly type: "taskDeleted";
        }, {
            readonly type: "taskPriorityUpdated";
        }, {
            readonly type: "taskStatusUpdated";
        }, {
            readonly type: "taskAssigneeUpdated";
        }, {
            readonly type: "taskDueDateUpdated";
        }, {
            readonly type: "taskTagUpdated";
        }, {
            readonly type: "taskMoved";
        }, {
            readonly type: "taskCommentPosted";
        }, {
            readonly type: "taskCommentUpdated";
        }, {
            readonly type: "taskTimeEstimateUpdated";
        }, {
            readonly type: "taskTimeTrackedUpdated";
        }, {
            readonly type: "listCreated";
        }, {
            readonly type: "listUpdated";
        }, {
            readonly type: "listDeleted";
        }, {
            readonly type: "folderCreated";
        }, {
            readonly type: "folderUpdated";
        }, {
            readonly type: "folderDeleted";
        }, {
            readonly type: "spaceCreated";
        }, {
            readonly type: "spaceUpdated";
        }, {
            readonly type: "spaceDeleted";
        }, {
            readonly type: "goalCreated";
        }, {
            readonly type: "goalUpdated";
        }, {
            readonly type: "goalDeleted";
        }, {
            readonly type: "keyResultCreated";
        }, {
            readonly type: "keyResultUpdated";
        }, {
            readonly type: "keyResultDeleted";
        }];
        readonly subscribe: {
            readonly credential: "token";
            readonly request: "POST /api/v2/team/{team_id}/webhook";
            readonly inputs: readonly [{
                readonly id: "team_id";
                readonly label: "Workspace ID";
                readonly help: "The Workspace the webhook is made in (a team in the API).";
            }];
            readonly body: {
                readonly endpoint: "{events_url}";
                readonly events: "{types}";
            };
            readonly secret: {
                readonly from_response: "{webhook.secret}";
            };
            readonly id: "{id}";
            readonly unsubscribe: "DELETE /api/v2/webhook/{subscription_id}";
            readonly response_callback_url: "webhook.endpoint";
            readonly response_events: "webhook.events";
        };
        readonly send: {
            readonly header: "Authorization";
            readonly value: "{token}";
        };
    };
    readonly copper: {
        readonly base: "https://api.copper.com/developer_api/v1";
        readonly settings: readonly [{
            readonly id: "user_email";
            readonly label: "Copper API key owner's email";
            readonly placeholder: "owner@example.com";
            readonly pattern: "^[^@\\s]+@[^@\\s]+$";
            readonly help: "Use the email address of the Copper administrator who generated the API key.";
        }];
        readonly types: readonly [{
            readonly type: "lead.update";
        }];
        readonly subscribe: {
            readonly credential: "api_key";
            readonly request: "POST /webhooks";
            readonly body: {
                readonly target: "{events_url}";
                readonly type: "lead";
                readonly event: "update";
                readonly secret: {
                    readonly secret: "{secret}";
                };
                readonly custom_field_computed_values: false;
            };
            readonly secret: {
                readonly generate: true;
            };
            readonly expect: {
                readonly type: "lead";
                readonly event: "update";
            };
            readonly id: "{id}";
            readonly unsubscribe: "DELETE /webhooks/{subscription_id}";
            readonly response_callback_url: "target";
        };
        readonly send: {
            readonly header: "X-PW-AccessToken";
            readonly value: "{token}";
        };
        readonly headers: {
            readonly "content-type": "application/json";
            readonly "x-pw-application": "developer_api";
            readonly "x-pw-useremail": "{user_email}";
        };
    };
    readonly figma: {
        readonly base: "https://{version.api}";
        readonly settings: readonly [{
            readonly id: "version";
            readonly label: "Version";
            readonly choices: readonly [{
                readonly value: "common";
                readonly label: "Figma";
                readonly hosts: {
                    readonly api: "api.figma.com";
                    readonly mcp: "mcp.figma.com";
                };
            }, {
                readonly value: "government";
                readonly label: "Figma for Government";
                readonly hosts: {
                    readonly api: "api.figma-gov.com";
                    readonly mcp: "mcp.figma-gov.com";
                };
            }];
        }];
        readonly types: readonly [{
            readonly type: "FILE_UPDATE";
        }, {
            readonly type: "FILE_DELETE";
        }, {
            readonly type: "FILE_VERSION_UPDATE";
        }, {
            readonly type: "LIBRARY_PUBLISH";
        }, {
            readonly type: "FILE_COMMENT";
        }, {
            readonly type: "DEV_MODE_STATUS_UPDATE";
        }];
        readonly subscribe: {
            readonly credential: "token";
            readonly request: "POST /v2/webhooks";
            readonly types_as: "single";
            readonly require_events: true;
            readonly inputs: readonly [{
                readonly id: "context";
                readonly label: "Where the webhook is attached";
                readonly help: "One of team, project (Figma's word for a folder) or file.";
                readonly placeholder: "team";
                readonly pattern: "^(team|project|file)$";
            }, {
                readonly id: "context_id";
                readonly label: "Id of that team, folder or file";
            }];
            readonly secret: {
                readonly generate: {
                    readonly max_length: 100;
                };
            };
            readonly body: {
                readonly context: "{context}";
                readonly context_id: "{context_id}";
                readonly endpoint: "{events_url}";
                readonly event_type: "{types}";
                readonly passcode: "{secret}";
                readonly status: "PAUSED";
            };
            readonly id: "{id}";
            readonly response_callback_url: "endpoint";
            readonly response_events: "event_type";
            readonly response_events_format: "single";
            readonly activate: {
                readonly request: "PUT /v2/webhooks/{subscription_id}";
                readonly body: {
                    readonly status: "ACTIVE";
                };
                readonly create_expect: {
                    readonly status: "PAUSED";
                };
                readonly expect: {
                    readonly status: "ACTIVE";
                };
                readonly response_id: "id";
                readonly response_callback_url: "endpoint";
            };
            readonly unsubscribe: "DELETE /v2/webhooks/{subscription_id}";
            readonly unsubscribe_response_id: "id";
        };
        readonly send: {
            readonly header: "X-Figma-Token";
            readonly value: "{token}";
        };
    };
    readonly github: {
        readonly base: "https://api.github.com";
        readonly types: readonly [{
            readonly type: "branch_protection_configuration";
        }, {
            readonly type: "branch_protection_rule";
        }, {
            readonly type: "check_run";
        }, {
            readonly type: "check_suite";
        }, {
            readonly type: "code_scanning_alert";
        }, {
            readonly type: "commit_comment";
        }, {
            readonly type: "create";
        }, {
            readonly type: "custom_property";
        }, {
            readonly type: "custom_property_values";
        }, {
            readonly type: "delete";
        }, {
            readonly type: "dependabot_alert";
        }, {
            readonly type: "deploy_key";
        }, {
            readonly type: "deployment";
        }, {
            readonly type: "deployment_protection_rule";
        }, {
            readonly type: "deployment_review";
        }, {
            readonly type: "deployment_status";
        }, {
            readonly type: "discussion";
        }, {
            readonly type: "discussion_comment";
        }, {
            readonly type: "fork";
        }, {
            readonly type: "github_app_authorization";
        }, {
            readonly type: "gollum";
        }, {
            readonly type: "installation";
        }, {
            readonly type: "installation_repositories";
        }, {
            readonly type: "installation_target";
        }, {
            readonly type: "issue_comment";
        }, {
            readonly type: "issue_dependencies";
        }, {
            readonly type: "issue_relates_to";
        }, {
            readonly type: "issues";
        }, {
            readonly type: "label";
        }, {
            readonly type: "marketplace_purchase";
        }, {
            readonly type: "member";
        }, {
            readonly type: "membership";
        }, {
            readonly type: "merge_group";
        }, {
            readonly type: "meta";
        }, {
            readonly type: "milestone";
        }, {
            readonly type: "org_block";
        }, {
            readonly type: "organization";
        }, {
            readonly type: "package";
        }, {
            readonly type: "page_build";
        }, {
            readonly type: "personal_access_token_request";
        }, {
            readonly type: "project";
        }, {
            readonly type: "project_card";
        }, {
            readonly type: "project_column";
        }, {
            readonly type: "projects_v2";
        }, {
            readonly type: "projects_v2_item";
        }, {
            readonly type: "projects_v2_status_update";
        }, {
            readonly type: "public";
        }, {
            readonly type: "pull_request";
        }, {
            readonly type: "pull_request_review";
        }, {
            readonly type: "pull_request_review_comment";
        }, {
            readonly type: "pull_request_review_thread";
        }, {
            readonly type: "push";
        }, {
            readonly type: "registry_package";
        }, {
            readonly type: "release";
        }, {
            readonly type: "repository";
        }, {
            readonly type: "repository_advisory";
        }, {
            readonly type: "repository_dispatch";
        }, {
            readonly type: "repository_import";
        }, {
            readonly type: "repository_ruleset";
        }, {
            readonly type: "repository_vulnerability_alert";
        }, {
            readonly type: "secret_scanning_alert";
        }, {
            readonly type: "secret_scanning_alert_location";
        }, {
            readonly type: "secret_scanning_scan";
        }, {
            readonly type: "security_advisory";
        }, {
            readonly type: "security_and_analysis";
        }, {
            readonly type: "sponsorship";
        }, {
            readonly type: "star";
        }, {
            readonly type: "status";
        }, {
            readonly type: "sub_issues";
        }, {
            readonly type: "team";
        }, {
            readonly type: "team_add";
        }, {
            readonly type: "watch";
        }, {
            readonly type: "workflow_dispatch";
        }, {
            readonly type: "workflow_job";
        }, {
            readonly type: "workflow_run";
        }];
        readonly subscribe: {
            readonly credential: "token";
            readonly request: "POST /repos/{owner}/{repo}/hooks";
            readonly inputs: readonly [{
                readonly id: "owner";
                readonly label: "Repository owner";
                readonly help: "The account that owns the repository, as in github.com/OWNER/repository.";
            }, {
                readonly id: "repo";
                readonly label: "Repository name";
                readonly help: "The repository's name, without .git.";
            }];
            readonly body: {
                readonly name: "web";
                readonly active: true;
                readonly events: "{types}";
                readonly config: {
                    readonly url: "{events_url}";
                    readonly content_type: "json";
                    readonly secret: "{secret}";
                };
            };
            readonly secret: {
                readonly generate: true;
            };
            readonly id: "{id}";
            readonly unsubscribe: "DELETE /repos/{owner}/{repo}/hooks/{subscription_id}";
            readonly response_callback_url: "config.url";
            readonly response_events: "events";
        };
        readonly send: {
            readonly header: "Authorization";
            readonly value: "Bearer {token}";
        };
    };
    readonly granola: {
        readonly base: "https://public-api.granola.ai/v1";
        readonly types: readonly [{
            readonly type: "note.generated";
        }, {
            readonly type: "note.edited";
        }, {
            readonly type: "note.access_granted";
        }];
        readonly subscribe: {
            readonly credential: "api_key";
            readonly request: "POST /webhook-endpoints";
            readonly require_events: true;
            readonly inputs: readonly [{
                readonly id: "scope";
                readonly label: "Granola note scope";
                readonly pattern: "^(?:personal|public|workspace)$";
                readonly help: "Enter personal or public for a personal API key, or workspace for a workspace key.";
            }];
            readonly body: {
                readonly url: "{events_url}";
                readonly scopes: readonly ["{scope}"];
                readonly events: "{types}";
            };
            readonly secret: {
                readonly from_response: "{signing_secret}";
            };
            readonly id: "{id}";
            readonly expect: {
                readonly object: "webhook_endpoint";
                readonly enabled: true;
            };
            readonly unsubscribe: "DELETE /webhook-endpoints/{subscription_id}";
        };
        readonly send: {
            readonly header: "Authorization";
            readonly value: "Bearer {token}";
        };
    };
    readonly kit: {
        readonly base: "https://api.kit.com";
        readonly types: readonly [{
            readonly type: "subscriber.created";
        }, {
            readonly type: "subscriber.activated";
        }, {
            readonly type: "tag.created";
        }];
        readonly subscribe: {
            readonly credential: "api_key";
            readonly request: "POST /v4/webhook_endpoints";
            readonly body: {
                readonly url: "{events_url}";
                readonly events: "{types}";
            };
            readonly secret: {
                readonly from_response: "{webhook_endpoint.secret}";
            };
            readonly id: "{webhook_endpoint.id}";
            readonly unsubscribe: "DELETE /v4/webhook_endpoints/{subscription_id}";
            readonly response_callback_url: "webhook_endpoint.url";
            readonly response_events: "webhook_endpoint.events";
            readonly expect: {
                readonly "webhook_endpoint.status": "active";
            };
        };
        readonly send: {
            readonly header: "X-Kit-Api-Key";
            readonly value: "{key}";
        };
    };
    readonly launchdarkly: {
        readonly base: "https://{host}";
        readonly settings: readonly [{
            readonly id: "host";
            readonly label: "LaunchDarkly instance";
            readonly placeholder: "app.launchdarkly.com";
            readonly help: "The host of your LaunchDarkly instance, which is the base URI of its REST API; app.launchdarkly.com for the commercial instance, app.eu.launchdarkly.com for the EU instance or app.launchdarkly.us for the federal instance. The hosted MCP server is not available on the EU and federal instances.";
            readonly host: {
                readonly suffixes: readonly ["app.launchdarkly.com", "app.eu.launchdarkly.com", "app.launchdarkly.us"];
            };
        }];
        readonly subscribe: {
            readonly credential: "api_token";
            readonly request: "POST /api/v2/webhooks";
            readonly body: {
                readonly url: "{events_url}";
                readonly sign: true;
                readonly on: true;
            };
            readonly secret: {
                readonly from_response: "{secret}";
            };
            readonly id: "{_id}";
            readonly unsubscribe: "DELETE /api/v2/webhooks/{subscription_id}";
            readonly response_callback_url: "url";
        };
        readonly send: {
            readonly header: "Authorization";
            readonly value: "{token}";
        };
    };
    readonly lemonsqueezy: {
        readonly base: "https://api.lemonsqueezy.com";
        readonly types: readonly [{
            readonly type: "order_created";
        }, {
            readonly type: "order_refunded";
        }, {
            readonly type: "customer_updated";
        }, {
            readonly type: "subscription_created";
        }, {
            readonly type: "subscription_updated";
        }, {
            readonly type: "subscription_cancelled";
        }, {
            readonly type: "subscription_resumed";
        }, {
            readonly type: "subscription_expired";
        }, {
            readonly type: "subscription_paused";
        }, {
            readonly type: "subscription_unpaused";
        }, {
            readonly type: "subscription_payment_success";
        }, {
            readonly type: "subscription_payment_failed";
        }, {
            readonly type: "subscription_payment_recovered";
        }, {
            readonly type: "subscription_payment_refunded";
        }, {
            readonly type: "license_key_created";
        }, {
            readonly type: "license_key_updated";
        }, {
            readonly type: "affiliate_activated";
        }];
        readonly subscribe: {
            readonly credential: "api_key";
            readonly request: "POST /v1/webhooks";
            readonly require_events: true;
            readonly inputs: readonly [{
                readonly id: "store_id";
                readonly label: "Store ID";
                readonly help: "The ID of the store the webhook belongs to, as listed by GET /v1/stores.";
            }];
            readonly body: {
                readonly data: {
                    readonly type: "webhooks";
                    readonly attributes: {
                        readonly url: "{events_url}";
                        readonly events: "{types}";
                        readonly secret: "{secret}";
                    };
                    readonly relationships: {
                        readonly store: {
                            readonly data: {
                                readonly type: "stores";
                                readonly id: "{store_id}";
                            };
                        };
                    };
                };
            };
            readonly secret: {
                readonly generate: {
                    readonly max_length: 40;
                };
            };
            readonly id: "{data.id}";
            readonly unsubscribe: "DELETE /v1/webhooks/{subscription_id}";
            readonly expect: {
                readonly "data.type": "webhooks";
            };
            readonly response_callback_url: "data.attributes.url";
            readonly response_events: "data.attributes.events";
        };
        readonly send: {
            readonly header: "Authorization";
            readonly value: "Bearer {token}";
        };
        readonly headers: {
            readonly accept: "application/vnd.api+json";
            readonly "content-type": "application/vnd.api+json";
        };
    };
    readonly linq: {
        readonly base: "https://api.linqapp.com/api/partner/v3";
        readonly types: readonly [{
            readonly type: "message.received";
        }];
        readonly subscribe: {
            readonly credential: "api_key";
            readonly request: "POST /webhook-subscriptions";
            readonly require_events: true;
            readonly body: {
                readonly target_url: "{events_url}";
                readonly subscribed_events: "{types}";
            };
            readonly secret: {
                readonly from_response: "{signing_secret}";
            };
            readonly expect: {
                readonly is_active: true;
            };
            readonly id: "{id}";
            readonly unsubscribe: "DELETE /webhook-subscriptions/{subscription_id}";
            readonly response_callback_url: "target_url";
            readonly response_events: "subscribed_events";
        };
        readonly send: {
            readonly header: "Authorization";
            readonly value: "Bearer {token}";
        };
    };
    readonly mailerlite: {
        readonly base: "https://connect.mailerlite.com";
        readonly types: readonly [{
            readonly type: "subscriber.created";
        }, {
            readonly type: "subscriber.updated";
        }, {
            readonly type: "subscriber.bounced";
        }];
        readonly subscribe: {
            readonly credential: "api_key";
            readonly request: "POST /api/webhooks";
            readonly body: {
                readonly url: "{events_url}";
                readonly events: "{types}";
                readonly enabled: true;
                readonly batchable: false;
            };
            readonly secret: {
                readonly from_response: "{data.secret}";
            };
            readonly id: "{data.id}";
            readonly unsubscribe: "DELETE /api/webhooks/{subscription_id}";
            readonly response_callback_url: "data.url";
            readonly response_events: "data.events";
            readonly expect: {
                readonly "data.enabled": true;
            };
        };
        readonly send: {
            readonly header: "Authorization";
            readonly value: "Bearer {token}";
        };
    };
    readonly mautic: {
        readonly base: "https://{host}";
        readonly settings: readonly [{
            readonly id: "host";
            readonly label: "Mautic hostname";
            readonly placeholder: "mautic.example.com";
            readonly help: "Enter the hostname of your HTTPS Mautic site with the REST API enabled at /api.";
            readonly host: {
                readonly owner_named: true;
            };
        }];
        readonly types: readonly [{
            readonly type: "mautic.lead_post_save_new";
        }, {
            readonly type: "mautic.lead_post_save_update";
        }];
        readonly subscribe: {
            readonly credential: "access_token";
            readonly request: "POST /api/hooks/new";
            readonly inputs: readonly [{
                readonly id: "name";
                readonly label: "Webhook name";
            }];
            readonly body: {
                readonly name: "{name}";
                readonly webhookUrl: "{events_url}";
                readonly triggers: "{types}";
                readonly secret: "{secret}";
                readonly isPublished: true;
            };
            readonly secret: {
                readonly generate: true;
            };
            readonly expect: {
                readonly "hook.isPublished": true;
            };
            readonly id: "{hook.id}";
            readonly unsubscribe: "DELETE /api/hooks/{subscription_id}/delete";
        };
        readonly send: {
            readonly header: "Authorization";
            readonly value: "Bearer {token}";
        };
    };
    readonly mux: {
        readonly base: "https://api.mux.com";
        readonly subscribe: {
            readonly credential: "access_token";
            readonly request: "POST /system/v1/webhooks";
            readonly body: {
                readonly address: "{events_url}";
            };
            readonly secret: {
                readonly from_response: "{data.signing_secret}";
            };
            readonly id: "{data.id}";
            readonly unsubscribe: "DELETE /system/v1/webhooks/{subscription_id}";
            readonly expect: {
                readonly "data.enabled": true;
            };
            readonly response_callback_url: "data.address";
        };
        readonly send: {
            readonly basic: {
                readonly username: "{token_id}";
                readonly password: "{token_secret}";
            };
        };
    };
    readonly okta: {
        readonly base: "https://{host}";
        readonly settings: readonly [{
            readonly id: "host";
            readonly label: "Okta org domain";
            readonly placeholder: "acme.okta.com";
            readonly help: "Your org's whole Okta address, without https://. For https://acme.okta.com enter acme.okta.com. An org on okta.com, oktapreview.com or okta-emea.com can be entered. An org that reaches Okta only through a custom domain, or on another Okta domain, cannot be entered yet: Okta's pages do not say its OAuth sign-in addresses answer on a custom domain.";
            readonly host: {
                readonly suffixes: readonly ["okta.com", "oktapreview.com", "okta-emea.com"];
            };
        }];
        readonly types: readonly [{
            readonly type: "group.user_membership.add";
        }];
        readonly subscribe: {
            readonly credential: "api_token";
            readonly request: "POST /api/v1/eventHooks";
            readonly require_events: true;
            readonly inputs: readonly [{
                readonly id: "name";
                readonly label: "Event hook name";
            }];
            readonly body: {
                readonly name: "{name}";
                readonly channel: {
                    readonly type: "HTTP";
                    readonly version: "1.0.0";
                    readonly config: {
                        readonly uri: "{events_url}";
                        readonly authScheme: {
                            readonly type: "HEADER";
                            readonly key: "Authorization";
                            readonly value: "{secret}";
                        };
                    };
                };
                readonly events: {
                    readonly type: "EVENT_TYPE";
                    readonly items: "{types}";
                };
            };
            readonly id: "{id}";
            readonly response_callback_url: "channel.config.uri";
            readonly response_events: "events.items";
            readonly secret: {
                readonly generate: true;
            };
            readonly activate: {
                readonly request: "POST /api/v1/eventHooks/{subscription_id}/lifecycle/verify";
                readonly create_expect: {
                    readonly status: "ACTIVE";
                    readonly verificationStatus: "UNVERIFIED";
                };
                readonly response_id: "id";
                readonly response_callback_url: "channel.config.uri";
                readonly expect: {
                    readonly status: "ACTIVE";
                    readonly verificationStatus: "VERIFIED";
                };
                readonly get_challenge: {
                    readonly header: "x-okta-verification-challenge";
                    readonly auth_header: "Authorization";
                    readonly reply_field: "verification";
                };
            };
            readonly deactivate: {
                readonly request: "POST /api/v1/eventHooks/{subscription_id}/lifecycle/deactivate";
                readonly response_id: "id";
                readonly expect: {
                    readonly status: "INACTIVE";
                };
            };
            readonly unsubscribe: "DELETE /api/v1/eventHooks/{subscription_id}";
        };
        readonly send: {
            readonly header: "Authorization";
            readonly value: "SSWS {token}";
        };
    };
    readonly onedrive: {
        readonly base: "https://graph.microsoft.com";
        readonly types: readonly [{
            readonly type: "updated";
        }];
        readonly subscribe: {
            readonly credential: "entra_app";
            readonly request: "POST /v1.0/subscriptions";
            readonly body: {
                readonly changeType: "{types}";
                readonly notificationUrl: "{events_url}";
                readonly resource: "me/drive/root";
                readonly expirationDateTime: "{expires_at}";
                readonly clientState: "{secret}";
            };
            readonly types_as: "comma";
            readonly secret: {
                readonly generate: {
                    readonly max_length: 128;
                };
            };
            readonly id: "{id}";
            readonly expires_at: "{expirationDateTime}";
            readonly lasts_seconds: 2538000;
            readonly renew: {
                readonly request: "PATCH /v1.0/subscriptions/{subscription_id}";
                readonly response_id: "id";
                readonly body: {
                    readonly expirationDateTime: "{expires_at}";
                };
            };
            readonly unsubscribe: "DELETE /v1.0/subscriptions/{subscription_id}";
            readonly response_callback_url: "notificationUrl";
            readonly response_events: "changeType";
            readonly response_events_format: "comma";
        };
    };
    readonly outlook: {
        readonly base: "https://graph.microsoft.com";
        readonly types: readonly [{
            readonly type: "created";
        }, {
            readonly type: "updated";
        }, {
            readonly type: "deleted";
        }];
        readonly subscribe: {
            readonly credential: "sign_in";
            readonly request: "POST /v1.0/subscriptions";
            readonly inputs: readonly [{
                readonly id: "resource";
                readonly label: "Resource";
                readonly placeholder: "me/events";
                readonly help: "me/mailFolders('Inbox')/messages for new mail in the inbox, me/messages for every folder, or me/events for calendar events.";
                readonly pattern: "^me/(messages|events|mailFolders\\('[A-Za-z]+'\\)/messages)$";
            }];
            readonly body: {
                readonly changeType: "{types}";
                readonly notificationUrl: "{events_url}";
                readonly resource: "{resource}";
                readonly expirationDateTime: "{expires_at}";
                readonly clientState: "{secret}";
            };
            readonly types_as: "comma";
            readonly lasts_seconds: 604800;
            readonly renew: {
                readonly request: "PATCH /v1.0/subscriptions/{subscription_id}";
                readonly response_id: "id";
                readonly body: {
                    readonly expirationDateTime: "{expires_at}";
                };
            };
            readonly secret: {
                readonly generate: {
                    readonly max_length: 128;
                };
            };
            readonly id: "{id}";
            readonly expires_at: "{expirationDateTime}";
            readonly unsubscribe: "DELETE /v1.0/subscriptions/{subscription_id}";
            readonly response_callback_url: "notificationUrl";
            readonly response_events: "changeType";
            readonly response_events_format: "comma";
        };
    };
    readonly paddle: {
        readonly base: "https://api.paddle.com";
        readonly types: readonly [{
            readonly type: "address.created";
        }, {
            readonly type: "address.imported";
        }, {
            readonly type: "address.updated";
        }, {
            readonly type: "adjustment.created";
        }, {
            readonly type: "adjustment.updated";
        }, {
            readonly type: "api_key_exposure.created";
        }, {
            readonly type: "api_key.created";
        }, {
            readonly type: "api_key.expired";
        }, {
            readonly type: "api_key.expiring";
        }, {
            readonly type: "api_key.revoked";
        }, {
            readonly type: "api_key.updated";
        }, {
            readonly type: "business.created";
        }, {
            readonly type: "business.imported";
        }, {
            readonly type: "business.updated";
        }, {
            readonly type: "client_token.created";
        }, {
            readonly type: "client_token.revoked";
        }, {
            readonly type: "client_token.updated";
        }, {
            readonly type: "customer.created";
        }, {
            readonly type: "customer.imported";
        }, {
            readonly type: "customer.updated";
        }, {
            readonly type: "discount_group.created";
        }, {
            readonly type: "discount_group.updated";
        }, {
            readonly type: "discount.created";
        }, {
            readonly type: "discount.imported";
        }, {
            readonly type: "discount.updated";
        }, {
            readonly type: "payment_method.deleted";
        }, {
            readonly type: "payment_method.saved";
        }, {
            readonly type: "payout.created";
        }, {
            readonly type: "payout.paid";
        }, {
            readonly type: "price.created";
        }, {
            readonly type: "price.imported";
        }, {
            readonly type: "price.updated";
        }, {
            readonly type: "product.created";
        }, {
            readonly type: "product.imported";
        }, {
            readonly type: "product.updated";
        }, {
            readonly type: "report.created";
        }, {
            readonly type: "report.updated";
        }, {
            readonly type: "subscription.activated";
        }, {
            readonly type: "subscription.canceled";
        }, {
            readonly type: "subscription.created";
        }, {
            readonly type: "subscription.imported";
        }, {
            readonly type: "subscription.past_due";
        }, {
            readonly type: "subscription.paused";
        }, {
            readonly type: "subscription.resumed";
        }, {
            readonly type: "subscription.trialing";
        }, {
            readonly type: "subscription.updated";
        }, {
            readonly type: "transaction.billed";
        }, {
            readonly type: "transaction.canceled";
        }, {
            readonly type: "transaction.completed";
        }, {
            readonly type: "transaction.created";
        }, {
            readonly type: "transaction.paid";
        }, {
            readonly type: "transaction.past_due";
        }, {
            readonly type: "transaction.payment_failed";
        }, {
            readonly type: "transaction.ready";
        }, {
            readonly type: "transaction.revised";
        }, {
            readonly type: "transaction.updated";
        }];
        readonly subscribe: {
            readonly credential: "api_key";
            readonly request: "POST /notification-settings";
            readonly body: {
                readonly description: "Agent events";
                readonly type: "url";
                readonly destination: "{events_url}";
                readonly subscribed_events: "{types}";
            };
            readonly secret: {
                readonly from_response: "{data.endpoint_secret_key}";
            };
            readonly id: "{data.id}";
            readonly unsubscribe: "DELETE /notification-settings/{subscription_id}";
            readonly expect: {
                readonly "data.active": true;
                readonly "data.type": "url";
            };
            readonly response_callback_url: "data.destination";
            readonly response_events: "data.subscribed_events";
            readonly response_events_format: {
                readonly item_field: "name";
            };
        };
        readonly send: {
            readonly header: "Authorization";
            readonly value: "Bearer {key}";
        };
    };
    readonly pagerduty: {
        readonly base: "https://api.{host}";
        readonly settings: readonly [{
            readonly id: "host";
            readonly label: "PagerDuty service region";
            readonly placeholder: "pagerduty.com";
            readonly pattern: "^(?:eu\\.)?pagerduty\\.com$";
            readonly help: "Enter pagerduty.com if your PagerDuty account is in the US service region, or eu.pagerduty.com if it is in the EU service region. EU-based accounts have eu in their web address, such as your-subdomain.eu.pagerduty.com.";
            readonly host: {
                readonly suffixes: readonly ["pagerduty.com", "eu.pagerduty.com"];
            };
        }];
        readonly types: readonly [{
            readonly type: "incident.acknowledged";
        }, {
            readonly type: "incident.annotated";
        }, {
            readonly type: "incident.conference_bridge.updated";
        }, {
            readonly type: "incident.custom_field_values.updated";
        }, {
            readonly type: "incident.delegated";
        }, {
            readonly type: "incident.escalated";
        }, {
            readonly type: "incident.incident_type.changed";
        }, {
            readonly type: "incident.priority_updated";
        }, {
            readonly type: "incident.reassigned";
        }, {
            readonly type: "incident.reopened";
        }, {
            readonly type: "incident.resolved";
        }, {
            readonly type: "incident.responder.added";
        }, {
            readonly type: "incident.responder.replied";
        }, {
            readonly type: "incident.role.assigned";
        }, {
            readonly type: "incident.service_updated";
        }, {
            readonly type: "incident.status_update_published";
        }, {
            readonly type: "incident.task.completed";
        }, {
            readonly type: "incident.task.created";
        }, {
            readonly type: "incident.task.updated";
        }, {
            readonly type: "incident.triggered";
        }, {
            readonly type: "incident.unacknowledged";
        }, {
            readonly type: "incident.action_invocation.created";
        }, {
            readonly type: "incident.action_invocation.terminated";
        }, {
            readonly type: "incident.action_invocation.updated";
        }, {
            readonly type: "incident.workflow.started";
        }, {
            readonly type: "incident.workflow.completed";
        }, {
            readonly type: "scribe.summary.created";
        }, {
            readonly type: "service.created";
        }, {
            readonly type: "service.custom_field_values.updated";
        }, {
            readonly type: "service.deleted";
        }, {
            readonly type: "service.updated";
        }];
        readonly subscribe: {
            readonly credential: "api_key";
            readonly request: "POST /webhook_subscriptions";
            readonly require_events: true;
            readonly body: {
                readonly webhook_subscription: {
                    readonly type: "webhook_subscription";
                    readonly delivery_method: {
                        readonly type: "http_delivery_method";
                        readonly url: "{events_url}";
                    };
                    readonly events: "{types}";
                    readonly filter: {
                        readonly type: "account_reference";
                    };
                };
            };
            readonly secret: {
                readonly from_response: "{webhook_subscription.delivery_method.secret}";
            };
            readonly id: "{webhook_subscription.id}";
            readonly unsubscribe: "DELETE /webhook_subscriptions/{subscription_id}";
            readonly expect: {
                readonly "webhook_subscription.active": true;
                readonly "webhook_subscription.delivery_method.type": "http_delivery_method";
            };
            readonly response_callback_url: "webhook_subscription.delivery_method.url";
            readonly response_events: "webhook_subscription.events";
        };
        readonly send: {
            readonly header: "Authorization";
            readonly value: "Token token={token}";
        };
        readonly headers: {
            readonly accept: "application/vnd.pagerduty+json;version=2";
        };
    };
    readonly persona: {
        readonly base: "https://api.withpersona.com";
        readonly types: readonly [{
            readonly type: "account.created";
        }, {
            readonly type: "verification.created";
        }];
        readonly subscribe: {
            readonly credential: "api_key";
            readonly request: "POST /api/v1/webhooks";
            readonly require_events: true;
            readonly inputs: readonly [{
                readonly id: "name";
                readonly label: "Webhook name";
            }];
            readonly body: {
                readonly data: {
                    readonly attributes: {
                        readonly name: "{name}";
                        readonly url: "{events_url}";
                        readonly "enabled-events": "{types}";
                    };
                };
            };
            readonly id: "{data.id}";
            readonly response_callback_url: "data.attributes.url";
            readonly response_events: "data.attributes.enabled-events";
            readonly secret: {
                readonly from_response: "{data.attributes.secrets.0.value}";
            };
            readonly activate: {
                readonly request: "POST /api/v1/webhooks/{subscription_id}/enable";
                readonly create_expect: {
                    readonly "data.attributes.status": "disabled";
                };
                readonly response_id: "data.id";
                readonly response_callback_url: "data.attributes.url";
                readonly expect: {
                    readonly "data.attributes.status": "enabled";
                };
            };
            readonly unsubscribe: "POST /api/v1/webhooks/{subscription_id}/archive";
            readonly unsubscribe_response_id: "data.id";
            readonly unsubscribe_expect: {
                readonly "data.attributes.status": "archived";
            };
        };
        readonly send: {
            readonly header: "Authorization";
            readonly value: "Bearer {key}";
        };
        readonly headers: {
            readonly "persona-version": "2026-09-29";
            readonly "key-inflection": "kebab";
        };
    };
    readonly polar: {
        readonly base: "https://api.polar.sh";
        readonly types: readonly [{
            readonly type: "checkout.created";
        }, {
            readonly type: "checkout.updated";
        }, {
            readonly type: "checkout.expired";
        }, {
            readonly type: "customer.created";
        }, {
            readonly type: "customer.updated";
        }, {
            readonly type: "customer.deleted";
        }, {
            readonly type: "customer.state_changed";
        }, {
            readonly type: "customer_seat.assigned";
        }, {
            readonly type: "customer_seat.claimed";
        }, {
            readonly type: "customer_seat.revoked";
        }, {
            readonly type: "member.created";
        }, {
            readonly type: "member.updated";
        }, {
            readonly type: "member.deleted";
        }, {
            readonly type: "order.created";
        }, {
            readonly type: "order.updated";
        }, {
            readonly type: "order.paid";
        }, {
            readonly type: "order.refunded";
        }, {
            readonly type: "subscription.created";
        }, {
            readonly type: "subscription.updated";
        }, {
            readonly type: "subscription.active";
        }, {
            readonly type: "subscription.canceled";
        }, {
            readonly type: "subscription.uncanceled";
        }, {
            readonly type: "subscription.cycled";
        }, {
            readonly type: "subscription.revoked";
        }, {
            readonly type: "subscription.past_due";
        }, {
            readonly type: "subscription.paused";
        }, {
            readonly type: "subscription.resumed";
        }, {
            readonly type: "subscription.migrated";
        }, {
            readonly type: "refund.created";
        }, {
            readonly type: "refund.updated";
        }, {
            readonly type: "product.created";
        }, {
            readonly type: "product.updated";
        }, {
            readonly type: "discount.created";
        }, {
            readonly type: "discount.updated";
        }, {
            readonly type: "discount.deleted";
        }, {
            readonly type: "benefit.created";
        }, {
            readonly type: "benefit.updated";
        }, {
            readonly type: "benefit_grant.created";
        }, {
            readonly type: "benefit_grant.cycled";
        }, {
            readonly type: "benefit_grant.updated";
        }, {
            readonly type: "benefit_grant.revoked";
        }, {
            readonly type: "organization.updated";
        }];
        readonly subscribe: {
            readonly credential: "access_token";
            readonly request: "POST /v1/webhooks/endpoints";
            readonly body: {
                readonly url: "{events_url}";
                readonly format: "raw";
                readonly events: "{types}";
            };
            readonly secret: {
                readonly from_response: "{secret}";
            };
            readonly id: "{id}";
            readonly unsubscribe: "DELETE /v1/webhooks/endpoints/{subscription_id}";
            readonly response_callback_url: "url";
            readonly response_events: "events";
            readonly expect: {
                readonly enabled: true;
                readonly format: "raw";
            };
        };
        readonly send: {
            readonly header: "Authorization";
            readonly value: "Bearer {token}";
        };
    };
    readonly postmark: {
        readonly base: "https://api.postmarkapp.com";
        readonly types: readonly [{
            readonly type: "Delivery";
            readonly subscribe_as: "Triggers.Delivery.Enabled";
        }, {
            readonly type: "Bounce";
            readonly subscribe_as: "Triggers.Bounce.Enabled";
        }, {
            readonly type: "SpamComplaint";
            readonly subscribe_as: "Triggers.SpamComplaint.Enabled";
        }, {
            readonly type: "Open";
            readonly subscribe_as: "Triggers.Open.Enabled";
        }, {
            readonly type: "Click";
            readonly subscribe_as: "Triggers.Click.Enabled";
        }, {
            readonly type: "SubscriptionChange";
            readonly subscribe_as: "Triggers.SubscriptionChange.Enabled";
        }];
        readonly subscribe: {
            readonly credential: "server_token";
            readonly request: "POST /webhooks";
            readonly types_as: "flags";
            readonly require_events: true;
            readonly body: {
                readonly Url: "{events_url}";
                readonly Verify: false;
                readonly HttpHeaders: readonly [{
                    readonly Name: "X-Webhook-Token";
                    readonly Value: "{secret}";
                }];
            };
            readonly secret: {
                readonly generate: true;
            };
            readonly id: "{ID}";
            readonly response_callback_url: "Url";
            readonly activate: {
                readonly request: "POST /webhooks/{subscription_id}/verify";
                readonly create_expect: {
                    readonly Status: "unverified";
                };
                readonly expect: {
                    readonly Success: true;
                };
                readonly response_id: "Id";
                readonly response_callback_url: "Url";
            };
            readonly unsubscribe: "DELETE /webhooks/{subscription_id}";
            readonly unsubscribe_expect: {
                readonly ErrorCode: 0;
            };
        };
        readonly send: {
            readonly header: "X-Postmark-Server-Token";
            readonly value: "{token}";
        };
    };
    readonly render: {
        readonly base: "https://api.render.com";
        readonly types: readonly [{
            readonly type: "branch_deleted";
        }, {
            readonly type: "build_started";
        }, {
            readonly type: "build_ended";
        }, {
            readonly type: "commit_ignored";
        }, {
            readonly type: "deploy_started";
        }, {
            readonly type: "deploy_ended";
        }, {
            readonly type: "image_pull_failed";
        }, {
            readonly type: "job_run_ended";
        }, {
            readonly type: "pipeline_minutes_exhausted";
        }, {
            readonly type: "pre_deploy_started";
        }, {
            readonly type: "pre_deploy_ended";
        }, {
            readonly type: "maintenance_started";
        }, {
            readonly type: "maintenance_ended";
        }, {
            readonly type: "maintenance_mode_enabled";
        }, {
            readonly type: "maintenance_mode_uri_updated";
        }, {
            readonly type: "server_available";
        }, {
            readonly type: "server_failed";
        }, {
            readonly type: "server_hardware_failure";
        }, {
            readonly type: "server_restarted";
        }, {
            readonly type: "service_suspended";
        }, {
            readonly type: "service_resumed";
        }, {
            readonly type: "zero_downtime_redeploy_started";
        }, {
            readonly type: "zero_downtime_redeploy_ended";
        }, {
            readonly type: "instance_count_changed";
        }, {
            readonly type: "autoscaling_started";
        }, {
            readonly type: "autoscaling_ended";
        }, {
            readonly type: "autoscaling_config_changed";
        }, {
            readonly type: "plan_changed";
        }, {
            readonly type: "cron_job_run_started";
        }, {
            readonly type: "cron_job_run_ended";
        }, {
            readonly type: "postgres_created";
        }, {
            readonly type: "postgres_available";
        }, {
            readonly type: "postgres_unavailable";
        }, {
            readonly type: "postgres_restarted";
        }, {
            readonly type: "postgres_backup_started";
        }, {
            readonly type: "postgres_backup_completed";
        }, {
            readonly type: "postgres_backup_failed";
        }, {
            readonly type: "postgres_pitr_checkpoint_started";
        }, {
            readonly type: "postgres_pitr_checkpoint_completed";
        }, {
            readonly type: "postgres_pitr_checkpoint_failed";
        }, {
            readonly type: "postgres_wal_archive_failed";
        }, {
            readonly type: "postgres_restore_failed";
        }, {
            readonly type: "postgres_restore_succeeded";
        }, {
            readonly type: "postgres_upgrade_started";
        }, {
            readonly type: "postgres_upgrade_succeeded";
        }, {
            readonly type: "postgres_upgrade_failed";
        }, {
            readonly type: "postgres_cluster_leader_changed";
        }, {
            readonly type: "postgres_ha_status_changed";
        }, {
            readonly type: "postgres_connection_pool_changed";
        }, {
            readonly type: "postgres_connection_pool_enabled_changed";
        }, {
            readonly type: "postgres_credentials_created";
        }, {
            readonly type: "postgres_credentials_deleted";
        }, {
            readonly type: "postgres_disk_size_changed";
        }, {
            readonly type: "postgres_disk_autoscaling_enabled_changed";
        }, {
            readonly type: "postgres_read_replicas_changed";
        }, {
            readonly type: "postgres_read_replica_stale";
        }, {
            readonly type: "key_value_available";
        }, {
            readonly type: "key_value_config_restart";
        }, {
            readonly type: "key_value_unhealthy";
        }, {
            readonly type: "disk_created";
        }, {
            readonly type: "disk_updated";
        }, {
            readonly type: "disk_deleted";
        }];
        readonly subscribe: {
            readonly credential: "api_key";
            readonly request: "POST /v1/webhooks";
            readonly require_events: true;
            readonly inputs: readonly [{
                readonly id: "ownerId";
                readonly label: "Workspace ID";
            }, {
                readonly id: "name";
                readonly label: "Webhook name";
                readonly help: "The name the webhook is shown under in Render.";
            }];
            readonly body: {
                readonly ownerId: "{ownerId}";
                readonly url: "{events_url}";
                readonly name: "{name}";
                readonly enabled: true;
                readonly eventFilter: "{types}";
            };
            readonly secret: {
                readonly from_response: "{secret}";
            };
            readonly expect: {
                readonly enabled: true;
            };
            readonly id: "{id}";
            readonly unsubscribe: "DELETE /v1/webhooks/{subscription_id}";
            readonly response_callback_url: "url";
            readonly response_events: "eventFilter";
        };
        readonly send: {
            readonly header: "Authorization";
            readonly value: "Bearer {token}";
        };
    };
    readonly resend: {
        readonly base: "https://api.resend.com";
        readonly types: readonly [{
            readonly type: "email.sent";
        }, {
            readonly type: "email.delivered";
        }, {
            readonly type: "email.delivery_delayed";
        }, {
            readonly type: "email.bounced";
        }, {
            readonly type: "email.complained";
        }, {
            readonly type: "email.opened";
        }, {
            readonly type: "email.clicked";
        }, {
            readonly type: "email.failed";
        }, {
            readonly type: "email.scheduled";
        }, {
            readonly type: "email.suppressed";
        }, {
            readonly type: "email.received";
        }, {
            readonly type: "domain.created";
        }, {
            readonly type: "domain.updated";
        }, {
            readonly type: "domain.deleted";
        }, {
            readonly type: "contact.created";
        }, {
            readonly type: "contact.updated";
        }, {
            readonly type: "contact.deleted";
        }, {
            readonly type: "contact.topics.updated";
        }, {
            readonly type: "suppression.added";
        }, {
            readonly type: "suppression.removed";
        }, {
            readonly type: "topic.created";
        }, {
            readonly type: "topic.updated";
        }, {
            readonly type: "topic.deleted";
        }, {
            readonly type: "inbox.created";
        }, {
            readonly type: "inbox.updated";
        }, {
            readonly type: "inbox.deleted";
        }, {
            readonly type: "inbox.thread.created";
        }, {
            readonly type: "inbox.thread.folder.updated";
        }, {
            readonly type: "inbox.thread.assigned";
        }, {
            readonly type: "inbox.thread.unassigned";
        }, {
            readonly type: "inbox.thread.labels.updated";
        }, {
            readonly type: "inbox.email.received";
        }, {
            readonly type: "inbox.email.sent";
        }, {
            readonly type: "inbox.draft.created";
        }, {
            readonly type: "inbox.draft.updated";
        }, {
            readonly type: "inbox.draft.sent";
        }, {
            readonly type: "inbox.draft.deleted";
        }];
        readonly subscribe: {
            readonly credential: "api_key";
            readonly request: "POST /webhooks";
            readonly body: {
                readonly endpoint: "{events_url}";
                readonly events: "{types}";
            };
            readonly secret: {
                readonly from_response: "{signing_secret}";
            };
            readonly id: "{id}";
            readonly unsubscribe: "DELETE /webhooks/{subscription_id}";
        };
        readonly send: {
            readonly header: "Authorization";
            readonly value: "Bearer {key}";
        };
    };
    readonly sanity: {
        readonly base: "https://{settings.project_id}.api.sanity.io";
        readonly settings: readonly [{
            readonly id: "project_id";
            readonly label: "Sanity project ID";
            readonly placeholder: "abc123xy";
            readonly help: "The ID of the Sanity project, shown in the project's settings at sanity.io/manage. Webhooks are created per project, at an address that starts with this ID.";
            readonly pattern: "^[A-Za-z0-9-]+$";
        }];
        readonly types: readonly [{
            readonly type: "create";
        }, {
            readonly type: "update";
        }, {
            readonly type: "delete";
        }];
        readonly subscribe: {
            readonly credential: "token";
            readonly request: "POST /v2025-02-19/hooks/projects/{settings.project_id}";
            readonly require_events: true;
            readonly inputs: readonly [{
                readonly id: "name";
                readonly label: "Webhook name";
                readonly help: "The name the webhook is shown under in the project. Names are unique in a project.";
            }, {
                readonly id: "dataset";
                readonly label: "Dataset";
                readonly help: "A dataset name, or * for all datasets in the project.";
            }];
            readonly body: {
                readonly type: "document";
                readonly name: "{name}";
                readonly url: "{events_url}";
                readonly dataset: "{dataset}";
                readonly apiVersion: "v2025-02-19";
                readonly rule: {
                    readonly on: "{types}";
                };
                readonly secret: "{secret}";
            };
            readonly secret: {
                readonly generate: true;
            };
            readonly id: "{id}";
            readonly unsubscribe: "DELETE /v2025-02-19/hooks/projects/{settings.project_id}/{subscription_id}";
            readonly expect: {
                readonly type: "document";
            };
            readonly response_callback_url: "url";
            readonly response_events: "rule.on";
        };
        readonly send: {
            readonly header: "Authorization";
            readonly value: "Bearer {token}";
        };
    };
    readonly shopify: {
        readonly base: "https://{shop}.myshopify.com";
        readonly settings: readonly [{
            readonly id: "shop";
            readonly label: "Store subdomain";
            readonly placeholder: "your-development-store";
            readonly help: "The first part of your store's myshopify.com address. If the address is your-development-store.myshopify.com, enter your-development-store.";
            readonly pattern: "^[a-zA-Z0-9][a-zA-Z0-9-]*$";
        }];
        readonly types: readonly [{
            readonly type: "orders/create";
            readonly subscribe_as: "ORDERS_CREATE";
        }, {
            readonly type: "products/update";
            readonly subscribe_as: "PRODUCTS_UPDATE";
        }];
        readonly subscribe: {
            readonly credential: "access_token";
            readonly request: "POST /admin/api/2026-10/graphql.json";
            readonly require_events: true;
            readonly types_as: "single";
            readonly body: {
                readonly query: "mutation RegisterWebhook($topic: WebhookSubscriptionTopic!, $input: WebhookSubscriptionInput!) { webhookSubscriptionCreate(topic: $topic, webhookSubscription: $input) { webhookSubscription { id topic uri } userErrors { message } } }";
                readonly variables: {
                    readonly topic: "{types}";
                    readonly input: {
                        readonly uri: "{events_url}";
                    };
                };
            };
            readonly id: "{data.webhookSubscriptionCreate.webhookSubscription.id}";
            readonly response_callback_url: "data.webhookSubscriptionCreate.webhookSubscription.uri";
            readonly response_events: "data.webhookSubscriptionCreate.webhookSubscription.topic";
            readonly response_events_format: "single";
            readonly expect: {
                readonly "data.webhookSubscriptionCreate.userErrors": readonly [];
            };
            readonly secret: {
                readonly held: true;
            };
            readonly unsubscribe: "POST /admin/api/2026-10/graphql.json";
            readonly unsubscribe_body: {
                readonly query: "mutation RemoveWebhook($id: ID!) { webhookSubscriptionDelete(id: $id) { deletedWebhookSubscriptionId userErrors { message } } }";
                readonly variables: {
                    readonly id: "{subscription_id}";
                };
            };
            readonly unsubscribe_response_id: "data.webhookSubscriptionDelete.deletedWebhookSubscriptionId";
            readonly unsubscribe_expect: {
                readonly "data.webhookSubscriptionDelete.userErrors": readonly [];
            };
        };
        readonly send: {
            readonly header: "X-Shopify-Access-Token";
            readonly value: "{token}";
        };
    };
    readonly smartsheet: {
        readonly base: "https://api.smartsheet.com";
        readonly types: readonly [{
            readonly type: "*.*";
        }, {
            readonly type: "row.created";
        }, {
            readonly type: "row.updated";
        }, {
            readonly type: "row.deleted";
        }];
        readonly subscribe: {
            readonly credential: "api_token";
            readonly request: "POST /2.0/webhooks";
            readonly require_events: true;
            readonly inputs: readonly [{
                readonly id: "sheet_id";
                readonly label: "Sheet ID";
                readonly placeholder: "3285357287499652";
                readonly pattern: "^[1-9][0-9]*$";
                readonly body_type: "integer";
                readonly help: "The ID of the sheet to watch, shown in the sheet's properties under File, Properties.";
            }, {
                readonly id: "name";
                readonly label: "Webhook name";
                readonly placeholder: "Sheet row events";
            }];
            readonly body: {
                readonly name: "{name}";
                readonly callbackUrl: "{events_url}";
                readonly scope: "sheet";
                readonly scopeObjectId: "{sheet_id}";
                readonly events: "{types}";
                readonly version: 1;
            };
            readonly expect: {
                readonly resultCode: 0;
            };
            readonly response_callback_url: "result.callbackUrl";
            readonly response_events: "result.events";
            readonly id: "{result.id}";
            readonly secret: {
                readonly from_response: "{result.sharedSecret}";
            };
            readonly activate: {
                readonly request: "PUT /2.0/webhooks/{subscription_id}";
                readonly body: {
                    readonly enabled: true;
                };
                readonly create_expect: {
                    readonly "result.enabled": false;
                    readonly "result.status": "NEW_NOT_VERIFIED";
                };
                readonly expect: {
                    readonly resultCode: 0;
                    readonly "result.enabled": true;
                    readonly "result.status": "ENABLED";
                };
                readonly response_id: "result.id";
                readonly response_callback_url: "result.callbackUrl";
                readonly challenge: {
                    readonly header: "Smartsheet-Hook-Challenge";
                    readonly value_field: "challenge";
                    readonly id_field: "webhookId";
                    readonly reply_field: "smartsheetHookResponse";
                };
            };
            readonly unsubscribe: "DELETE /2.0/webhooks/{subscription_id}";
            readonly unsubscribe_expect: {
                readonly resultCode: 0;
            };
        };
        readonly send: {
            readonly header: "Authorization";
            readonly value: "Bearer {token}";
        };
    };
    readonly square: {
        readonly base: "https://connect.squareup.com";
        readonly types: readonly [{
            readonly type: "bank_account.created";
        }, {
            readonly type: "bank_account.disabled";
        }, {
            readonly type: "bank_account.verified";
        }, {
            readonly type: "booking.created";
        }, {
            readonly type: "booking.updated";
        }, {
            readonly type: "card.automatically_updated";
        }, {
            readonly type: "card.created";
        }, {
            readonly type: "card.disabled";
        }, {
            readonly type: "card.forgotten";
        }, {
            readonly type: "card.updated";
        }, {
            readonly type: "catalog.version.updated";
        }, {
            readonly type: "online_checkout.location_settings.updated";
        }, {
            readonly type: "online_checkout.merchant_settings.updated";
        }, {
            readonly type: "customer.created";
        }, {
            readonly type: "customer.deleted";
        }, {
            readonly type: "customer.updated";
        }, {
            readonly type: "device.code.paired";
        }, {
            readonly type: "device.created";
        }, {
            readonly type: "dispute.created";
        }, {
            readonly type: "dispute.state.updated";
        }, {
            readonly type: "gift_card.created";
        }, {
            readonly type: "gift_card.updated";
        }, {
            readonly type: "gift_card.customer_linked";
        }, {
            readonly type: "gift_card.customer_unlinked";
        }, {
            readonly type: "gift_card.activity.created";
        }, {
            readonly type: "gift_card.activity.updated";
        }, {
            readonly type: "inventory.count.updated";
        }, {
            readonly type: "invoice.created";
        }, {
            readonly type: "invoice.published";
        }, {
            readonly type: "invoice.updated";
        }, {
            readonly type: "invoice.payment_made";
        }, {
            readonly type: "invoice.scheduled_charge_failed";
        }, {
            readonly type: "invoice.canceled";
        }, {
            readonly type: "invoice.refunded";
        }, {
            readonly type: "invoice.deleted";
        }, {
            readonly type: "labor.scheduled_shift.created";
        }, {
            readonly type: "labor.scheduled_shift.updated";
        }, {
            readonly type: "labor.scheduled_shift.published";
        }, {
            readonly type: "labor.scheduled_shift.deleted";
        }, {
            readonly type: "labor.timecard.created";
        }, {
            readonly type: "labor.timecard.updated";
        }, {
            readonly type: "labor.timecard.deleted";
        }, {
            readonly type: "labor.shift.created";
        }, {
            readonly type: "labor.shift.updated";
        }, {
            readonly type: "labor.shift.deleted";
        }, {
            readonly type: "location.created";
        }, {
            readonly type: "location.updated";
        }, {
            readonly type: "loyalty.account.created";
        }, {
            readonly type: "loyalty.account.updated";
        }, {
            readonly type: "loyalty.account.deleted";
        }, {
            readonly type: "loyalty.program.created";
        }, {
            readonly type: "loyalty.program.updated";
        }, {
            readonly type: "loyalty.promotion.created";
        }, {
            readonly type: "loyalty.promotion.updated";
        }, {
            readonly type: "loyalty.event.created";
        }, {
            readonly type: "oauth.authorization.revoked";
        }, {
            readonly type: "order.created";
        }, {
            readonly type: "order.fulfillment.updated";
        }, {
            readonly type: "order.updated";
        }, {
            readonly type: "payment.created";
        }, {
            readonly type: "payment.updated";
        }, {
            readonly type: "payout.failed";
        }, {
            readonly type: "payout.paid";
        }, {
            readonly type: "payout.sent";
        }, {
            readonly type: "refund.created";
        }, {
            readonly type: "refund.updated";
        }, {
            readonly type: "subscription.created";
        }, {
            readonly type: "subscription.updated";
        }, {
            readonly type: "team_member.created";
        }, {
            readonly type: "team_member.updated";
        }, {
            readonly type: "team_member.wage_setting.updated";
        }, {
            readonly type: "job.created";
        }, {
            readonly type: "job.updated";
        }, {
            readonly type: "terminal.checkout.created";
        }, {
            readonly type: "terminal.checkout.updated";
        }, {
            readonly type: "terminal.refund.created";
        }, {
            readonly type: "terminal.refund.updated";
        }, {
            readonly type: "terminal.action.created";
        }, {
            readonly type: "terminal.action.updated";
        }, {
            readonly type: "vendor.created";
        }, {
            readonly type: "vendor.updated";
        }, {
            readonly type: "booking.custom_attribute_definition.owned.created";
        }, {
            readonly type: "booking.custom_attribute_definition.owned.updated";
        }, {
            readonly type: "booking.custom_attribute_definition.owned.deleted";
        }, {
            readonly type: "booking.custom_attribute.owned.updated";
        }, {
            readonly type: "booking.custom_attribute.owned.deleted";
        }, {
            readonly type: "booking.custom_attribute_definition.visible.created";
        }, {
            readonly type: "booking.custom_attribute_definition.visible.updated";
        }, {
            readonly type: "booking.custom_attribute_definition.visible.deleted";
        }, {
            readonly type: "booking.custom_attribute.visible.updated";
        }, {
            readonly type: "booking.custom_attribute.visible.deleted";
        }, {
            readonly type: "customer.custom_attribute_definition.owned.created";
        }, {
            readonly type: "customer.custom_attribute_definition.owned.updated";
        }, {
            readonly type: "customer.custom_attribute_definition.owned.deleted";
        }, {
            readonly type: "customer.custom_attribute.owned.updated";
        }, {
            readonly type: "customer.custom_attribute.owned.deleted";
        }, {
            readonly type: "customer.custom_attribute_definition.visible.created";
        }, {
            readonly type: "customer.custom_attribute_definition.visible.updated";
        }, {
            readonly type: "customer.custom_attribute_definition.visible.deleted";
        }, {
            readonly type: "customer.custom_attribute.visible.updated";
        }, {
            readonly type: "customer.custom_attribute.visible.deleted";
        }, {
            readonly type: "location.custom_attribute_definition.owned.created";
        }, {
            readonly type: "location.custom_attribute_definition.owned.updated";
        }, {
            readonly type: "location.custom_attribute_definition.owned.deleted";
        }, {
            readonly type: "location.custom_attribute.owned.updated";
        }, {
            readonly type: "location.custom_attribute.owned.deleted";
        }, {
            readonly type: "location.custom_attribute_definition.visible.created";
        }, {
            readonly type: "location.custom_attribute_definition.visible.updated";
        }, {
            readonly type: "location.custom_attribute_definition.visible.deleted";
        }, {
            readonly type: "location.custom_attribute.visible.updated";
        }, {
            readonly type: "location.custom_attribute.visible.deleted";
        }, {
            readonly type: "merchant.custom_attribute_definition.owned.created";
        }, {
            readonly type: "merchant.custom_attribute_definition.owned.updated";
        }, {
            readonly type: "merchant.custom_attribute_definition.owned.deleted";
        }, {
            readonly type: "merchant.custom_attribute.owned.updated";
        }, {
            readonly type: "merchant.custom_attribute.owned.deleted";
        }, {
            readonly type: "merchant.custom_attribute_definition.visible.created";
        }, {
            readonly type: "merchant.custom_attribute_definition.visible.updated";
        }, {
            readonly type: "merchant.custom_attribute_definition.visible.deleted";
        }, {
            readonly type: "merchant.custom_attribute.visible.updated";
        }, {
            readonly type: "merchant.custom_attribute.visible.deleted";
        }, {
            readonly type: "order.custom_attribute_definition.owned.created";
        }, {
            readonly type: "order.custom_attribute_definition.owned.updated";
        }, {
            readonly type: "order.custom_attribute_definition.owned.deleted";
        }, {
            readonly type: "order.custom_attribute.owned.updated";
        }, {
            readonly type: "order.custom_attribute.owned.deleted";
        }, {
            readonly type: "order.custom_attribute_definition.visible.created";
        }, {
            readonly type: "order.custom_attribute_definition.visible.updated";
        }, {
            readonly type: "order.custom_attribute_definition.visible.deleted";
        }, {
            readonly type: "order.custom_attribute.visible.updated";
        }, {
            readonly type: "order.custom_attribute.visible.deleted";
        }];
        readonly subscribe: {
            readonly credential: "access_token";
            readonly request: "POST /v2/webhooks/subscriptions";
            readonly inputs: readonly [{
                readonly id: "name";
                readonly label: "Subscription name";
                readonly help: "Use a label that identifies the receiver in the Square Developer Console.";
            }];
            readonly body: {
                readonly subscription: {
                    readonly name: "{name}";
                    readonly event_types: "{types}";
                    readonly notification_url: "{events_url}";
                    readonly api_version: "2026-11-18";
                    readonly enabled: true;
                };
            };
            readonly secret: {
                readonly from_response: "{subscription.signature_key}";
            };
            readonly expect: {
                readonly "subscription.enabled": true;
            };
            readonly id: "{subscription.id}";
            readonly unsubscribe: "DELETE /v2/webhooks/subscriptions/{subscription_id}";
            readonly response_callback_url: "subscription.notification_url";
            readonly response_events: "subscription.event_types";
        };
        readonly send: {
            readonly header: "Authorization";
            readonly value: "Bearer {token}";
        };
        readonly headers: {
            readonly "square-version": "2026-11-18";
        };
    };
    readonly squarespace: {
        readonly base: "https://api.squarespace.com";
        readonly settings: readonly [{
            readonly id: "user_agent";
            readonly label: "Application user agent";
            readonly placeholder: "ExampleApp/1.0";
            readonly pattern: "^[!-~][ -~]{0,127}$";
            readonly help: "Send the application name and release version in the required User-Agent header.";
        }];
        readonly types: readonly [{
            readonly type: "order.create";
        }, {
            readonly type: "order.update";
        }, {
            readonly type: "contact.create";
        }, {
            readonly type: "contact.update";
        }, {
            readonly type: "contact.delete";
        }, {
            readonly type: "address.create";
        }, {
            readonly type: "address.update";
        }, {
            readonly type: "address.delete";
        }, {
            readonly type: "extension.uninstall";
        }];
        readonly subscribe: {
            readonly credential: "extension_token";
            readonly request: "POST /1.0/webhook_subscriptions";
            readonly account_input: "website_id";
            readonly account_check: true;
            readonly require_events: true;
            readonly inputs: readonly [{
                readonly id: "website_id";
                readonly label: "Website ID";
                readonly pattern: "^[A-Za-z0-9_-]{1,128}$";
                readonly help: "Use the id returned by the authorization website read.";
            }];
            readonly body: {
                readonly endpointUrl: "{events_url}";
                readonly topics: "{types}";
            };
            readonly id: "{id}";
            readonly secret: {
                readonly from_response: "{secret}";
                readonly pattern: "^(?:[a-fA-F0-9]{2}){8,256}$";
            };
            readonly response_account: "websiteId";
            readonly unsubscribe: "DELETE /1.0/webhook_subscriptions/{subscription_id}";
            readonly response_callback_url: "endpointUrl";
            readonly response_events: "topics";
        };
        readonly send: {
            readonly header: "Authorization";
            readonly value: "Bearer {token}";
        };
        readonly headers: {
            readonly "user-agent": "{user_agent}";
        };
    };
    readonly stripe: {
        readonly base: "https://api.stripe.com";
        readonly types: readonly [{
            readonly type: "account.application.authorized";
        }, {
            readonly type: "account.application.deauthorized";
        }, {
            readonly type: "account.external_account.created";
        }, {
            readonly type: "account.external_account.deleted";
        }, {
            readonly type: "account.external_account.updated";
        }, {
            readonly type: "account.updated";
        }, {
            readonly type: "application_fee.created";
        }, {
            readonly type: "application_fee.refund.updated";
        }, {
            readonly type: "application_fee.refunded";
        }, {
            readonly type: "apps.install.created";
        }, {
            readonly type: "apps.install.deleted";
        }, {
            readonly type: "apps.install.updated";
        }, {
            readonly type: "balance.available";
        }, {
            readonly type: "balance_settings.updated";
        }, {
            readonly type: "billing.alert.triggered";
        }, {
            readonly type: "billing.credit_balance_transaction.created";
        }, {
            readonly type: "billing.credit_grant.created";
        }, {
            readonly type: "billing.credit_grant.updated";
        }, {
            readonly type: "billing.meter.created";
        }, {
            readonly type: "billing.meter.deactivated";
        }, {
            readonly type: "billing.meter.reactivated";
        }, {
            readonly type: "billing.meter.updated";
        }, {
            readonly type: "billing_portal.configuration.created";
        }, {
            readonly type: "billing_portal.configuration.updated";
        }, {
            readonly type: "billing_portal.session.created";
        }, {
            readonly type: "capability.updated";
        }, {
            readonly type: "cash_balance.funds_available";
        }, {
            readonly type: "charge.captured";
        }, {
            readonly type: "charge.dispute.closed";
        }, {
            readonly type: "charge.dispute.created";
        }, {
            readonly type: "charge.dispute.funds_reinstated";
        }, {
            readonly type: "charge.dispute.funds_withdrawn";
        }, {
            readonly type: "charge.dispute.updated";
        }, {
            readonly type: "charge.expired";
        }, {
            readonly type: "charge.failed";
        }, {
            readonly type: "charge.pending";
        }, {
            readonly type: "charge.refund.updated";
        }, {
            readonly type: "charge.refunded";
        }, {
            readonly type: "charge.succeeded";
        }, {
            readonly type: "charge.updated";
        }, {
            readonly type: "checkout.session.async_payment_failed";
        }, {
            readonly type: "checkout.session.async_payment_succeeded";
        }, {
            readonly type: "checkout.session.completed";
        }, {
            readonly type: "checkout.session.expired";
        }, {
            readonly type: "climate.order.canceled";
        }, {
            readonly type: "climate.order.created";
        }, {
            readonly type: "climate.order.delayed";
        }, {
            readonly type: "climate.order.delivered";
        }, {
            readonly type: "climate.order.product_substituted";
        }, {
            readonly type: "climate.product.created";
        }, {
            readonly type: "climate.product.pricing_updated";
        }, {
            readonly type: "coupon.created";
        }, {
            readonly type: "coupon.deleted";
        }, {
            readonly type: "coupon.updated";
        }, {
            readonly type: "credit_note.created";
        }, {
            readonly type: "credit_note.updated";
        }, {
            readonly type: "credit_note.voided";
        }, {
            readonly type: "customer.created";
        }, {
            readonly type: "customer.deleted";
        }, {
            readonly type: "customer.discount.created";
        }, {
            readonly type: "customer.discount.deleted";
        }, {
            readonly type: "customer.discount.updated";
        }, {
            readonly type: "customer.source.created";
        }, {
            readonly type: "customer.source.deleted";
        }, {
            readonly type: "customer.source.expiring";
        }, {
            readonly type: "customer.source.updated";
        }, {
            readonly type: "customer.subscription.created";
        }, {
            readonly type: "customer.subscription.deleted";
        }, {
            readonly type: "customer.subscription.paused";
        }, {
            readonly type: "customer.subscription.pending_update_applied";
        }, {
            readonly type: "customer.subscription.pending_update_expired";
        }, {
            readonly type: "customer.subscription.resumed";
        }, {
            readonly type: "customer.subscription.trial_will_end";
        }, {
            readonly type: "customer.subscription.updated";
        }, {
            readonly type: "customer.tax_id.created";
        }, {
            readonly type: "customer.tax_id.deleted";
        }, {
            readonly type: "customer.tax_id.updated";
        }, {
            readonly type: "customer.updated";
        }, {
            readonly type: "customer_cash_balance_transaction.created";
        }, {
            readonly type: "entitlements.active_entitlement_summary.updated";
        }, {
            readonly type: "file.created";
        }, {
            readonly type: "financial_connections.account.account_numbers_updated";
        }, {
            readonly type: "financial_connections.account.created";
        }, {
            readonly type: "financial_connections.account.deactivated";
        }, {
            readonly type: "financial_connections.account.disconnected";
        }, {
            readonly type: "financial_connections.account.expected_deactivation_date_updated";
        }, {
            readonly type: "financial_connections.account.reactivated";
        }, {
            readonly type: "financial_connections.account.refreshed_balance";
        }, {
            readonly type: "financial_connections.account.refreshed_ownership";
        }, {
            readonly type: "financial_connections.account.refreshed_transactions";
        }, {
            readonly type: "financial_connections.account.supported_payment_method_types_updated";
        }, {
            readonly type: "financial_connections.account.upcoming_account_number_expiry";
        }, {
            readonly type: "financial_connections.account.upcoming_deactivation";
        }, {
            readonly type: "financial_connections.authorization.expected_deactivation_date_updated";
        }, {
            readonly type: "financial_connections.authorization.upcoming_deactivation";
        }, {
            readonly type: "identity.verification_session.canceled";
        }, {
            readonly type: "identity.verification_session.created";
        }, {
            readonly type: "identity.verification_session.processing";
        }, {
            readonly type: "identity.verification_session.redacted";
        }, {
            readonly type: "identity.verification_session.requires_input";
        }, {
            readonly type: "identity.verification_session.verified";
        }, {
            readonly type: "invoice.created";
        }, {
            readonly type: "invoice.deleted";
        }, {
            readonly type: "invoice.finalization_failed";
        }, {
            readonly type: "invoice.finalized";
        }, {
            readonly type: "invoice.marked_uncollectible";
        }, {
            readonly type: "invoice.overdue";
        }, {
            readonly type: "invoice.overpaid";
        }, {
            readonly type: "invoice.paid";
        }, {
            readonly type: "invoice.payment_action_required";
        }, {
            readonly type: "invoice.payment_attempt_required";
        }, {
            readonly type: "invoice.payment_failed";
        }, {
            readonly type: "invoice.payment_succeeded";
        }, {
            readonly type: "invoice.sent";
        }, {
            readonly type: "invoice.upcoming";
        }, {
            readonly type: "invoice.updated";
        }, {
            readonly type: "invoice.voided";
        }, {
            readonly type: "invoice.will_be_due";
        }, {
            readonly type: "invoice_payment.paid";
        }, {
            readonly type: "invoiceitem.created";
        }, {
            readonly type: "invoiceitem.deleted";
        }, {
            readonly type: "issuing_authorization.created";
        }, {
            readonly type: "issuing_authorization.request";
        }, {
            readonly type: "issuing_authorization.updated";
        }, {
            readonly type: "issuing_card.created";
        }, {
            readonly type: "issuing_card.updated";
        }, {
            readonly type: "issuing_cardholder.created";
        }, {
            readonly type: "issuing_cardholder.updated";
        }, {
            readonly type: "issuing_dispute.closed";
        }, {
            readonly type: "issuing_dispute.created";
        }, {
            readonly type: "issuing_dispute.funds_reinstated";
        }, {
            readonly type: "issuing_dispute.funds_rescinded";
        }, {
            readonly type: "issuing_dispute.submitted";
        }, {
            readonly type: "issuing_dispute.updated";
        }, {
            readonly type: "issuing_personalization_design.activated";
        }, {
            readonly type: "issuing_personalization_design.deactivated";
        }, {
            readonly type: "issuing_personalization_design.rejected";
        }, {
            readonly type: "issuing_personalization_design.updated";
        }, {
            readonly type: "issuing_token.created";
        }, {
            readonly type: "issuing_token.updated";
        }, {
            readonly type: "issuing_transaction.created";
        }, {
            readonly type: "issuing_transaction.purchase_details_receipt_updated";
        }, {
            readonly type: "issuing_transaction.updated";
        }, {
            readonly type: "mandate.updated";
        }, {
            readonly type: "payment_intent.amount_capturable_updated";
        }, {
            readonly type: "payment_intent.canceled";
        }, {
            readonly type: "payment_intent.created";
        }, {
            readonly type: "payment_intent.partially_funded";
        }, {
            readonly type: "payment_intent.payment_failed";
        }, {
            readonly type: "payment_intent.processing";
        }, {
            readonly type: "payment_intent.requires_action";
        }, {
            readonly type: "payment_intent.succeeded";
        }, {
            readonly type: "payment_link.created";
        }, {
            readonly type: "payment_link.updated";
        }, {
            readonly type: "payment_method.attached";
        }, {
            readonly type: "payment_method.automatically_updated";
        }, {
            readonly type: "payment_method.detached";
        }, {
            readonly type: "payment_method.updated";
        }, {
            readonly type: "payout.canceled";
        }, {
            readonly type: "payout.created";
        }, {
            readonly type: "payout.failed";
        }, {
            readonly type: "payout.paid";
        }, {
            readonly type: "payout.reconciliation_completed";
        }, {
            readonly type: "payout.updated";
        }, {
            readonly type: "person.created";
        }, {
            readonly type: "person.deleted";
        }, {
            readonly type: "person.updated";
        }, {
            readonly type: "plan.created";
        }, {
            readonly type: "plan.deleted";
        }, {
            readonly type: "plan.updated";
        }, {
            readonly type: "price.created";
        }, {
            readonly type: "price.deleted";
        }, {
            readonly type: "price.updated";
        }, {
            readonly type: "product.created";
        }, {
            readonly type: "product.deleted";
        }, {
            readonly type: "product.updated";
        }, {
            readonly type: "promotion_code.created";
        }, {
            readonly type: "promotion_code.updated";
        }, {
            readonly type: "quote.accepted";
        }, {
            readonly type: "quote.canceled";
        }, {
            readonly type: "quote.created";
        }, {
            readonly type: "quote.finalized";
        }, {
            readonly type: "radar.early_fraud_warning.created";
        }, {
            readonly type: "radar.early_fraud_warning.updated";
        }, {
            readonly type: "refund.created";
        }, {
            readonly type: "refund.failed";
        }, {
            readonly type: "refund.updated";
        }, {
            readonly type: "reporting.report_run.failed";
        }, {
            readonly type: "reporting.report_run.succeeded";
        }, {
            readonly type: "reporting.report_type.updated";
        }, {
            readonly type: "reserve.hold.created";
        }, {
            readonly type: "reserve.hold.updated";
        }, {
            readonly type: "reserve.plan.created";
        }, {
            readonly type: "reserve.plan.disabled";
        }, {
            readonly type: "reserve.plan.expired";
        }, {
            readonly type: "reserve.plan.updated";
        }, {
            readonly type: "reserve.release.created";
        }, {
            readonly type: "review.closed";
        }, {
            readonly type: "review.opened";
        }, {
            readonly type: "setup_intent.canceled";
        }, {
            readonly type: "setup_intent.created";
        }, {
            readonly type: "setup_intent.requires_action";
        }, {
            readonly type: "setup_intent.setup_failed";
        }, {
            readonly type: "setup_intent.succeeded";
        }, {
            readonly type: "sigma.scheduled_query_run.created";
        }, {
            readonly type: "source.canceled";
        }, {
            readonly type: "source.chargeable";
        }, {
            readonly type: "source.failed";
        }, {
            readonly type: "source.mandate_notification";
        }, {
            readonly type: "source.refund_attributes_required";
        }, {
            readonly type: "source.transaction.created";
        }, {
            readonly type: "source.transaction.updated";
        }, {
            readonly type: "subscription_schedule.aborted";
        }, {
            readonly type: "subscription_schedule.canceled";
        }, {
            readonly type: "subscription_schedule.completed";
        }, {
            readonly type: "subscription_schedule.created";
        }, {
            readonly type: "subscription_schedule.expiring";
        }, {
            readonly type: "subscription_schedule.released";
        }, {
            readonly type: "subscription_schedule.updated";
        }, {
            readonly type: "tax.settings.updated";
        }, {
            readonly type: "tax_rate.created";
        }, {
            readonly type: "tax_rate.updated";
        }, {
            readonly type: "terminal.reader.action_failed";
        }, {
            readonly type: "terminal.reader.action_succeeded";
        }, {
            readonly type: "terminal.reader.action_updated";
        }, {
            readonly type: "test_helpers.test_clock.advancing";
        }, {
            readonly type: "test_helpers.test_clock.created";
        }, {
            readonly type: "test_helpers.test_clock.deleted";
        }, {
            readonly type: "test_helpers.test_clock.internal_failure";
        }, {
            readonly type: "test_helpers.test_clock.ready";
        }, {
            readonly type: "three_d_secure.authentication.canceled";
        }, {
            readonly type: "three_d_secure.authentication.challenge_started";
        }, {
            readonly type: "three_d_secure.authentication.errored";
        }, {
            readonly type: "three_d_secure.authentication.failed";
        }, {
            readonly type: "three_d_secure.authentication.requires_challenge";
        }, {
            readonly type: "three_d_secure.authentication.requires_submission";
        }, {
            readonly type: "three_d_secure.authentication.succeeded";
        }, {
            readonly type: "topup.canceled";
        }, {
            readonly type: "topup.created";
        }, {
            readonly type: "topup.failed";
        }, {
            readonly type: "topup.reversed";
        }, {
            readonly type: "topup.succeeded";
        }, {
            readonly type: "transfer.created";
        }, {
            readonly type: "transfer.reversed";
        }, {
            readonly type: "transfer.updated";
        }, {
            readonly type: "treasury.credit_reversal.created";
        }, {
            readonly type: "treasury.credit_reversal.posted";
        }, {
            readonly type: "treasury.debit_reversal.completed";
        }, {
            readonly type: "treasury.debit_reversal.created";
        }, {
            readonly type: "treasury.debit_reversal.initial_credit_granted";
        }, {
            readonly type: "treasury.financial_account.closed";
        }, {
            readonly type: "treasury.financial_account.created";
        }, {
            readonly type: "treasury.financial_account.features_status_updated";
        }, {
            readonly type: "treasury.inbound_transfer.canceled";
        }, {
            readonly type: "treasury.inbound_transfer.created";
        }, {
            readonly type: "treasury.inbound_transfer.failed";
        }, {
            readonly type: "treasury.inbound_transfer.succeeded";
        }, {
            readonly type: "treasury.outbound_payment.canceled";
        }, {
            readonly type: "treasury.outbound_payment.created";
        }, {
            readonly type: "treasury.outbound_payment.expected_arrival_date_updated";
        }, {
            readonly type: "treasury.outbound_payment.failed";
        }, {
            readonly type: "treasury.outbound_payment.posted";
        }, {
            readonly type: "treasury.outbound_payment.returned";
        }, {
            readonly type: "treasury.outbound_payment.tracking_details_updated";
        }, {
            readonly type: "treasury.outbound_transfer.canceled";
        }, {
            readonly type: "treasury.outbound_transfer.created";
        }, {
            readonly type: "treasury.outbound_transfer.expected_arrival_date_updated";
        }, {
            readonly type: "treasury.outbound_transfer.failed";
        }, {
            readonly type: "treasury.outbound_transfer.posted";
        }, {
            readonly type: "treasury.outbound_transfer.returned";
        }, {
            readonly type: "treasury.outbound_transfer.tracking_details_updated";
        }, {
            readonly type: "treasury.received_credit.created";
        }, {
            readonly type: "treasury.received_credit.failed";
        }, {
            readonly type: "treasury.received_credit.succeeded";
        }, {
            readonly type: "treasury.received_debit.created";
        }];
        readonly subscribe: {
            readonly credential: "api_key";
            readonly request: "POST /v1/webhook_endpoints";
            readonly body_encoding: "form";
            readonly body: {
                readonly url: "{events_url}";
                readonly enabled_events: "{types}";
            };
            readonly secret: {
                readonly from_response: "{secret}";
            };
            readonly id: "{id}";
            readonly unsubscribe: "DELETE /v1/webhook_endpoints/{subscription_id}";
            readonly response_callback_url: "url";
            readonly response_events: "enabled_events";
            readonly expect: {
                readonly object: "webhook_endpoint";
                readonly status: "enabled";
            };
        };
        readonly send: {
            readonly header: "Authorization";
            readonly value: "Bearer {key}";
        };
    };
    readonly tally: {
        readonly base: "https://api.tally.so";
        readonly types: readonly [{
            readonly type: "FORM_RESPONSE";
        }];
        readonly subscribe: {
            readonly credential: "api_key";
            readonly request: "POST /webhooks";
            readonly inputs: readonly [{
                readonly id: "form_id";
                readonly label: "Form ID";
                readonly help: "The ID of the form to send responses from.";
            }];
            readonly body: {
                readonly formId: "{form_id}";
                readonly url: "{events_url}";
                readonly eventTypes: "{types}";
                readonly signingSecret: "{secret}";
            };
            readonly secret: {
                readonly generate: true;
            };
            readonly id: "{id}";
            readonly unsubscribe: "DELETE /webhooks/{subscription_id}";
            readonly response_callback_url: "url";
            readonly response_events: "eventTypes";
        };
        readonly send: {
            readonly header: "Authorization";
            readonly value: "Bearer {token}";
        };
    };
    readonly telegram: {
        readonly base: "https://api.telegram.org";
        readonly types: readonly [{
            readonly type: "message";
        }, {
            readonly type: "edited_message";
        }, {
            readonly type: "channel_post";
        }, {
            readonly type: "edited_channel_post";
        }, {
            readonly type: "business_connection";
        }, {
            readonly type: "business_message";
        }, {
            readonly type: "edited_business_message";
        }, {
            readonly type: "deleted_business_messages";
        }, {
            readonly type: "guest_message";
        }, {
            readonly type: "message_reaction";
        }, {
            readonly type: "message_reaction_count";
        }, {
            readonly type: "inline_query";
        }, {
            readonly type: "chosen_inline_result";
        }, {
            readonly type: "callback_query";
        }, {
            readonly type: "widget_query";
        }, {
            readonly type: "shared_widget_query";
        }, {
            readonly type: "shipping_query";
        }, {
            readonly type: "pre_checkout_query";
        }, {
            readonly type: "purchased_paid_media";
        }, {
            readonly type: "poll";
        }, {
            readonly type: "poll_answer";
        }, {
            readonly type: "my_chat_member";
        }, {
            readonly type: "chat_member";
        }, {
            readonly type: "chat_join_request";
        }, {
            readonly type: "chat_boost";
        }, {
            readonly type: "removed_chat_boost";
        }, {
            readonly type: "managed_bot";
        }, {
            readonly type: "subscription";
        }, {
            readonly type: "stopped_message_generation";
        }];
        readonly subscribe: {
            readonly credential: "bot_token";
            readonly request: "POST /setWebhook";
            readonly body: {
                readonly url: "{events_url}";
                readonly allowed_updates: "{types}";
                readonly secret_token: "{secret}";
            };
            readonly secret: {
                readonly generate: true;
                readonly pattern: "^[A-Za-z0-9_-]{1,256}$";
            };
            readonly expect: {
                readonly ok: true;
                readonly result: true;
            };
            readonly unsubscribe: "POST /deleteWebhook";
        };
        readonly send: {
            readonly path: "/bot{token}";
        };
    };
    readonly typeform: {
        readonly base: "https://api.typeform.com";
        readonly types: readonly [{
            readonly type: "form_response";
            readonly subscribe_as: "event_types.form_response";
        }];
        readonly subscribe: {
            readonly credential: "token";
            readonly account_input: "form_id";
            readonly endpoint_input: "tag";
            readonly request: "PUT /forms/{form_id}/webhooks/{tag}";
            readonly inputs: readonly [{
                readonly id: "form_id";
                readonly label: "Form ID";
                readonly help: "Find it in your form URL: in https://mysite.typeform.com/to/u6nXL7 the form ID is u6nXL7.";
            }, {
                readonly id: "tag";
                readonly label: "Webhook name";
                readonly help: "Use a unique tag within the form. Reusing a tag updates the existing webhook.";
            }];
            readonly types_as: "flags";
            readonly body: {
                readonly url: "{events_url}";
                readonly enabled: true;
                readonly secret: "{secret}";
                readonly event_types: {
                    readonly form_response: false;
                    readonly form_response_partial: false;
                };
            };
            readonly secret: {
                readonly generate: true;
            };
            readonly id: "{tag}";
            readonly expect: {
                readonly enabled: true;
                readonly verify_ssl: true;
            };
            readonly unsubscribe: "DELETE /forms/{form_id}/webhooks/{subscription_id}";
            readonly response_callback_url: "url";
            readonly response_events: "event_types";
            readonly response_events_format: "flags";
        };
        readonly send: {
            readonly header: "Authorization";
            readonly value: "Bearer {token}";
        };
    };
    readonly vercel: {
        readonly base: "https://api.vercel.com";
        readonly types: readonly [{
            readonly type: "deployment.canceled";
        }, {
            readonly type: "deployment.check-rerequested";
        }, {
            readonly type: "deployment.cleanup";
        }, {
            readonly type: "deployment.created";
        }, {
            readonly type: "deployment.error";
        }, {
            readonly type: "deployment.integration.action.cancel";
        }, {
            readonly type: "deployment.integration.action.cleanup";
        }, {
            readonly type: "deployment.integration.action.start";
        }, {
            readonly type: "deployment.promoted";
        }, {
            readonly type: "deployment.rollback";
        }, {
            readonly type: "deployment.ready";
        }, {
            readonly type: "deployment.succeeded";
        }, {
            readonly type: "domain.created";
        }, {
            readonly type: "domain.auto-renew.changed";
        }, {
            readonly type: "domain.certificate.add";
        }, {
            readonly type: "domain.certificate.add.failed";
        }, {
            readonly type: "domain.certificate.deleted";
        }, {
            readonly type: "domain.certificate.renew";
        }, {
            readonly type: "domain.certificate.renew.failed";
        }, {
            readonly type: "domain.dns.records.changed";
        }, {
            readonly type: "domain.renewal";
        }, {
            readonly type: "domain.renewal.failed";
        }, {
            readonly type: "domain.transfer-in.completed";
        }, {
            readonly type: "domain.transfer-in.failed";
        }, {
            readonly type: "domain.transfer-in.started";
        }, {
            readonly type: "project.domain.created";
        }, {
            readonly type: "project.domain.deleted";
        }, {
            readonly type: "project.domain.moved";
        }, {
            readonly type: "project.domain.unverified";
        }, {
            readonly type: "project.domain.updated";
        }, {
            readonly type: "project.domain.verified";
        }, {
            readonly type: "integration-configuration.permission-upgraded";
        }, {
            readonly type: "integration-configuration.removed";
        }, {
            readonly type: "integration-configuration.scope-change-confirmed";
        }, {
            readonly type: "integration-configuration.transferred";
        }, {
            readonly type: "integration-resource.project-connected";
        }, {
            readonly type: "integration-resource.project-disconnected";
        }, {
            readonly type: "marketplace.invoice.created";
        }, {
            readonly type: "marketplace.invoice.notpaid";
        }, {
            readonly type: "marketplace.invoice.paid";
        }, {
            readonly type: "marketplace.invoice.overdue";
        }, {
            readonly type: "marketplace.invoice.refunded";
        }, {
            readonly type: "marketplace.member.changed";
        }, {
            readonly type: "alerts.triggered";
        }, {
            readonly type: "project.created";
        }, {
            readonly type: "project.env-variable.created";
        }, {
            readonly type: "project.env-variable.updated";
        }, {
            readonly type: "project.env-variable.deleted";
        }, {
            readonly type: "project.removed";
        }, {
            readonly type: "project.renamed";
        }, {
            readonly type: "project.rolling-release.approved";
        }, {
            readonly type: "project.rolling-release.completed";
        }, {
            readonly type: "project.rolling-release.aborted";
        }, {
            readonly type: "project.rolling-release.started";
        }, {
            readonly type: "flag.created";
        }, {
            readonly type: "flag.updated";
        }, {
            readonly type: "flag.deleted";
        }, {
            readonly type: "flag.segment.created";
        }, {
            readonly type: "flag.segment.updated";
        }, {
            readonly type: "flag.segment.deleted";
        }, {
            readonly type: "sandbox.session.started";
        }, {
            readonly type: "sandbox.session.expiring";
        }, {
            readonly type: "sandbox.session.stopped";
        }];
        readonly subscribe: {
            readonly credential: "access_token";
            readonly request: "POST /v1/webhooks";
            readonly body: {
                readonly url: "{events_url}";
                readonly events: "{types}";
            };
            readonly secret: {
                readonly from_response: "{secret}";
            };
            readonly id: "{id}";
            readonly unsubscribe: "DELETE /v1/webhooks/{subscription_id}";
            readonly response_callback_url: "url";
            readonly response_events: "events";
        };
        readonly send: {
            readonly header: "Authorization";
            readonly value: "Bearer {token}";
        };
    };
    readonly webflow: {
        readonly base: "https://api.webflow.com";
        readonly types: readonly [{
            readonly type: "form_submission";
        }];
        readonly subscribe: {
            readonly credential: "app";
            readonly request: "POST /v2/sites/{site_id}/webhooks";
            readonly types_as: "single";
            readonly require_events: true;
            readonly account_input: "site_id";
            readonly response_account: "siteId";
            readonly inputs: readonly [{
                readonly id: "site_id";
                readonly label: "Site ID";
                readonly pattern: "^[0-9a-fA-F]{24}$";
                readonly help: "The ID of the Webflow site the webhooks are made for.";
            }];
            readonly body: {
                readonly triggerType: "{types}";
                readonly url: "{events_url}";
            };
            readonly id: "{id}";
            readonly response_callback_url: "url";
            readonly response_events: "triggerType";
            readonly response_events_format: "single";
            readonly secret: {
                readonly held: true;
            };
            readonly unsubscribe: "DELETE /v2/webhooks/{subscription_id}";
        };
        readonly send: {
            readonly header: "Authorization";
            readonly value: "Bearer {token}";
        };
    };
    readonly zendesk: {
        readonly base: "https://{subdomain}.zendesk.com";
        readonly settings: readonly [{
            readonly id: "subdomain";
            readonly label: "Zendesk subdomain";
            readonly placeholder: "mondocam";
            readonly help: "The first part of your Zendesk address. If the address is https://mondocam.zendesk.com, enter mondocam. Use your Zendesk core subdomain, not a host-mapped one.";
            readonly pattern: "^[A-Za-z0-9-]+$";
        }];
        readonly types: readonly [{
            readonly type: "zen:event-type:ticket.agent_assignment_changed";
        }, {
            readonly type: "zen:event-type:ticket.created";
        }];
        readonly subscribe: {
            readonly credential: "api_token";
            readonly account_input: "account_id";
            readonly account_via_signing_key: true;
            readonly request: "POST /api/v2/webhooks";
            readonly require_events: true;
            readonly inputs: readonly [{
                readonly id: "name";
                readonly label: "Webhook name";
            }, {
                readonly id: "account_id";
                readonly label: "Zendesk account ID";
                readonly pattern: "^[1-9][0-9]*$";
            }];
            readonly body: {
                readonly webhook: {
                    readonly name: "{name}";
                    readonly endpoint: "{events_url}";
                    readonly http_method: "POST";
                    readonly request_format: "json";
                    readonly status: "inactive";
                    readonly subscriptions: "{types}";
                };
            };
            readonly id: "{webhook.id}";
            readonly response_callback_url: "webhook.endpoint";
            readonly response_events: "webhook.subscriptions";
            readonly secret: {
                readonly retrieve: {
                    readonly request: "GET /api/v2/webhooks/{subscription_id}/signing_secret";
                    readonly field: "signing_secret.secret";
                    readonly expect: {
                        readonly "signing_secret.algorithm": "SHA256";
                    };
                };
            };
            readonly activate: {
                readonly request: "PATCH /api/v2/webhooks/{subscription_id}";
                readonly request_media_type: "application/merge-patch+json";
                readonly body: {
                    readonly webhook: {
                        readonly status: "active";
                    };
                };
                readonly create_expect: {
                    readonly "webhook.status": "inactive";
                };
                readonly response_id: "webhook.id";
                readonly response_callback_url: "webhook.endpoint";
                readonly expect: {
                    readonly "webhook.status": "active";
                };
                readonly confirm: {
                    readonly request: "GET /api/v2/webhooks/{subscription_id}";
                    readonly acknowledgement_status: 204;
                };
            };
            readonly unsubscribe: "DELETE /api/v2/webhooks/{subscription_id}";
        };
        readonly send: {
            readonly basic: {
                readonly username: "{email}/token";
                readonly password: "{api_token}";
            };
        };
    };
};
