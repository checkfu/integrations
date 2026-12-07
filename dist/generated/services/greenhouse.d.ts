declare const _default: {
    readonly format: 1;
    readonly id: "greenhouse";
    readonly name: "Greenhouse";
    readonly reference: {
        readonly domain: "greenhouse.io";
        readonly categories: readonly ["recruiting"];
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://harvest.greenhouse.io";
                readonly accepts: readonly [{
                    readonly credential: "harvest";
                }];
                readonly check: {
                    readonly request: "GET /v3/users";
                };
                readonly actions: readonly [{
                    readonly name: "list_users";
                    readonly request: "GET /v3/users";
                    readonly summary: "List users. Optional query: per_page (1 to 500, default 100), ids, created_at, updated_at, deactivated, primary_email, office_ids, department_ids, fields, show_service_accounts. Next page: pass the cursor from the previous response's header as cursor, with no other parameters.";
                }, {
                    readonly name: "list_jobs";
                    readonly request: "GET /v3/jobs";
                    readonly summary: "List jobs. Optional query: per_page (1 to 500, default 100), ids, status (open, draft, closed), created_at, updated_at, opened_at, closed_at, requisition_id, department_id, office_id, confidential, fields. Next page: pass the cursor from the previous response's header as cursor, with no other parameters.";
                }, {
                    readonly name: "list_candidates";
                    readonly request: "GET /v3/candidates";
                    readonly summary: "List candidates. Optional query: per_page (1 to 500, default 100), ids, email, tag, created_at, updated_at, last_activity_at, private, custom_field_option_id, fields. Next page: pass the cursor from the previous response's header as cursor, with no other parameters.";
                }];
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "webhook_secret";
                }];
                readonly by_hand: true;
                readonly setup: readonly ["In Greenhouse, create a webhook and give it a name, which is only a label.", "Set the endpoint URL to {events_url}. It must be a valid HTTPS URL. Greenhouse pings it when you save, and if the ping fails the webhook is created disabled and must be enabled by hand.", "Enter a secret key, which Greenhouse uses to generate the signature, and paste the same value into the box below.", "Choose the events you want sent, then save."];
                readonly verify: {
                    readonly type: "hmac_sha256";
                    readonly encoding: "hex";
                    readonly header: "Signature";
                    readonly header_format: "sha256 {signature}";
                    readonly signed_content: "{body}";
                };
                readonly event_type: "{body.action}";
                readonly event_id: "{header.Greenhouse-Event-ID}";
                readonly types: readonly [{
                    readonly type: "new_candidate_application";
                    readonly summary: "Application created.";
                }, {
                    readonly type: "delete_application";
                    readonly summary: "Application deleted.";
                }, {
                    readonly type: "application_updated";
                    readonly summary: "Application updated.";
                }, {
                    readonly type: "offer_created";
                    readonly summary: "Offer created.";
                }, {
                    readonly type: "offer_approved";
                    readonly summary: "Offer approved.";
                }, {
                    readonly type: "offer_updated";
                    readonly summary: "Offer updated.";
                }, {
                    readonly type: "offer_deleted";
                    readonly summary: "Offer deleted.";
                }, {
                    readonly type: "new_prospect_application";
                    readonly summary: "Prospect created.";
                }, {
                    readonly type: "delete_candidate";
                    readonly summary: "Candidate deleted.";
                }, {
                    readonly type: "hire_candidate";
                    readonly summary: "Candidate hired.";
                }, {
                    readonly type: "merge_candidate";
                    readonly summary: "A candidate or prospect is merged into another record.";
                }, {
                    readonly type: "candidate_stage_change";
                    readonly summary: "A candidate's application moves to a different stage.";
                }, {
                    readonly type: "unhire_candidate";
                    readonly summary: "The Unhire button is clicked on a hired candidate.";
                }, {
                    readonly type: "reject_candidate";
                    readonly summary: "A candidate or prospect is rejected for a position.";
                }, {
                    readonly type: "unreject_candidate";
                    readonly summary: "A candidate or prospect is unrejected.";
                }, {
                    readonly type: "update_candidate";
                    readonly summary: "A standard or custom candidate field changes.";
                }, {
                    readonly type: "candidate_anonymized";
                    readonly summary: "A candidate receives an anonymize event.";
                }, {
                    readonly type: "interview_deleted";
                    readonly summary: "A scheduled interview is cancelled or deleted directly.";
                }, {
                    readonly type: "scorecard_deleted";
                    readonly summary: "Individual scorecards are destroyed.";
                }, {
                    readonly type: "job_created";
                    readonly summary: "A job is created from scratch or copied.";
                }, {
                    readonly type: "job_updated";
                    readonly summary: "Certain job fields or custom fields change.";
                }, {
                    readonly type: "job_deleted";
                    readonly summary: "A closed job is deleted from the Job Dashboard.";
                }, {
                    readonly type: "job_approved";
                    readonly summary: "The final approval arrives in a job's approval flow.";
                }, {
                    readonly type: "job_post_created";
                    readonly summary: "A job post or prospect post is created.";
                }, {
                    readonly type: "job_post_updated";
                    readonly summary: "A post is edited or its live status is toggled.";
                }, {
                    readonly type: "job_post_deleted";
                    readonly summary: "A non-live post is deleted.";
                }, {
                    readonly type: "job_interview_stage_deleted";
                    readonly summary: "An interview stage is removed from a job.";
                }, {
                    readonly type: "department_deleted";
                    readonly summary: "A department is removed from the Organization screen.";
                }, {
                    readonly type: "office_deleted";
                    readonly summary: "An office is removed from the Organization screen.";
                }];
            };
        };
        readonly credentials: {
            readonly harvest: {
                readonly type: "client_credentials";
                readonly label: "Harvest v3 Client ID and Client Secret";
                readonly permissions: "Acts as the integration service user of the Greenhouse account (no person signs in), with the scopes set on the credentials in Greenhouse: it can call the Harvest v3 API operations those scopes allow, which can include reading candidates, jobs and users.";
                readonly token_url: "https://auth.greenhouse.io/token";
                readonly scopes: readonly [];
                readonly client_auth: "client_secret_basic";
                readonly client: {
                    readonly setup: readonly ["In Greenhouse, create Harvest V3 (OAuth) credentials for a custom integration, which gives a Client ID and a Client Secret.", "In Greenhouse, set the scopes the credentials may use, such as the list scopes for users, jobs and candidates.", "Enter the Client ID and Client Secret below."];
                };
            };
            readonly webhook_secret: {
                readonly type: "secret";
                readonly label: "Greenhouse webhook secret key";
                readonly permissions: "Proves an event came from a webhook you set up in Greenhouse. Grants no access to Greenhouse.";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "Secret key";
                    readonly secret: true;
                    readonly help: "The secret key you typed when you created the webhook in Greenhouse. Greenhouse signs every delivery with it.";
                }];
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developers.greenhouse.io/", "https://www.greenhouse.com/", "https://www.greenhouse.com/pricing", "https://support.greenhouse.io/hc/en-us", "https://brand.greenhouse.com/", "https://brand.greenhouse.com/trademark-guidelines"];
            };
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://docs.greenhouse.io/webhooks.html", "https://harvestdocs.greenhouse.io/docs/authentication.md"];
            };
            readonly events: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://docs.greenhouse.io/webhooks.html"];
            };
            readonly api: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://harvestdocs.greenhouse.io/docs/authentication.md", "https://harvestdocs.greenhouse.io/llms.txt", "https://harvestdocs.greenhouse.io/reference/get_v3-users.md", "https://harvestdocs.greenhouse.io/reference/get_v3-jobs.md", "https://harvestdocs.greenhouse.io/reference/get_v3-candidates.md", "https://docs.greenhouse.io/harvest.html"];
            };
        };
    };
};
export default _default;
