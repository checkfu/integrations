export default {
    "format": 1,
    "id": "xero",
    "name": "Xero",
    "reference": {
        "domain": "xero.com",
        "categories": [
            "accounting"
        ],
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://api.xero.com",
                "accepts": [
                    {
                        "credential": "sign_in"
                    }
                ],
                "check": {
                    "request": "GET /connections",
                    "account": "{0.tenantName}"
                },
                "actions": [
                    {
                        "name": "list_connections",
                        "request": "GET /connections",
                        "summary": "List the tenants (organisations and Practice Manager accounts) the signed-in person has connected to the app: id, tenantId, tenantType, tenantName, createdDateUtc and updatedDateUtc. Optional query authEventId keeps only those connected in one sign-in."
                    }
                ]
            },
            "events": {
                "by_hand": true,
                "accepts": [
                    {
                        "credential": "webhook_key"
                    }
                ],
                "requires": "A Xero app with at least one organisation connected to it; events arrive for every connected organisation. The delivery address must be HTTPS on port 443.",
                "setup": [
                    "At developer.xero.com, open My Apps, select the app and open Webhooks.",
                    "Choose the event categories to receive.",
                    "Enter this as the delivery URL: {events_url}",
                    "Save, and copy the Webhook key into the box below.",
                    "Start the Intent to receive validation. Xero sends signed and wrongly signed requests and expects 2xx for the first and 401 for the second; until it passes, nothing is delivered."
                ],
                "verify": {
                    "type": "hmac_sha256",
                    "encoding": "base64",
                    "header": "x-xero-signature",
                    "header_format": "{signature}",
                    "signed_content": "{body}"
                },
                "batch": "body.events",
                "event_type": "{event.eventCategory}.{event.eventType}",
                "occurred_at": {
                    "value": "{event.eventDateUtc}",
                    "unit": "iso"
                },
                "types": [
                    {
                        "type": "CONTACT.CREATE",
                        "summary": "A contact is created."
                    },
                    {
                        "type": "CONTACT.UPDATE",
                        "summary": "A contact is updated or archived."
                    },
                    {
                        "type": "CREDITNOTE.CREATE",
                        "summary": "A credit note is created."
                    },
                    {
                        "type": "CREDITNOTE.UPDATE",
                        "summary": "A credit note is updated."
                    },
                    {
                        "type": "INVOICE.CREATE",
                        "summary": "An invoice is created."
                    },
                    {
                        "type": "INVOICE.UPDATE",
                        "summary": "An invoice is updated or archived."
                    },
                    {
                        "type": "OVERPAYMENT.CREATE",
                        "summary": "An overpayment is created."
                    },
                    {
                        "type": "OVERPAYMENT.UPDATE",
                        "summary": "An overpayment is updated."
                    },
                    {
                        "type": "PAYMENT.CREATE",
                        "summary": "A payment is created."
                    },
                    {
                        "type": "PAYMENT.UPDATE",
                        "summary": "A payment is deleted (removed)."
                    },
                    {
                        "type": "PREPAYMENT.CREATE",
                        "summary": "A prepayment is created."
                    },
                    {
                        "type": "PREPAYMENT.UPDATE",
                        "summary": "A prepayment is updated."
                    },
                    {
                        "type": "SUBSCRIPTION.CREATE",
                        "summary": "A Xero App Store subscription is created."
                    },
                    {
                        "type": "SUBSCRIPTION.UPDATE",
                        "summary": "A Xero App Store subscription changes: an upgrade, downgrade, cancellation or renewal."
                    }
                ]
            }
        },
        "credentials": {
            "sign_in": {
                "type": "oauth",
                "label": "Sign in with Xero, using your own Xero app",
                "permissions": "Read the contacts, invoices and settings of the Xero organisations the person chooses to connect (accounting.contacts.read, accounting.invoices.read and accounting.settings.read: \"View your contacts\", \"View invoices\" and \"View your organisation settings\", in Xero's words). offline_access gives a refresh token, so the connection outlasts the 30-minute access token.",
                "authorization_url": "https://login.xero.com/identity/connect/authorize",
                "token_url": "https://identity.xero.com/connect/token",
                "client_auth": "client_secret_basic",
                "scopes": [
                    "offline_access",
                    "accounting.contacts.read",
                    "accounting.invoices.read",
                    "accounting.settings.read"
                ],
                "refresh": {
                    "rotates": true,
                    "default_lifetime_seconds": 1800
                },
                "client": {
                    "setup": [
                        "At developer.xero.com, open My Apps and create an OAuth 2.0 app with the Auth Code grant type (a web app).",
                        "Add this redirect URI: {redirect_url}",
                        "Copy the client ID, generate a client secret, and copy both into the boxes below."
                    ]
                }
            },
            "webhook_key": {
                "type": "secret",
                "label": "Webhook key",
                "permissions": "Proves a delivery came from Xero for your app. Grants no access to Xero.",
                "fields": [
                    {
                        "id": "key",
                        "label": "Webhook key",
                        "secret": true,
                        "help": "In My Apps at developer.xero.com, open the app's Webhooks page; the Webhook key is shown once the webhook is saved."
                    }
                ]
            }
        },
        "sources": {
            "brand": {
                "read": "2026-11-29",
                "from": [
                    "https://www.xero.com/us/",
                    "https://www.xero.com/us/",
                    "https://developer.xero.com/",
                    "https://developer.xero.com/documentation/getting-started-guide/",
                    "https://developer.xero.com/changelog",
                    "https://status.xero.com/",
                    "https://www.xero.com/us/about/our-brands/",
                    "https://www.xero.com/us/media/",
                    "https://www.xero.com/us/legal/terms/"
                ]
            },
            "credentials": {
                "read": "2026-11-29",
                "from": [
                    "https://developer.xero.com/documentation/guides/oauth2/auth-flow/",
                    "https://developer.xero.com/documentation/guides/oauth2/scopes/",
                    "https://developer.xero.com/documentation/guides/webhooks/overview/"
                ]
            },
            "api": {
                "read": "2026-11-29",
                "from": [
                    "https://developer.xero.com/documentation/guides/oauth2/auth-flow/",
                    "https://raw.githubusercontent.com/XeroAPI/Xero-OpenAPI/master/xero_accounting.yaml"
                ]
            },
            "events": {
                "read": "2026-11-29",
                "from": [
                    "https://developer.xero.com/documentation/guides/webhooks/overview/",
                    "https://raw.githubusercontent.com/XeroAPI/Xero-OpenAPI/master/xero-webhooks.yaml"
                ]
            }
        }
    }
};
