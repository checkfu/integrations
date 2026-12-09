export declare const webhook_setup: {
    readonly agentmail: {
        readonly name: "AgentMail";
        readonly requiresAccount: false;
        readonly events: readonly ["message.received", "message.sent", "message.delivered", "message.bounced", "message.complained", "message.rejected", "message.opened", "domain.verified"];
    };
    readonly airtable: {
        readonly name: "Airtable";
        readonly requiresAccount: false;
        readonly managedOnly: true;
        readonly events: readonly ["changes"];
        readonly requires: "Creator level permissions on the base. Webhooks made with a personal access token or OAuth token expire after 7 days unless refreshed, and a base holds 10 webhooks at most (2 per OAuth integration).";
    };
    readonly ashby: {
        readonly name: "Ashby";
        readonly requiresAccount: false;
        readonly requiresProvisioningAcknowledgement: true;
        readonly events: readonly ["applicationSubmit", "applicationUpdate", "candidateHire", "candidateStageChange", "candidateDelete", "candidateMerge", "candidateRecentEmailMessagesUpdated", "interviewPlanTransition", "interviewScheduleCreate", "interviewScheduleUpdate", "jobCreate", "jobUpdate", "jobPostingUpdate", "jobPostingPublish", "jobPostingUnpublish", "jobPostingDelete", "openingCreate", "openingUpdate", "openingDelete", "offerCreate", "offerUpdate", "offerDelete", "pushToHRIS", "surveySubmit", "signatureRequestUpdate", "takeHomeAssignmentAssigned", "takeHomeAssignmentCancelled", "takeHomeAssignmentCompleted", "takeHomeAssignmentSubmitted"];
    };
    readonly beehiiv: {
        readonly name: "Beehiiv";
        readonly requiresAccount: false;
        readonly events: readonly ["post.sent", "subscription.confirmed"];
        readonly requires: "Beehiiv Lite or higher, with permission to manage webhooks for the selected publication.";
    };
    readonly bigcommerce: {
        readonly name: "BigCommerce";
        readonly requiresAccount: true;
        readonly events: readonly ["store/order/statusUpdated"];
        readonly requires: "Access to the app and its webhook configuration. The callback must use HTTPS on port 443.";
    };
    readonly box: {
        readonly name: "Box";
        readonly requiresAccount: true;
        readonly events: readonly ["COLLABORATION.CREATED", "COLLABORATION.ACCEPTED", "COLLABORATION.REJECTED", "COLLABORATION.REMOVED", "COLLABORATION.UPDATED", "FILE.UPLOADED", "FOLDER.CREATED", "FOLDER.RENAMED", "FOLDER.DOWNLOADED", "FOLDER.RESTORED", "FOLDER.DELETED", "FOLDER.COPIED", "FOLDER.MOVED", "FOLDER.TRASHED", "DOCGEN_DOCUMENT_GENERATION_FAILED", "DOCGEN_DOCUMENT_GENERATION_STARTED", "DOCGEN_DOCUMENT_GENERATION_SUCCEEDED", "COMMENT.CREATED", "COMMENT.UPDATED", "COMMENT.DELETED", "FILE.PREVIEWED", "FILE.DOWNLOADED", "FILE.TRASHED", "FILE.DELETED", "FILE.RESTORED", "FILE.COPIED", "FILE.MOVED", "FILE.LOCKED", "FILE.UNLOCKED", "FILE.RENAMED", "METADATA_INSTANCE.CREATED", "METADATA_INSTANCE.UPDATED", "METADATA_INSTANCE.DELETED", "SHARED_LINK.DELETED", "SHARED_LINK.CREATED", "SHARED_LINK.UPDATED", "TASK_ASSIGNMENT.CREATED", "TASK_ASSIGNMENT.UPDATED", "SIGN_REQUEST.COMPLETED", "SIGN_REQUEST.DECLINED", "SIGN_REQUEST.EXPIRED", "SIGN_REQUEST.SIGNER_EMAIL_BOUNCED", "SIGN_REQUEST.SIGNER_SIGNED", "SIGN_REQUEST.SIGNATURE_REQUESTED", "SIGN_REQUEST.ERROR_FINALIZING", "WEBHOOK.DELETED"];
        readonly requires: "A Box app with webhooks enabled in the Developer Console and a signature key generated there. Use the ID of the existing webhook for account matching. Creating a webhook through the API needs the manage_webhook scope.";
    };
    readonly brandfetch: {
        readonly name: "Brandfetch";
        readonly requiresAccount: false;
        readonly events: readonly ["brand.claimed", "brand.deleted", "brand.updated", "brand.rebranded", "brand.company.updated", "brand.verified"];
        readonly requires: "A Brandfetch organization with an active paid subscription.";
    };
    readonly checkr: {
        readonly name: "Checkr";
        readonly requiresAccount: false;
        readonly events: readonly ["candidate.created", "candidate.id_required", "candidate.driver_abstract_required", "candidate.driver_license_required", "candidate.updated", "candidate.pre_adverse_action", "candidate.post_adverse_action", "invitation.created", "invitation.completed", "invitation.expired", "invitation.deleted", "verification.created", "verification.completed", "verification.processed", "report.created", "report.updated", "report.canceled", "report.upgraded", "report.completed", "report.suspended", "report.resumed", "report.paused", "report.disputed", "report.dispute_completed", "report.pre_adverse_action", "report.post_adverse_action", "report.engaged", "adverse_action.created", "adverse_action.completed", "adverse_action.paused", "adverse_action.resumed", "adverse_action.canceled", "adverse_action.notice_not_delivered", "package.created", "package.updated", "package.deleted", "continuous_check.subscription_error", "continuous_check.confirmation_required", "form_i9_v2.created", "form_i9_v2.updated", "form_i9_v2.completed"];
    };
    readonly circleci: {
        readonly name: "CircleCI";
        readonly requiresAccount: false;
        readonly events: readonly ["workflow-completed", "job-completed"];
        readonly requires: "Organization admin permissions in CircleCI, which are required to add, update or delete a webhook. A project can have up to 5 webhooks.";
    };
    readonly clerk: {
        readonly name: "Clerk";
        readonly requiresAccount: false;
        readonly events: readonly ["directoryGroup.created", "directoryGroup.deleted", "directoryGroup.synced", "directoryGroup.updated", "directoryGroupMembership.created", "directoryGroupMembership.deleted", "email.bounced", "email.complained", "email.created", "email.delivered", "email.delivery_delayed", "email.failed", "email.suppressed", "organization.created", "organization.deleted", "organization.updated", "organizationDomain.created", "organizationDomain.deleted", "organizationDomain.updated", "organizationInvitation.accepted", "organizationInvitation.created", "organizationInvitation.revoked", "organizationMembership.created", "organizationMembership.deleted", "organizationMembership.updated", "paymentAttempt.created", "paymentAttempt.updated", "permission.created", "permission.deleted", "permission.updated", "role.created", "role.deleted", "role.updated", "session.created", "session.ended", "session.removed", "session.revoked", "sms.created", "subscription.active", "subscription.created", "subscription.pastDue", "subscription.updated", "subscriptionItem.abandoned", "subscriptionItem.active", "subscriptionItem.canceled", "subscriptionItem.created", "subscriptionItem.ended", "subscriptionItem.freeTrialEnding", "subscriptionItem.incomplete", "subscriptionItem.pastDue", "subscriptionItem.upcoming", "subscriptionItem.updated", "user.created", "user.deleted", "user.merged", "user.updated", "waitlistEntry.created", "waitlistEntry.updated"];
    };
    readonly clickfunnels: {
        readonly name: "ClickFunnels";
        readonly requiresAccount: true;
        readonly events: readonly ["survey_workflow_run.completed"];
        readonly requires: "A ClickFunnels workspace with an active subscription and permission to configure a V2 outgoing webhook.";
    };
    readonly exa: {
        readonly name: "Exa";
        readonly requiresAccount: false;
        readonly events: readonly ["webset.created", "webset.idle", "webset.search.completed"];
        readonly requires: "Websets API access to the sending team and permission to create its webhook.";
    };
    readonly firecrawl: {
        readonly name: "Firecrawl";
        readonly requiresAccount: false;
        readonly events: readonly ["crawl.started", "crawl.page", "crawl.completed", "batch_scrape.started", "batch_scrape.page", "batch_scrape.completed", "extract.started", "extract.completed", "extract.failed", "agent.started", "agent.action", "agent.completed", "agent.failed", "agent.cancelled", "monitor.page", "monitor.check.completed"];
        readonly requires: "An HTTPS receiver and the account webhook secret. The upstream job must be configured to send events to the receiver.";
    };
    readonly gitlab: {
        readonly name: "GitLab";
        readonly requiresAccount: false;
        readonly events: readonly ["push", "tag_push", "issue", "note", "merge_request", "wiki_page", "pipeline", "build", "deployment", "user_add_to_group", "user_remove_from_group", "user_update_for_group", "user_access_request_to_group", "user_access_request_denied_for_group", "project_create", "project_destroy", "subgroup_create", "subgroup_destroy", "feature_flag", "release", "milestone", "emoji", "access_token", "deploy_token", "vulnerability", "duo_workflow"];
        readonly requires: "GitLab 19.1 or GitLab 19.0 with webhook signing enabled. A project webhook requires its Maintainer or Owner. A group webhook requires a group Owner on Premium or Ultimate.";
    };
    readonly "goto-webinar": {
        readonly name: "GoTo Webinar";
        readonly requiresAccount: true;
        readonly requiresTimestampTolerance: true;
        readonly events: readonly ["registrant.joined"];
        readonly requires: "A GoTo Developer app with the Webinar product and a GoTo Webinar organizer account.";
    };
    readonly granola: {
        readonly name: "Granola";
        readonly requiresAccount: false;
        readonly events: readonly ["note.generated", "note.edited", "note.access_granted"];
        readonly requires: "A Business or Enterprise workspace and the intended webhook note scope.";
    };
    readonly heroku: {
        readonly name: "Heroku";
        readonly requiresAccount: false;
        readonly events: readonly ["app.update"];
        readonly requires: "Permission to manage the intended app's webhook subscriptions.";
    };
    readonly incidentio: {
        readonly name: "incident.io";
        readonly requiresAccount: false;
        readonly events: readonly ["public_incident.incident_created_v2", "public_incident.incident_updated_v2", "public_incident.incident_status_updated_v2", "public_incident.follow_up_created_v1", "public_incident.follow_up_updated_v1", "public_incident.follow_up_created_v2", "public_incident.follow_up_updated_v2", "public_incident.action_created_v1", "public_incident.action_updated_v1", "public_incident.postmortem_document_status_updated_v1", "private_incident.incident_created_v2", "private_incident.incident_updated_v2", "private_incident.follow_up_created_v1", "private_incident.follow_up_updated_v1", "private_incident.follow_up_created_v2", "private_incident.follow_up_updated_v2", "private_incident.action_created_v1", "private_incident.action_updated_v1", "private_incident.membership_granted_v1", "private_incident.membership_revoked_v1", "private_incident.postmortem_document_status_updated_v1", "public_alert.alert_created_v1", "public_alert.alert_resolved_v1", "private_alert.alert_created_v1", "private_alert.alert_resolved_v1", "public_escalation.escalation_created_v1", "public_escalation.escalation_status_updated_v1", "private_escalation.escalation_created_v1", "private_escalation.escalation_status_updated_v1", "schedule.created_v1", "schedule.updated_v1", "schedule.deleted_v1", "schedule.shift_change_v1", "status_page_incident.update_shared_v1"];
    };
    readonly line: {
        readonly name: "LINE";
        readonly requiresAccount: true;
        readonly events: readonly ["message"];
        readonly requires: "A Messaging API channel in the LINE Developers Console, with Use webhook turned on.";
    };
    readonly linq: {
        readonly name: "Linq";
        readonly requiresAccount: true;
        readonly events: readonly ["message.received"];
        readonly requires: "A Linq Partner account with an API token to manage subscriptions and an active messaging line to receive messages.";
    };
    readonly loops: {
        readonly name: "Loops";
        readonly requiresAccount: false;
        readonly events: readonly ["contact.created", "contact.unsubscribed", "contact.deleted", "contact.mailingList.subscribed", "contact.mailingList.unsubscribed", "campaign.email.sent", "loop.email.sent", "transactional.email.sent", "email.delivered", "email.softBounced", "email.hardBounced", "email.opened", "email.clicked", "email.unsubscribed", "email.resubscribed", "email.spamReported"];
        readonly requires: "Access to Settings and Webhooks in the intended Loops team. Each account supports one endpoint.";
    };
    readonly okta: {
        readonly name: "Okta";
        readonly requiresAccount: false;
        readonly managedOnly: true;
        readonly events: readonly ["group.user_membership.add"];
        readonly requires: "An Okta org and a public HTTPS endpoint. Okta limits an org to 25 active, verified event hooks, each subscribed to at most 300 event types.";
    };
    readonly paddle: {
        readonly name: "Paddle";
        readonly requiresAccount: false;
        readonly events: readonly ["address.created", "address.imported", "address.updated", "adjustment.created", "adjustment.updated", "api_key_exposure.created", "api_key_rotation.created", "api_key_rotation.updated", "api_key.created", "api_key.expired", "api_key.expiring", "api_key.revoked", "api_key.updated", "business.created", "business.imported", "business.updated", "client_token.created", "client_token.revoked", "client_token.updated", "customer.created", "customer.imported", "customer.updated", "discount_group.created", "discount_group.updated", "discount.created", "discount.imported", "discount.updated", "meter.created", "meter.updated", "payment_method.deleted", "payment_method.saved", "payout.created", "payout.paid", "price.created", "price.imported", "price.updated", "product.created", "product.imported", "product.updated", "report.created", "report.updated", "subscription.activated", "subscription.canceled", "subscription.created", "subscription.imported", "subscription.past_due", "subscription.paused", "subscription.resumed", "subscription.trialing", "subscription.updated", "transaction.billed", "transaction.canceled", "transaction.completed", "transaction.created", "transaction.paid", "transaction.past_due", "transaction.payment_failed", "transaction.ready", "transaction.revised", "transaction.updated", "usage_balance.depleted"];
        readonly requires: "Access to Paddle > Events > Notifications for the account that sends the events.";
    };
    readonly pagerduty: {
        readonly name: "PagerDuty";
        readonly requiresAccount: false;
        readonly events: readonly ["incident.acknowledged", "incident.annotated", "incident.conference_bridge.updated", "incident.custom_field_values.updated", "incident.delegated", "incident.escalated", "incident.incident_type.changed", "incident.priority_updated", "incident.reassigned", "incident.reopened", "incident.resolved", "incident.responder.added", "incident.responder.replied", "incident.role.assigned", "incident.service_updated", "incident.status_update_published", "incident.task.completed", "incident.task.created", "incident.task.updated", "incident.triggered", "incident.unacknowledged", "incident.action_invocation.created", "incident.action_invocation.terminated", "incident.action_invocation.updated", "incident.workflow.started", "incident.workflow.completed", "scribe.summary.created", "service.created", "service.custom_field_values.updated", "service.deleted", "service.updated"];
        readonly requires: "An account owner or admin can configure an account-level subscription. Managers can configure subscriptions for their permitted services or teams.";
    };
    readonly photon: {
        readonly name: "Photon";
        readonly requiresAccount: true;
        readonly events: readonly ["message.received"];
        readonly requires: "A Photon Beta App installed in the target organization and approved for the event and project.";
    };
    readonly polar: {
        readonly name: "Polar";
        readonly requiresAccount: false;
        readonly events: readonly ["checkout.created", "checkout.updated", "checkout.expired", "customer.created", "customer.updated", "customer.deleted", "customer.state_changed", "customer_seat.assigned", "customer_seat.claimed", "customer_seat.revoked", "member.created", "member.updated", "member.deleted", "order.created", "order.updated", "order.paid", "order.refunded", "subscription.created", "subscription.updated", "subscription.active", "subscription.canceled", "subscription.uncanceled", "subscription.cycled", "subscription.revoked", "subscription.past_due", "subscription.paused", "subscription.resumed", "subscription.migrated", "refund.created", "refund.updated", "product.created", "product.updated", "discount.created", "discount.updated", "discount.deleted", "benefit.created", "benefit.updated", "benefit_grant.created", "benefit_grant.cycled", "benefit_grant.updated", "benefit_grant.revoked", "organization.updated"];
    };
    readonly quickbooks: {
        readonly name: "QuickBooks Online";
        readonly requiresAccount: true;
        readonly events: readonly ["qbo.customer.created.v1"];
        readonly requires: "An app in an Intuit developer account. Notifications arrive only for QuickBooks Online companies connected and authorized to the app through OAuth 2.0.";
    };
    readonly render: {
        readonly name: "Render";
        readonly requiresAccount: true;
        readonly events: readonly ["branch_deleted", "build_started", "build_ended", "commit_ignored", "deploy_started", "deploy_ended", "image_pull_failed", "job_run_ended", "pipeline_minutes_exhausted", "pre_deploy_started", "pre_deploy_ended", "maintenance_started", "maintenance_ended", "maintenance_mode_enabled", "maintenance_mode_uri_updated", "server_available", "server_failed", "server_hardware_failure", "server_restarted", "service_suspended", "service_resumed", "zero_downtime_redeploy_started", "zero_downtime_redeploy_ended", "instance_count_changed", "autoscaling_started", "autoscaling_ended", "autoscaling_config_changed", "plan_changed", "cron_job_run_started", "cron_job_run_ended", "postgres_created", "postgres_available", "postgres_unavailable", "postgres_restarted", "postgres_backup_started", "postgres_backup_completed", "postgres_backup_failed", "postgres_pitr_checkpoint_started", "postgres_pitr_checkpoint_completed", "postgres_pitr_checkpoint_failed", "postgres_wal_archive_failed", "postgres_restore_failed", "postgres_restore_succeeded", "postgres_upgrade_started", "postgres_upgrade_succeeded", "postgres_upgrade_failed", "postgres_cluster_leader_changed", "postgres_ha_status_changed", "postgres_connection_pool_changed", "postgres_connection_pool_enabled_changed", "postgres_credentials_created", "postgres_credentials_deleted", "postgres_disk_size_changed", "postgres_disk_autoscaling_enabled_changed", "postgres_read_replicas_changed", "postgres_read_replica_stale", "key_value_available", "key_value_config_restart", "key_value_unhealthy", "disk_created", "disk_updated", "disk_deleted"];
        readonly requires: "A workspace on the Pro plan or higher; only workspace admins can create or modify webhooks.";
    };
    readonly resend: {
        readonly name: "Resend";
        readonly requiresAccount: false;
        readonly events: readonly ["email.sent", "email.delivered", "email.delivery_delayed", "email.bounced", "email.complained", "email.opened", "email.clicked", "email.failed", "email.scheduled", "email.suppressed", "email.received", "domain.created", "domain.updated", "domain.deleted", "contact.created", "contact.updated", "contact.deleted", "contact.topics.updated", "suppression.added", "suppression.removed", "topic.created", "topic.updated", "topic.deleted", "inbox.created", "inbox.updated", "inbox.deleted", "inbox.thread.created", "inbox.thread.folder.updated", "inbox.thread.assigned", "inbox.thread.unassigned", "inbox.thread.labels.updated", "inbox.email.received", "inbox.email.sent", "inbox.draft.created", "inbox.draft.updated", "inbox.draft.sent", "inbox.draft.deleted"];
    };
    readonly smartlead: {
        readonly name: "Smartlead";
        readonly requiresAccount: false;
        readonly events: readonly ["EMAIL_SENT", "FIRST_EMAIL_SENT", "EMAIL_OPEN", "EMAIL_LINK_CLICK", "EMAIL_REPLY", "EMAIL_BOUNCE", "LEAD_UNSUBSCRIBED", "LEAD_CATEGORY_UPDATED", "CAMPAIGN_STATUS_CHANGED", "MANUAL_STEP_REACHED", "MANUAL_REPLY_SENT", "UNTRACKED_REPLIES"];
        readonly requires: "A saved webhook on an eligible Smartlead plan and permission to manage its security settings.";
    };
    readonly squarespace: {
        readonly name: "Squarespace";
        readonly requiresAccount: true;
        readonly events: readonly ["order.create", "order.update", "contact.create", "contact.update", "contact.delete", "address.create", "address.update", "address.delete", "extension.uninstall"];
    };
    readonly stripe: {
        readonly name: "Stripe";
        readonly requiresAccount: false;
        readonly events: readonly ["account.application.authorized", "account.application.deauthorized", "account.external_account.created", "account.external_account.deleted", "account.external_account.updated", "account.updated", "application_fee.created", "application_fee.refund.updated", "application_fee.refunded", "apps.install.created", "apps.install.deleted", "apps.install.updated", "balance.available", "balance_settings.updated", "billing.alert.triggered", "billing.credit_balance_transaction.created", "billing.credit_grant.created", "billing.credit_grant.updated", "billing.meter.created", "billing.meter.deactivated", "billing.meter.reactivated", "billing.meter.updated", "billing_portal.configuration.created", "billing_portal.configuration.updated", "billing_portal.session.created", "capability.updated", "cash_balance.funds_available", "charge.captured", "charge.dispute.closed", "charge.dispute.created", "charge.dispute.funds_reinstated", "charge.dispute.funds_withdrawn", "charge.dispute.updated", "charge.expired", "charge.failed", "charge.pending", "charge.refund.updated", "charge.refunded", "charge.succeeded", "charge.updated", "checkout.session.async_payment_failed", "checkout.session.async_payment_succeeded", "checkout.session.completed", "checkout.session.expired", "climate.order.canceled", "climate.order.created", "climate.order.delayed", "climate.order.delivered", "climate.order.product_substituted", "climate.product.created", "climate.product.pricing_updated", "coupon.created", "coupon.deleted", "coupon.updated", "credit_note.created", "credit_note.updated", "credit_note.voided", "customer.created", "customer.deleted", "customer.discount.created", "customer.discount.deleted", "customer.discount.updated", "customer.source.created", "customer.source.deleted", "customer.source.expiring", "customer.source.updated", "customer.subscription.created", "customer.subscription.deleted", "customer.subscription.paused", "customer.subscription.pending_update_applied", "customer.subscription.pending_update_expired", "customer.subscription.resumed", "customer.subscription.trial_will_end", "customer.subscription.updated", "customer.tax_id.created", "customer.tax_id.deleted", "customer.tax_id.updated", "customer.updated", "customer_cash_balance_transaction.created", "entitlements.active_entitlement_summary.updated", "file.created", "financial_connections.account.account_numbers_updated", "financial_connections.account.created", "financial_connections.account.deactivated", "financial_connections.account.disconnected", "financial_connections.account.expected_deactivation_date_updated", "financial_connections.account.reactivated", "financial_connections.account.refreshed_balance", "financial_connections.account.refreshed_ownership", "financial_connections.account.refreshed_transactions", "financial_connections.account.supported_payment_method_types_updated", "financial_connections.account.upcoming_account_number_expiry", "financial_connections.account.upcoming_deactivation", "financial_connections.authorization.expected_deactivation_date_updated", "financial_connections.authorization.upcoming_deactivation", "identity.verification_session.canceled", "identity.verification_session.created", "identity.verification_session.processing", "identity.verification_session.redacted", "identity.verification_session.requires_input", "identity.verification_session.verified", "invoice.created", "invoice.deleted", "invoice.finalization_failed", "invoice.finalized", "invoice.marked_uncollectible", "invoice.overdue", "invoice.overpaid", "invoice.paid", "invoice.payment_action_required", "invoice.payment_attempt_required", "invoice.payment_failed", "invoice.payment_succeeded", "invoice.sent", "invoice.upcoming", "invoice.updated", "invoice.voided", "invoice.will_be_due", "invoice_payment.paid", "invoiceitem.created", "invoiceitem.deleted", "issuing_authorization.created", "issuing_authorization.request", "issuing_authorization.updated", "issuing_card.created", "issuing_card.updated", "issuing_cardholder.created", "issuing_cardholder.updated", "issuing_dispute.closed", "issuing_dispute.created", "issuing_dispute.funds_reinstated", "issuing_dispute.funds_rescinded", "issuing_dispute.submitted", "issuing_dispute.updated", "issuing_personalization_design.activated", "issuing_personalization_design.deactivated", "issuing_personalization_design.rejected", "issuing_personalization_design.updated", "issuing_token.created", "issuing_token.updated", "issuing_transaction.created", "issuing_transaction.purchase_details_receipt_updated", "issuing_transaction.updated", "mandate.updated", "payment_intent.amount_capturable_updated", "payment_intent.canceled", "payment_intent.created", "payment_intent.partially_funded", "payment_intent.payment_failed", "payment_intent.processing", "payment_intent.requires_action", "payment_intent.succeeded", "payment_link.created", "payment_link.updated", "payment_method.attached", "payment_method.automatically_updated", "payment_method.detached", "payment_method.updated", "payout.canceled", "payout.created", "payout.failed", "payout.paid", "payout.reconciliation_completed", "payout.updated", "person.created", "person.deleted", "person.updated", "plan.created", "plan.deleted", "plan.updated", "price.created", "price.deleted", "price.updated", "product.created", "product.deleted", "product.updated", "promotion_code.created", "promotion_code.updated", "quote.accepted", "quote.canceled", "quote.created", "quote.finalized", "radar.early_fraud_warning.created", "radar.early_fraud_warning.updated", "refund.created", "refund.failed", "refund.updated", "reporting.report_run.failed", "reporting.report_run.succeeded", "reporting.report_type.updated", "reserve.hold.created", "reserve.hold.updated", "reserve.plan.created", "reserve.plan.disabled", "reserve.plan.expired", "reserve.plan.updated", "reserve.release.created", "review.closed", "review.opened", "setup_intent.canceled", "setup_intent.created", "setup_intent.requires_action", "setup_intent.setup_failed", "setup_intent.succeeded", "sigma.scheduled_query_run.created", "source.canceled", "source.chargeable", "source.failed", "source.mandate_notification", "source.refund_attributes_required", "source.transaction.created", "source.transaction.updated", "subscription_schedule.aborted", "subscription_schedule.canceled", "subscription_schedule.completed", "subscription_schedule.created", "subscription_schedule.expiring", "subscription_schedule.released", "subscription_schedule.updated", "tax.settings.updated", "tax_rate.created", "tax_rate.updated", "terminal.reader.action_failed", "terminal.reader.action_succeeded", "terminal.reader.action_updated", "test_helpers.test_clock.advancing", "test_helpers.test_clock.created", "test_helpers.test_clock.deleted", "test_helpers.test_clock.internal_failure", "test_helpers.test_clock.ready", "three_d_secure.authentication.canceled", "three_d_secure.authentication.challenge_started", "three_d_secure.authentication.errored", "three_d_secure.authentication.failed", "three_d_secure.authentication.requires_challenge", "three_d_secure.authentication.requires_submission", "three_d_secure.authentication.succeeded", "topup.canceled", "topup.created", "topup.failed", "topup.reversed", "topup.succeeded", "transfer.created", "transfer.reversed", "transfer.updated", "treasury.credit_reversal.created", "treasury.credit_reversal.posted", "treasury.debit_reversal.completed", "treasury.debit_reversal.created", "treasury.debit_reversal.initial_credit_granted", "treasury.financial_account.closed", "treasury.financial_account.created", "treasury.financial_account.features_status_updated", "treasury.inbound_transfer.canceled", "treasury.inbound_transfer.created", "treasury.inbound_transfer.failed", "treasury.inbound_transfer.succeeded", "treasury.outbound_payment.canceled", "treasury.outbound_payment.created", "treasury.outbound_payment.expected_arrival_date_updated", "treasury.outbound_payment.failed", "treasury.outbound_payment.posted", "treasury.outbound_payment.returned", "treasury.outbound_payment.tracking_details_updated", "treasury.outbound_transfer.canceled", "treasury.outbound_transfer.created", "treasury.outbound_transfer.expected_arrival_date_updated", "treasury.outbound_transfer.failed", "treasury.outbound_transfer.posted", "treasury.outbound_transfer.returned", "treasury.outbound_transfer.tracking_details_updated", "treasury.received_credit.created", "treasury.received_credit.failed", "treasury.received_credit.succeeded", "treasury.received_debit.created"];
        readonly requires: "Access to Workbench in the Stripe Dashboard for the account or sandbox that sends the events. Stripe allows 16 event destinations for each.";
    };
    readonly tally: {
        readonly name: "Tally";
        readonly requiresAccount: false;
        readonly events: readonly ["FORM_RESPONSE"];
    };
    readonly typeform: {
        readonly name: "Typeform";
        readonly requiresAccount: true;
        readonly events: readonly ["form_response"];
    };
    readonly vercel: {
        readonly name: "Vercel";
        readonly requiresAccount: false;
        readonly events: readonly ["deployment.canceled", "deployment.check-rerequested", "deployment.cleanup", "deployment.created", "deployment.error", "deployment.integration.action.cancel", "deployment.integration.action.cleanup", "deployment.integration.action.start", "deployment.promoted", "deployment.rollback", "deployment.ready", "deployment.succeeded", "domain.created", "domain.auto-renew.changed", "domain.certificate.add", "domain.certificate.add.failed", "domain.certificate.deleted", "domain.certificate.renew", "domain.certificate.renew.failed", "domain.dns.records.changed", "domain.renewal", "domain.renewal.failed", "domain.transfer-in.completed", "domain.transfer-in.failed", "domain.transfer-in.started", "project.domain.created", "project.domain.deleted", "project.domain.moved", "project.domain.unverified", "project.domain.updated", "project.domain.verified", "integration-configuration.permission-upgraded", "integration-configuration.removed", "integration-configuration.scope-change-confirmed", "integration-configuration.transferred", "integration-resource.project-connected", "integration-resource.project-disconnected", "marketplace.invoice.created", "marketplace.invoice.notpaid", "marketplace.invoice.paid", "marketplace.invoice.overdue", "marketplace.invoice.refunded", "marketplace.member.changed", "alerts.triggered", "project.created", "project.env-variable.created", "project.env-variable.updated", "project.env-variable.deleted", "project.removed", "project.renamed", "project.rolling-release.approved", "project.rolling-release.completed", "project.rolling-release.aborted", "project.rolling-release.started", "flag.created", "flag.updated", "flag.deleted", "flag.segment.created", "flag.segment.updated", "flag.segment.deleted", "sandbox.session.started", "sandbox.session.expiring", "sandbox.session.stopped"];
        readonly requires: "A team on a Pro or Enterprise plan, which is where Vercel offers account webhooks, and permission to configure that team's webhooks. A team can have up to 20 custom webhooks.";
    };
    readonly webflow: {
        readonly name: "Webflow";
        readonly requiresAccount: true;
        readonly events: readonly ["form_submission"];
        readonly requires: "An app token allowed to write sites, to create the webhook.";
    };
    readonly zendesk: {
        readonly name: "Zendesk";
        readonly requiresAccount: true;
        readonly requiresTimestampTolerance: true;
        readonly events: readonly ["zen:event-type:access_log.created", "zen:event-type:agent.state_changed", "zen:event-type:agent.work_item_added", "zen:event-type:agent.work_item_updated", "zen:event-type:agent.work_item_removed", "zen:event-type:agent.max_capacity_changed", "zen:event-type:agent.unified_state_changed", "zen:event-type:agent.channel_created", "zen:event-type:agent.channel_deleted", "zen:event-type:agent.groups_updated", "zen:event-type:article.author_changed", "zen:event-type:article.published", "zen:event-type:article.subscription_created", "zen:event-type:article.unpublished", "zen:event-type:article.vote_created", "zen:event-type:article.vote_changed", "zen:event-type:article.vote_removed", "zen:event-type:article.comment_created", "zen:event-type:article.comment_changed", "zen:event-type:article.comment_published", "zen:event-type:article.comment_unpublished", "zen:event-type:community_post.created", "zen:event-type:community_post.changed", "zen:event-type:community_post.published", "zen:event-type:community_post.unpublished", "zen:event-type:community_post.subscription_created", "zen:event-type:community_post.vote_created", "zen:event-type:community_post.vote_changed", "zen:event-type:community_post.vote_removed", "zen:event-type:community_post.comment_created", "zen:event-type:community_post.comment_changed", "zen:event-type:community_post.comment_published", "zen:event-type:community_post.comment_unpublished", "zen:event-type:community_post.comment_vote_created", "zen:event-type:community_post.comment_vote_changed", "zen:event-type:messaging_live_metrics.active_assigned_all", "zen:event-type:messaging_live_metrics.active_assigned_group", "zen:event-type:messaging_live_metrics.active_assigned_via_type", "zen:event-type:messaging_live_metrics.active_in_queue_all", "zen:event-type:messaging_live_metrics.active_in_queue_group", "zen:event-type:messaging_live_metrics.active_in_queue_via_type", "zen:event-type:messaging_live_metrics.inactive_assigned_all", "zen:event-type:messaging_live_metrics.inactive_assigned_group", "zen:event-type:messaging_live_metrics.inactive_assigned_via_type", "zen:event-type:messaging_live_metrics.inactive_in_queue_all", "zen:event-type:messaging_live_metrics.inactive_in_queue_group", "zen:event-type:messaging_live_metrics.inactive_in_queue_via_type", "zen:event-type:messaging_live_metrics.average_time_in_queue_all", "zen:event-type:messaging_live_metrics.average_time_in_queue_group", "zen:event-type:messaging_live_metrics.average_time_in_queue_via_type", "zen:event-type:messaging_live_metrics.longest_time_in_queue_all", "zen:event-type:messaging_live_metrics.longest_time_in_queue_group", "zen:event-type:messaging_live_metrics.longest_time_in_queue_via_type", "zen:event-type:messaging_live_metrics.average_requester_wait_time_all", "zen:event-type:messaging_live_metrics.average_requester_wait_time_group", "zen:event-type:messaging_live_metrics.average_requester_wait_time_via_type", "zen:event-type:messaging_live_metrics.longest_requester_wait_time_all", "zen:event-type:messaging_live_metrics.longest_requester_wait_time_group", "zen:event-type:messaging_live_metrics.longest_requester_wait_time_via_type", "zen:event-type:messaging_live_metrics.average_handle_time_all", "zen:event-type:messaging_live_metrics.average_handle_time_group", "zen:event-type:messaging_live_metrics.average_handle_time_via_type", "zen:event-type:messaging_live_metrics.longest_handle_time_all", "zen:event-type:messaging_live_metrics.longest_handle_time_group", "zen:event-type:messaging_live_metrics.longest_handle_time_via_type", "zen:event-type:messaging_live_metrics.average_concurrency_all", "zen:event-type:messaging_live_metrics.average_concurrency_group", "zen:event-type:messaging_live_metrics.average_concurrency_via_type", "zen:event-type:messaging_ticket.message_added", "zen:event-type:chat_ticket.member_joined", "zen:event-type:chat_ticket.listening_agents_changed", "zen:event-type:omnichannel_config.omnichannel_routing_feature_changed", "zen:event-type:organization.created", "zen:event-type:organization.custom_field_changed", "zen:event-type:organization.deleted", "zen:event-type:organization.external_id_changed", "zen:event-type:organization.name_changed", "zen:event-type:organization.tags_changed", "zen:event-type:ticket.agent_assignment_changed", "zen:event-type:ticket.attachment_linked_to_comment", "zen:event-type:ticket.attachment_redacted_from_comment", "zen:event-type:ticket.brand_changed", "zen:event-type:ticket.comment_added", "zen:event-type:ticket.comment_made_private", "zen:event-type:ticket.comment_redacted", "zen:event-type:ticket.custom_field_changed", "zen:event-type:ticket.custom_status_changed", "zen:event-type:ticket.description_changed", "zen:event-type:ticket.external_id_changed", "zen:event-type:ticket.email_ccs_changed", "zen:event-type:ticket.followers_changed", "zen:event-type:ticket.form_changed", "zen:event-type:ticket.group_assignment_changed", "zen:event-type:ticket.organization_changed", "zen:event-type:ticket.priority_changed", "zen:event-type:ticket.problem_link_changed", "zen:event-type:ticket.requester_changed", "zen:event-type:ticket.status_changed", "zen:event-type:ticket.subject_changed", "zen:event-type:ticket.submitter_changed", "zen:event-type:ticket.tags_changed", "zen:event-type:ticket.task_due_at_changed", "zen:event-type:ticket.created", "zen:event-type:ticket.marked_as_spam", "zen:event-type:ticket.merged", "zen:event-type:ticket.permanently_deleted", "zen:event-type:ticket.soft_deleted", "zen:event-type:ticket.type_changed", "zen:event-type:ticket.sla_policy_changed", "zen:event-type:ticket.schedule_changed", "zen:event-type:ticket.ola_policy_changed", "zen:event-type:ticket.undeleted", "zen:event-type:ticket.csat_requested", "zen:event-type:ticket.csat_received", "zen:event-type:ticket.next_sla_breach_changed", "zen:event-type:user.alias_changed", "zen:event-type:user.created", "zen:event-type:user.custom_field_changed", "zen:event-type:user.custom_role_changed", "zen:event-type:user.default_group_changed", "zen:event-type:user.details_changed", "zen:event-type:user.external_id_changed", "zen:event-type:user.group_membership_created", "zen:event-type:user.group_membership_deleted", "zen:event-type:user.identity_changed", "zen:event-type:user.identity_created", "zen:event-type:user.identity_deleted", "zen:event-type:user.active_changed", "zen:event-type:user.last_login_changed", "zen:event-type:user.merged", "zen:event-type:user.name_changed", "zen:event-type:user.notes_changed", "zen:event-type:user.only_private_comments_changed", "zen:event-type:user.organization_membership_created", "zen:event-type:user.organization_membership_deleted", "zen:event-type:user.password_changed", "zen:event-type:user.photo_changed", "zen:event-type:user.role_changed", "zen:event-type:user.separation_cloned", "zen:event-type:user.separation_references_moved", "zen:event-type:user.separation_updated", "zen:event-type:user.deleted", "zen:event-type:user.suspended_changed", "zen:event-type:user.tags_changed", "zen:event-type:user.time_zone_changed"];
        readonly requires: "You must be an admin, or an agent in a custom role with permission to create webhooks. Trial accounts are limited to 10 webhooks and 60 invocations per minute. Use the Zendesk account ID included in signed events for account matching.";
    };
};
