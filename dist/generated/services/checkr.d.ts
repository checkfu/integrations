declare const _default: {
    readonly format: 1;
    readonly id: "checkr";
    readonly name: "Checkr";
    readonly surfaces: {
        readonly webhook: {
            readonly setup: "import";
        };
    };
    readonly reference: {
        readonly domain: "checkr.com";
        readonly categories: readonly ["background-checks"];
        readonly surfaces: {
            readonly mcp: {
                readonly url: "https://mcp.checkr.com/customer/";
                readonly registration: "client_id_document";
                readonly accepts: readonly [{
                    readonly credential: "sign_in";
                }];
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                }];
                readonly setup: readonly ["In the Checkr Dashboard, open Account Settings, then Developer Settings, and add a webhook URL (up to two are allowed).", "URL: {events_url}", "The URL must be HTTPS and publicly reachable.", "Paste the account's oldest Secret API key into the box below. Checkr has no separate webhook signing secret."];
                readonly verify: {
                    readonly type: "hmac_sha256";
                    readonly encoding: "hex";
                    readonly header: "X-Checkr-Signature";
                    readonly header_format: "{signature}";
                    readonly signed_content: "{body}";
                };
                readonly examples: readonly [{
                    readonly name: "Checkr verification repository compact JSON vector";
                    readonly source: "https://github.com/checkr/webhook-verification-examples/blob/eea406d991bec43d6b77932d68f1825d444cc03e/verify_signature.js#L9-L17";
                    readonly at: "2026-12-07T00:00:00Z";
                    readonly secret: "test-secret";
                    readonly headers: {
                        readonly "X-Checkr-Signature": "b7412f05e981a473b5ecbdb5393afaea02a679db6d7c8e56803512ec4ba98151";
                    };
                    readonly body: "{\"monday\":\"75F\",\"tuesday\":\"80F\"}";
                    readonly expected: {
                        readonly proof: "signature";
                        readonly event: null;
                        readonly id: null;
                        readonly account: null;
                    };
                }];
                readonly occurred_at: {
                    readonly value: "{body.created_at}";
                    readonly unit: "iso";
                };
                readonly event_type: "{body.type}";
                readonly event_id: "{body.id}";
                readonly types: readonly [{
                    readonly type: "candidate.created";
                    readonly summary: "Sent for the candidate.created event (candidate).";
                }, {
                    readonly type: "candidate.id_required";
                    readonly summary: "Sent for the candidate.id_required event (candidate).";
                }, {
                    readonly type: "candidate.driver_abstract_required";
                    readonly summary: "Sent for the candidate.driver_abstract_required event (candidate).";
                }, {
                    readonly type: "candidate.driver_license_required";
                    readonly summary: "Sent for the candidate.driver_license_required event (candidate).";
                }, {
                    readonly type: "candidate.updated";
                    readonly summary: "Sent for the candidate.updated event (candidate).";
                }, {
                    readonly type: "candidate.pre_adverse_action";
                    readonly summary: "Sent for the candidate.pre_adverse_action event (candidate).";
                }, {
                    readonly type: "candidate.post_adverse_action";
                    readonly summary: "Sent for the candidate.post_adverse_action event (candidate).";
                }, {
                    readonly type: "invitation.created";
                    readonly summary: "Sent for the invitation.created event (invitation).";
                }, {
                    readonly type: "invitation.completed";
                    readonly summary: "Sent for the invitation.completed event (invitation).";
                }, {
                    readonly type: "invitation.expired";
                    readonly summary: "Sent for the invitation.expired event (invitation).";
                }, {
                    readonly type: "invitation.deleted";
                    readonly summary: "Sent for the invitation.deleted event (invitation).";
                }, {
                    readonly type: "verification.created";
                    readonly summary: "Sent for the verification.created event (verification).";
                }, {
                    readonly type: "verification.completed";
                    readonly summary: "Sent for the verification.completed event (verification).";
                }, {
                    readonly type: "verification.processed";
                    readonly summary: "Sent for a verification; for automatic verifications it may arrive before or after verification.completed.";
                }, {
                    readonly type: "report.created";
                    readonly summary: "Sent for the report.created event (report).";
                }, {
                    readonly type: "report.updated";
                    readonly summary: "Sent for the report.updated event (report).";
                }, {
                    readonly type: "report.canceled";
                    readonly summary: "Sent for the report.canceled event (report).";
                }, {
                    readonly type: "report.upgraded";
                    readonly summary: "Sent for the report.upgraded event (report).";
                }, {
                    readonly type: "report.completed";
                    readonly summary: "Sent for the report.completed event (report).";
                }, {
                    readonly type: "report.suspended";
                    readonly summary: "Sent for the report.suspended event (report).";
                }, {
                    readonly type: "report.resumed";
                    readonly summary: "Sent for the report.resumed event (report).";
                }, {
                    readonly type: "report.paused";
                    readonly summary: "Sent for Enterprise Progressive reports awaiting a review decision.";
                }, {
                    readonly type: "report.disputed";
                    readonly summary: "Sent for the report.disputed event (report).";
                }, {
                    readonly type: "report.dispute_completed";
                    readonly summary: "Sent when a report dispute completes; the payload includes a dispute_summary with unresolved_disputes and a disputes array.";
                }, {
                    readonly type: "report.pre_adverse_action";
                    readonly summary: "Sent for the report.pre_adverse_action event (report).";
                }, {
                    readonly type: "report.post_adverse_action";
                    readonly summary: "Sent for the report.post_adverse_action event (report).";
                }, {
                    readonly type: "report.engaged";
                    readonly summary: "Sent for the report.engaged event (report).";
                }, {
                    readonly type: "adverse_action.created";
                    readonly summary: "Sent for the adverse_action.created event (adverse action).";
                }, {
                    readonly type: "adverse_action.completed";
                    readonly summary: "Sent for the adverse_action.completed event (adverse action).";
                }, {
                    readonly type: "adverse_action.paused";
                    readonly summary: "Sent for the adverse_action.paused event (adverse action).";
                }, {
                    readonly type: "adverse_action.resumed";
                    readonly summary: "Sent for the adverse_action.resumed event (adverse action).";
                }, {
                    readonly type: "adverse_action.canceled";
                    readonly summary: "Sent for the adverse_action.canceled event (adverse action).";
                }, {
                    readonly type: "adverse_action.notice_not_delivered";
                    readonly summary: "Sent for the adverse_action.notice_not_delivered event (adverse action).";
                }, {
                    readonly type: "package.created";
                    readonly summary: "Sent for the package.created event (package).";
                }, {
                    readonly type: "package.updated";
                    readonly summary: "Sent for the package.updated event (package).";
                }, {
                    readonly type: "package.deleted";
                    readonly summary: "Sent for the package.deleted event (package).";
                }, {
                    readonly type: "continuous_check.subscription_error";
                    readonly summary: "Sent for the continuous_check.subscription_error event (continuous check).";
                }, {
                    readonly type: "continuous_check.confirmation_required";
                    readonly summary: "Sent for the continuous_check.confirmation_required event (continuous check).";
                }, {
                    readonly type: "form_i9_v2.created";
                    readonly summary: "Sent for the form_i9_v2.created event (form i9 v2).";
                }, {
                    readonly type: "form_i9_v2.updated";
                    readonly summary: "Sent for the form_i9_v2.updated event (form i9 v2).";
                }, {
                    readonly type: "form_i9_v2.completed";
                    readonly summary: "Sent for the form_i9_v2.completed event (form i9 v2).";
                }];
            };
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with Checkr";
                readonly permissions: "What the signed-in person can see through the Customer MCP server: report and candidate details with full SSN, date of birth, address and record-level detail redacted.";
                readonly discover: "https://mcp.checkr.com/customer/";
            };
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Secret API key";
                readonly permissions: "Proves a webhook came from Checkr. Checkr signs webhooks with the account's oldest Secret API key, and the same key has full API access, so keep it private.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Oldest Secret API key";
                    readonly secret: true;
                    readonly help: "Created in the Checkr Dashboard under Account Settings, Developer Settings. Checkr signs webhooks with the oldest Secret key, so do not delete it.";
                }];
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://checkr.com", "https://checkr.com/brand", "https://docs.checkr.com/workforce.md"];
            };
            readonly mcp: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://docs.checkr.com/mcp/customer/introduction"];
            };
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://docs.checkr.com/apis/webhooks", "https://docs.checkr.com/get-started/prerequisites"];
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.checkr.com/apis/webhooks", "https://docs.checkr.com/apis/openapi/webhooks", "https://github.com/checkr/webhook-verification-examples/blob/eea406d991bec43d6b77932d68f1825d444cc03e/verify_signature.js"];
            };
        };
    };
};
export default _default;
