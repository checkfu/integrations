export declare const channel_form_lookup: {
    readonly twilio: {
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
};
