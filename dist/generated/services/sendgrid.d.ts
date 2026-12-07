declare const _default: {
    readonly format: 1;
    readonly id: "sendgrid";
    readonly name: "SendGrid";
    readonly reference: {
        readonly domain: "sendgrid.com";
        readonly categories: readonly ["email"];
        readonly surfaces: {
            readonly api: {
                readonly type: "openapi";
                readonly description: "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_mail_v3.yaml";
                readonly more_descriptions: readonly ["https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_account_provisioning_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_alerts_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_api_keys_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_domain_authentication_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_email_activity_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_email_validation_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_enforced_tls_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_integrations_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_ip_access_management_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_ip_address_management_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_ip_provisioning_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_ip_warmup_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_ips_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_link_branding_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_logs_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_mail_settings_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_mc_contacts_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_mc_custom_fields_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_mc_designs_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_mc_lists_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_mc_segments_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_mc_senders_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_mc_singlesends_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_mc_stats_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_mc_test_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_partner_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_recipients_data_erasure_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_reverse_dns_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_scheduled_sends_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_sso_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_stats_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_subusers_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_suppressions_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_teammates_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_templates_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_tracking_settings_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_user_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_verified_senders_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_webhooks_v3.yaml"];
                readonly base_url: "https://api.sendgrid.com";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /v3/user/username";
                    readonly name: "{username}";
                };
                readonly refused: readonly [{
                    readonly status: 403;
                }];
            };
        };
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "SendGrid API key";
                readonly permissions: "Acts on the SendGrid account with whatever access the key was given when it was created (Full Access, Custom Access, Billing Access or Email Address Validation Access): sending email, and managing the endpoints its access covers.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "In SendGrid choose Settings, then API Keys, then Create API Key, pick a permission level and click Create & View. The key is shown only once, so copy it then.";
                }];
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://www.twilio.com/en-us/sendgrid", "https://www.twilio.com/docs/sendgrid", "https://www.twilio.com/en-us/legal/trademark"];
            };
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://www.twilio.com/docs/sendgrid/ui/account-and-settings/api-keys", "https://www.twilio.com/docs/sendgrid/for-developers/sending-email/authentication"];
            };
            readonly api: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_mail_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_account_provisioning_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_alerts_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_api_keys_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_domain_authentication_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_email_activity_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_email_validation_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_enforced_tls_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_integrations_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_ip_access_management_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_ip_address_management_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_ip_provisioning_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_ip_warmup_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_ips_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_link_branding_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_logs_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_mail_settings_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_mc_contacts_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_mc_custom_fields_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_mc_designs_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_mc_lists_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_mc_segments_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_mc_senders_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_mc_singlesends_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_mc_stats_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_mc_test_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_partner_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_recipients_data_erasure_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_reverse_dns_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_scheduled_sends_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_sso_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_stats_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_subusers_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_suppressions_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_teammates_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_templates_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_tracking_settings_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_user_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_verified_senders_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_webhooks_v3.yaml"];
            };
            readonly events: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://www.twilio.com/docs/sendgrid/for-developers/tracking-events/getting-started-event-webhook-security-features"];
            };
        };
    };
};
export default _default;
