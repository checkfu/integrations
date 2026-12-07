export default {
    "format": 1,
    "id": "sendgrid",
    "name": "SendGrid",
    "reference": {
        "domain": "sendgrid.com",
        "categories": [
            "email"
        ],
        "surfaces": {
            "api": {
                "type": "openapi",
                "description": "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_mail_v3.yaml",
                "more_descriptions": [
                    "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_account_provisioning_v3.yaml",
                    "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_alerts_v3.yaml",
                    "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_api_keys_v3.yaml",
                    "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_domain_authentication_v3.yaml",
                    "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_email_activity_v3.yaml",
                    "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_email_validation_v3.yaml",
                    "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_enforced_tls_v3.yaml",
                    "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_integrations_v3.yaml",
                    "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_ip_access_management_v3.yaml",
                    "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_ip_address_management_v3.yaml",
                    "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_ip_provisioning_v3.yaml",
                    "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_ip_warmup_v3.yaml",
                    "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_ips_v3.yaml",
                    "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_link_branding_v3.yaml",
                    "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_logs_v3.yaml",
                    "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_mail_settings_v3.yaml",
                    "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_mc_contacts_v3.yaml",
                    "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_mc_custom_fields_v3.yaml",
                    "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_mc_designs_v3.yaml",
                    "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_mc_lists_v3.yaml",
                    "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_mc_segments_v3.yaml",
                    "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_mc_senders_v3.yaml",
                    "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_mc_singlesends_v3.yaml",
                    "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_mc_stats_v3.yaml",
                    "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_mc_test_v3.yaml",
                    "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_partner_v3.yaml",
                    "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_recipients_data_erasure_v3.yaml",
                    "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_reverse_dns_v3.yaml",
                    "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_scheduled_sends_v3.yaml",
                    "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_sso_v3.yaml",
                    "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_stats_v3.yaml",
                    "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_subusers_v3.yaml",
                    "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_suppressions_v3.yaml",
                    "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_teammates_v3.yaml",
                    "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_templates_v3.yaml",
                    "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_tracking_settings_v3.yaml",
                    "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_user_v3.yaml",
                    "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_verified_senders_v3.yaml",
                    "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_webhooks_v3.yaml"
                ],
                "base_url": "https://api.sendgrid.com",
                "accepts": [
                    {
                        "credential": "api_key",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /v3/user/username",
                    "name": "{username}"
                },
                "refused": [
                    {
                        "status": 403
                    }
                ]
            }
        },
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "SendGrid API key",
                "permissions": "Acts on the SendGrid account with whatever access the key was given when it was created (Full Access, Custom Access, Billing Access or Email Address Validation Access): sending email, and managing the endpoints its access covers.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API key",
                        "secret": true,
                        "help": "In SendGrid choose Settings, then API Keys, then Create API Key, pick a permission level and click Create & View. The key is shown only once, so copy it then."
                    }
                ]
            }
        },
        "sources": {
            "brand": {
                "read": "2026-11-29",
                "from": [
                    "https://www.twilio.com/en-us/sendgrid",
                    "https://www.twilio.com/docs/sendgrid",
                    "https://www.twilio.com/en-us/legal/trademark"
                ]
            },
            "credentials": {
                "read": "2026-11-29",
                "from": [
                    "https://www.twilio.com/docs/sendgrid/ui/account-and-settings/api-keys",
                    "https://www.twilio.com/docs/sendgrid/for-developers/sending-email/authentication"
                ]
            },
            "api": {
                "read": "2026-11-29",
                "from": [
                    "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_mail_v3.yaml",
                    "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_account_provisioning_v3.yaml",
                    "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_alerts_v3.yaml",
                    "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_api_keys_v3.yaml",
                    "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_domain_authentication_v3.yaml",
                    "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_email_activity_v3.yaml",
                    "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_email_validation_v3.yaml",
                    "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_enforced_tls_v3.yaml",
                    "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_integrations_v3.yaml",
                    "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_ip_access_management_v3.yaml",
                    "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_ip_address_management_v3.yaml",
                    "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_ip_provisioning_v3.yaml",
                    "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_ip_warmup_v3.yaml",
                    "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_ips_v3.yaml",
                    "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_link_branding_v3.yaml",
                    "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_logs_v3.yaml",
                    "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_mail_settings_v3.yaml",
                    "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_mc_contacts_v3.yaml",
                    "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_mc_custom_fields_v3.yaml",
                    "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_mc_designs_v3.yaml",
                    "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_mc_lists_v3.yaml",
                    "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_mc_segments_v3.yaml",
                    "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_mc_senders_v3.yaml",
                    "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_mc_singlesends_v3.yaml",
                    "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_mc_stats_v3.yaml",
                    "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_mc_test_v3.yaml",
                    "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_partner_v3.yaml",
                    "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_recipients_data_erasure_v3.yaml",
                    "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_reverse_dns_v3.yaml",
                    "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_scheduled_sends_v3.yaml",
                    "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_sso_v3.yaml",
                    "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_stats_v3.yaml",
                    "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_subusers_v3.yaml",
                    "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_suppressions_v3.yaml",
                    "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_teammates_v3.yaml",
                    "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_templates_v3.yaml",
                    "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_tracking_settings_v3.yaml",
                    "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_user_v3.yaml",
                    "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_verified_senders_v3.yaml",
                    "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_webhooks_v3.yaml"
                ]
            },
            "events": {
                "read": "2026-11-29",
                "from": [
                    "https://www.twilio.com/docs/sendgrid/for-developers/tracking-events/getting-started-event-webhook-security-features"
                ]
            }
        }
    }
};
