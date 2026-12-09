declare const _default: {
    readonly format: 1;
    readonly id: "ashby";
    readonly name: "Ashby";
    readonly surfaces: {
        readonly webhook: {
            readonly setup: "import";
        };
    };
    readonly reference: {
        readonly domain: "ashbyhq.com";
        readonly categories: readonly ["recruiting"];
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://api.ashbyhq.com";
                readonly headers: {
                    readonly "Ashby-Version": "2026-01-01";
                };
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly basic: {
                            readonly username: "{key}";
                            readonly password: "";
                        };
                    };
                }];
                readonly check: {
                    readonly request: "POST /apiKey.info";
                    readonly account: "{results.title}";
                };
                readonly actions: readonly [{
                    readonly name: "api_key_info";
                    readonly request: "POST /apiKey.info";
                    readonly summary: "Return details about the API key that made the request (title, creation time, scopes).";
                    readonly input: {};
                }, {
                    readonly name: "create_webhook";
                    readonly request: "POST /webhook.create";
                    readonly summary: "Create a webhook setting from webhookType, requestUrl and secretToken (all required). Needs the apiKeysWrite permission.";
                    readonly input: {
                        readonly webhookType: {
                            readonly type: "string";
                            readonly required: true;
                            readonly description: "The type of webhook to create";
                            readonly enum: readonly ["applicationSubmit", "applicationUpdate", "candidateHire", "candidateStageChange", "candidateDelete", "candidateMerge", "candidateRecentEmailMessagesUpdated", "interviewPlanTransition", "interviewScheduleCreate", "interviewScheduleUpdate", "jobCreate", "jobUpdate", "jobPostingUpdate", "jobPostingDelete", "jobPostingPublish", "jobPostingUnpublish", "openingCreate", "openingDelete", "openingUpdate", "offerCreate", "offerUpdate", "offerDelete", "pushToHRIS", "surveySubmit", "takeHomeAssignmentAssigned", "takeHomeAssignmentCancelled", "takeHomeAssignmentCompleted", "takeHomeAssignmentSubmitted", "signatureRequestUpdate"];
                        };
                        readonly requestUrl: {
                            readonly type: "string";
                            readonly required: true;
                            readonly description: "The URL the webhook will send requests to";
                        };
                        readonly secretToken: {
                            readonly type: "string";
                            readonly required: true;
                            readonly description: "The secret token used to sign the webhook request.";
                        };
                    };
                }, {
                    readonly name: "delete_webhook";
                    readonly request: "POST /webhook.delete";
                    readonly summary: "Delete a webhook setting by its webhookId. Needs the apiKeysWrite permission.";
                    readonly input: {
                        readonly webhookId: {
                            readonly type: "string";
                            readonly required: true;
                            readonly description: "The id of the webhook setting to delete";
                        };
                    };
                }];
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "webhook_secret";
                }];
                readonly setup: readonly ["In Ashby, go to Admin, Integrations, Webhooks and click New.", "Set the request URL to {events_url} and choose the webhook event type from the dropdown.", "Enter a secret token and paste the same value into the box below. Create one webhook for each event type you want.", "Ashby sends a ping when a webhook is created or edited. If the address does not answer, or answers with an error code above 400, the webhook is created but disabled; fix the address, check the enabled box and click Update."];
                readonly subscribe: {
                    readonly credential: "api_key";
                    readonly api_headers: readonly ["Ashby-Version"];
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
                    readonly response_example: {
                        readonly source: "https://developers.ashbyhq.com/reference/webhookcreate-1";
                        readonly request_url: "https://example.com/webhooks";
                        readonly request_events: readonly ["applicationSubmit"];
                        readonly request: {
                            readonly method: "POST";
                            readonly url: "https://api.ashbyhq.com/webhook.create";
                            readonly headers: {
                                readonly "Ashby-Version": "2026-01-01";
                            };
                            readonly secret: "fixture-signing-token";
                            readonly body: {
                                readonly webhookType: "applicationSubmit";
                                readonly requestUrl: "https://example.com/webhooks";
                                readonly secretToken: "fixture-signing-token";
                            };
                        };
                        readonly body: {
                            readonly success: true;
                            readonly results: {
                                readonly id: "e9ed20fd-d45f-4aad-8a00-a19bfba0083e";
                                readonly enabled: true;
                                readonly requestUrl: "https://example.com/webhooks";
                                readonly webhookType: "applicationSubmit";
                                readonly secretToken: "fixture-signing-token";
                            };
                        };
                        readonly cleanup_request: {
                            readonly method: "POST";
                            readonly url: "https://api.ashbyhq.com/webhook.delete";
                            readonly headers: {
                                readonly "Ashby-Version": "2026-01-01";
                            };
                            readonly body: {
                                readonly webhookId: "e9ed20fd-d45f-4aad-8a00-a19bfba0083e";
                            };
                        };
                        readonly cleanup_response: {
                            readonly source: "https://developers.ashbyhq.com/reference/webhookdelete-1";
                            readonly status: 200;
                            readonly body: {
                                readonly success: true;
                                readonly results: {
                                    readonly webhookId: "e9ed20fd-d45f-4aad-8a00-a19bfba0083e";
                                };
                            };
                        };
                    };
                };
                readonly verify: {
                    readonly type: "hmac_sha256";
                    readonly encoding: "hex";
                    readonly header: "Ashby-Signature";
                    readonly header_format: "sha256={signature}";
                    readonly signed_content: "{body}";
                };
                readonly handshake: {
                    readonly when: {
                        readonly method: "POST";
                        readonly values: {
                            readonly "{body.action}": "ping";
                        };
                    };
                    readonly verify: true;
                    readonly respond: {
                        readonly status: 200;
                    };
                };
                readonly event_type: "{body.action}";
                readonly event_id: "{body.webhookActionId}";
                readonly field_formats: {
                    readonly id: "uuid";
                };
                readonly examples: readonly [{
                    readonly name: "Documented HMAC recipe with a synthetic event";
                    readonly source: "https://developers.ashbyhq.com/docs/authenticating-webhooks";
                    readonly at: "2026-12-09T00:00:00Z";
                    readonly secret: "fixture-rpc-hook-signing-key";
                    readonly headers: {
                        readonly "Ashby-Signature": "sha256=6ad112137023e0b73d85209764fed5f87528f7cf454c12c56a2495437b4a7106";
                    };
                    readonly body: "{\"webhookActionId\":\"75395d87-4044-4dc4-bc29-0cec185e5f06\",\"action\":\"candidateStageChange\",\"data\":{}}";
                    readonly expected: {
                        readonly proof: "signature";
                        readonly event: "candidateStageChange";
                        readonly id: "75395d87-4044-4dc4-bc29-0cec185e5f06";
                        readonly account: null;
                    };
                }];
                readonly ignore_types: readonly ["ping"];
                readonly types: readonly [{
                    readonly type: "applicationSubmit";
                    readonly summary: "A candidate submits an application or is manually added to Ashby, but not for bulk imports or integration syncs.";
                }, {
                    readonly type: "applicationUpdate";
                    readonly summary: "There is an update to an application.";
                }, {
                    readonly type: "candidateHire";
                    readonly summary: "A candidate is hired (including candidates that are hired on confidential jobs).";
                }, {
                    readonly type: "candidateStageChange";
                    readonly summary: "A candidate changes stages in an application.";
                }, {
                    readonly type: "candidateDelete";
                    readonly summary: "A candidate is deleted.";
                }, {
                    readonly type: "candidateMerge";
                    readonly summary: "A candidate is merged.";
                }, {
                    readonly type: "candidateRecentEmailMessagesUpdated";
                    readonly summary: "A candidate's recent email messages may have changed.";
                }, {
                    readonly type: "interviewPlanTransition";
                    readonly summary: "A job's interview plan is switched to a different plan.";
                }, {
                    readonly type: "interviewScheduleCreate";
                    readonly summary: "An interview schedule is created.";
                }, {
                    readonly type: "interviewScheduleUpdate";
                    readonly summary: "An interview schedule is updated, including when interviews within a schedule are booked, changed, or canceled.";
                }, {
                    readonly type: "jobCreate";
                    readonly summary: "A job is created.";
                }, {
                    readonly type: "jobUpdate";
                    readonly summary: "A job is updated. Also sent for interviewPlanTransition.";
                }, {
                    readonly type: "jobPostingUpdate";
                    readonly summary: "A job posting is updated.";
                }, {
                    readonly type: "jobPostingPublish";
                    readonly summary: "A job posting is published. Also sends jobPostingUpdate.";
                }, {
                    readonly type: "jobPostingUnpublish";
                    readonly summary: "A job posting is unpublished.";
                }, {
                    readonly type: "jobPostingDelete";
                    readonly summary: "A job posting is deleted.";
                }, {
                    readonly type: "openingCreate";
                    readonly summary: "An opening is created.";
                }, {
                    readonly type: "openingUpdate";
                    readonly summary: "An opening is updated.";
                }, {
                    readonly type: "openingDelete";
                    readonly summary: "An opening is deleted.";
                }, {
                    readonly type: "offerCreate";
                    readonly summary: "A new offer process is created for a candidate.";
                }, {
                    readonly type: "offerUpdate";
                    readonly summary: "An offer is updated.";
                }, {
                    readonly type: "offerDelete";
                    readonly summary: "An offer process is deleted.";
                }, {
                    readonly type: "pushToHRIS";
                    readonly summary: "A candidate is pushed to an HRIS system.";
                }, {
                    readonly type: "surveySubmit";
                    readonly summary: "A candidate submits a non-anonymous survey; not sent for anonymous survey submissions.";
                }, {
                    readonly type: "signatureRequestUpdate";
                    readonly summary: "Requests for e-signatures are sent, cancelled, completed, or deleted.";
                }, {
                    readonly type: "takeHomeAssignmentAssigned";
                    readonly summary: "A candidate's take-home assignment enters Waiting On Submission.";
                }, {
                    readonly type: "takeHomeAssignmentCancelled";
                    readonly summary: "A candidate's take-home assignment is cancelled.";
                }, {
                    readonly type: "takeHomeAssignmentCompleted";
                    readonly summary: "A candidate's take-home assignment is completed.";
                }, {
                    readonly type: "takeHomeAssignmentSubmitted";
                    readonly summary: "A candidate submits their take-home assignment and it enters Waiting On Feedback.";
                }];
            };
        };
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Ashby API key";
                readonly permissions: "Reads and changes the Ashby account's data through the API, limited to the permissions given to that key; creating or deleting webhooks needs the apiKeysWrite permission.";
                readonly fields: readonly [{
                    readonly id: "key";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "An Ashby Admin manages API keys, and the permissions of existing keys, in the Ashby web app at https://app.ashbyhq.com/admin/api/credentials.";
                }];
            };
            readonly webhook_secret: {
                readonly type: "secret";
                readonly label: "Webhook secret token";
                readonly permissions: "Proves an event came from the Ashby webhook it was set up on. Grants no access to Ashby.";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "Secret token";
                    readonly secret: true;
                    readonly help: "The secret token entered when the webhook was created in Ashby. Ashby recommends one, though it is optional.";
                }];
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://www.ashbyhq.com", "https://developers.ashbyhq.com/llms.txt", "https://www.ashbyhq.com/pricing", "https://status.ashbyhq.com/", "https://www.ashbyhq.com/support", "https://www.ashbyhq.com/product-updates"];
            };
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developers.ashbyhq.com/reference/authentication", "https://developers.ashbyhq.com/docs/authenticating-webhooks"];
            };
            readonly api: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developers.ashbyhq.com/reference/authentication", "https://developers.ashbyhq.com/reference/apikeyinfo", "https://developers.ashbyhq.com/reference/versioning", "https://developers.ashbyhq.com/reference/webhookcreate-1", "https://developers.ashbyhq.com/reference/webhookdelete-1"];
            };
            readonly events: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developers.ashbyhq.com/docs/setting-up-webhooks.md", "https://developers.ashbyhq.com/docs/authenticating-webhooks", "https://developers.ashbyhq.com/docs/common-payload-data", "https://developers.ashbyhq.com/docs/retries.md", "https://developers.ashbyhq.com/reference/versioning", "https://developers.ashbyhq.com/reference/webhookcreate-1", "https://developers.ashbyhq.com/reference/webhookcreate-1.md", "https://developers.ashbyhq.com/reference/webhookdelete-1", "https://developers.ashbyhq.com/reference/webhookdelete-1.md", "https://developers.ashbyhq.com/reference/pingwebhook", "https://developers.ashbyhq.com/reference/applicationsubmitwebhook", "https://developers.ashbyhq.com/reference/applicationupdatewebhook", "https://developers.ashbyhq.com/reference/candidatehirewebhook", "https://developers.ashbyhq.com/reference/candidatestagechangewebhook", "https://developers.ashbyhq.com/reference/candidatedeletewebhook", "https://developers.ashbyhq.com/reference/candidatemergewebhook", "https://developers.ashbyhq.com/reference/candidaterecentemailmessagesupdatedwebhook", "https://developers.ashbyhq.com/reference/interviewplantransitionwebhook", "https://developers.ashbyhq.com/reference/interviewschedulecreatewebhook", "https://developers.ashbyhq.com/reference/interviewscheduleupdatewebhook", "https://developers.ashbyhq.com/reference/jobcreatewebhook", "https://developers.ashbyhq.com/reference/jobupdatewebhook", "https://developers.ashbyhq.com/reference/jobpostingupdatewebhook", "https://developers.ashbyhq.com/reference/jobpostingpublishwebhook", "https://developers.ashbyhq.com/reference/jobpostingunpublishwebhook", "https://developers.ashbyhq.com/reference/jobpostingdeletewebhook", "https://developers.ashbyhq.com/reference/openingcreatewebhook", "https://developers.ashbyhq.com/reference/openingupdatewebhook", "https://developers.ashbyhq.com/reference/openingdeletewebhook", "https://developers.ashbyhq.com/reference/offercreatewebhook", "https://developers.ashbyhq.com/reference/offerupdatewebhook", "https://developers.ashbyhq.com/reference/offerdeletewebhook", "https://developers.ashbyhq.com/reference/pushtohriswebhook", "https://developers.ashbyhq.com/reference/surveysubmitwebhook", "https://developers.ashbyhq.com/reference/signaturerequestupdatewebhook", "https://developers.ashbyhq.com/reference/takehomeassignmentassignedwebhook", "https://developers.ashbyhq.com/reference/takehomeassignmentcancelledwebhook", "https://developers.ashbyhq.com/reference/takehomeassignmentcompletedwebhook", "https://developers.ashbyhq.com/reference/takehomeassignmentsubmittedwebhook"];
            };
        };
    };
};
export default _default;
