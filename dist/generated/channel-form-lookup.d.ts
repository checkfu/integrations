export declare const channel_form_lookup: {
    readonly twilio: {
        readonly lookup: {
            readonly transport: {
                readonly setup: {
                    readonly account_label: "Account SID";
                    readonly secret_label: "Primary Auth Token";
                };
                readonly installation: {
                    readonly request: "GET /2010-04-01/Accounts/{account}/IncomingPhoneNumbers.json";
                    readonly recipient_parameter: "PhoneNumber";
                    readonly items: "incoming_phone_numbers";
                    readonly next: "next_page_uri";
                    readonly account: "account_sid";
                    readonly recipient: "phone_number";
                    readonly when: {
                        readonly "capabilities.sms": true;
                    };
                };
                readonly acknowledge: {
                    readonly content_type: "text/xml";
                    readonly body: "<Response></Response>";
                };
                readonly reply_max_characters: 1600;
            };
            readonly request: "GET /2010-04-01/Accounts/{account}/Messages/{resource_id}.json";
            readonly credential: "basic";
            readonly form_id: "MessageSid";
            readonly id_pattern: "^(SM|MM)[0-9a-fA-F]{32}$";
            readonly account_pattern: "^AC[0-9a-fA-F]{32}$";
            readonly address_pattern: "^\\+[1-9][0-9]{1,14}$";
            readonly response: {
                readonly id: "sid";
                readonly account: "account_sid";
                readonly recipient: "to";
                readonly sender: "from";
                readonly text: "body";
                readonly occurred_at: "date_created";
                readonly timestamp_format: "rfc2822_utc";
                readonly when: {
                    readonly direction: "inbound";
                };
            };
        };
        readonly reply: {
            readonly credential: "basic";
            readonly request: "POST /2010-04-01/Accounts/{account}/Messages.json";
            readonly body: {
                readonly To: "{address.space}";
                readonly From: "{address.route}";
                readonly Body: "{text}";
            };
            readonly id: "{body.sid}";
        };
    };
};
