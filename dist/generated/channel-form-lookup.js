export const channel_form_lookup = {
    "twilio": {
        "request": "GET /2010-04-01/Accounts/{account}/Messages/{resource_id}.json",
        "credential": "basic",
        "form_id": "MessageSid",
        "id_pattern": "^(SM|MM)[0-9a-fA-F]{32}$",
        "account_pattern": "^AC[0-9a-fA-F]{32}$",
        "address_pattern": "^\\+[1-9][0-9]{1,14}$",
        "response": {
            "id": "sid",
            "account": "account_sid",
            "recipient": "to",
            "sender": "from",
            "text": "body",
            "occurred_at": "date_created",
            "timestamp_format": "rfc2822_utc",
            "when": {
                "direction": "inbound"
            }
        }
    }
};
