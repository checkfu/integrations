export const channel_form_lookup = {
    "twilio": {
        "lookup": {
            "transport": {
                "setup": {
                    "account_label": "Account SID",
                    "secret_label": "Primary Auth Token"
                },
                "installation": {
                    "request": "GET /2010-04-01/Accounts/{account}/IncomingPhoneNumbers.json",
                    "recipient_parameter": "PhoneNumber",
                    "items": "incoming_phone_numbers",
                    "next": "next_page_uri",
                    "account": "account_sid",
                    "recipient": "phone_number",
                    "when": {
                        "capabilities.sms": true
                    }
                },
                "acknowledge": {
                    "content_type": "text/xml",
                    "body": "<Response></Response>"
                },
                "reply_max_characters": 1600
            },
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
        },
        "reply": {
            "credential": "basic",
            "request": "POST /2010-04-01/Accounts/{account}/Messages.json",
            "body": {
                "To": "{address.space}",
                "From": "{address.route}",
                "Body": "{text}"
            },
            "id": "{body.sid}"
        }
    }
};
