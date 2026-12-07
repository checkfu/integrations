declare const _default: {
    readonly format: 1;
    readonly id: "xero";
    readonly name: "Xero";
    readonly reference: {
        readonly domain: "xero.com";
        readonly categories: readonly ["accounting"];
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://api.xero.com";
                readonly accepts: readonly [{
                    readonly credential: "sign_in";
                }];
                readonly check: {
                    readonly request: "GET /connections";
                    readonly account: "{0.tenantName}";
                };
                readonly actions: readonly [{
                    readonly name: "list_connections";
                    readonly request: "GET /connections";
                    readonly summary: "List the tenants (organisations and Practice Manager accounts) the signed-in person has connected to the app: id, tenantId, tenantType, tenantName, createdDateUtc and updatedDateUtc. Optional query authEventId keeps only those connected in one sign-in.";
                }];
            };
            readonly events: {
                readonly by_hand: true;
                readonly accepts: readonly [{
                    readonly credential: "webhook_key";
                }];
                readonly requires: "A Xero app with at least one organisation connected to it; events arrive for every connected organisation. The delivery address must be HTTPS on port 443.";
                readonly setup: readonly ["At developer.xero.com, open My Apps, select the app and open Webhooks.", "Choose the event categories to receive.", "Enter this as the delivery URL: {events_url}", "Save, and copy the Webhook key into the box below.", "Start the Intent to receive validation. Xero sends signed and wrongly signed requests and expects 2xx for the first and 401 for the second; until it passes, nothing is delivered."];
                readonly verify: {
                    readonly type: "hmac_sha256";
                    readonly encoding: "base64";
                    readonly header: "x-xero-signature";
                    readonly header_format: "{signature}";
                    readonly signed_content: "{body}";
                };
                readonly batch: "body.events";
                readonly event_type: "{event.eventCategory}.{event.eventType}";
                readonly occurred_at: {
                    readonly value: "{event.eventDateUtc}";
                    readonly unit: "iso";
                };
                readonly types: readonly [{
                    readonly type: "CONTACT.CREATE";
                    readonly summary: "A contact is created.";
                }, {
                    readonly type: "CONTACT.UPDATE";
                    readonly summary: "A contact is updated or archived.";
                }, {
                    readonly type: "CREDITNOTE.CREATE";
                    readonly summary: "A credit note is created.";
                }, {
                    readonly type: "CREDITNOTE.UPDATE";
                    readonly summary: "A credit note is updated.";
                }, {
                    readonly type: "INVOICE.CREATE";
                    readonly summary: "An invoice is created.";
                }, {
                    readonly type: "INVOICE.UPDATE";
                    readonly summary: "An invoice is updated or archived.";
                }, {
                    readonly type: "OVERPAYMENT.CREATE";
                    readonly summary: "An overpayment is created.";
                }, {
                    readonly type: "OVERPAYMENT.UPDATE";
                    readonly summary: "An overpayment is updated.";
                }, {
                    readonly type: "PAYMENT.CREATE";
                    readonly summary: "A payment is created.";
                }, {
                    readonly type: "PAYMENT.UPDATE";
                    readonly summary: "A payment is deleted (removed).";
                }, {
                    readonly type: "PREPAYMENT.CREATE";
                    readonly summary: "A prepayment is created.";
                }, {
                    readonly type: "PREPAYMENT.UPDATE";
                    readonly summary: "A prepayment is updated.";
                }, {
                    readonly type: "SUBSCRIPTION.CREATE";
                    readonly summary: "A Xero App Store subscription is created.";
                }, {
                    readonly type: "SUBSCRIPTION.UPDATE";
                    readonly summary: "A Xero App Store subscription changes: an upgrade, downgrade, cancellation or renewal.";
                }];
            };
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth";
                readonly label: "Sign in with Xero, using your own Xero app";
                readonly permissions: "Read the contacts, invoices and settings of the Xero organisations the person chooses to connect (accounting.contacts.read, accounting.invoices.read and accounting.settings.read: \"View your contacts\", \"View invoices\" and \"View your organisation settings\", in Xero's words). offline_access gives a refresh token, so the connection outlasts the 30-minute access token.";
                readonly authorization_url: "https://login.xero.com/identity/connect/authorize";
                readonly token_url: "https://identity.xero.com/connect/token";
                readonly client_auth: "client_secret_basic";
                readonly scopes: readonly ["offline_access", "accounting.contacts.read", "accounting.invoices.read", "accounting.settings.read"];
                readonly refresh: {
                    readonly rotates: true;
                    readonly default_lifetime_seconds: 1800;
                };
                readonly client: {
                    readonly setup: readonly ["At developer.xero.com, open My Apps and create an OAuth 2.0 app with the Auth Code grant type (a web app).", "Add this redirect URI: {redirect_url}", "Copy the client ID, generate a client secret, and copy both into the boxes below."];
                };
            };
            readonly webhook_key: {
                readonly type: "secret";
                readonly label: "Webhook key";
                readonly permissions: "Proves a delivery came from Xero for your app. Grants no access to Xero.";
                readonly fields: readonly [{
                    readonly id: "key";
                    readonly label: "Webhook key";
                    readonly secret: true;
                    readonly help: "In My Apps at developer.xero.com, open the app's Webhooks page; the Webhook key is shown once the webhook is saved.";
                }];
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://www.xero.com/us/", "https://www.xero.com/us/", "https://developer.xero.com/", "https://developer.xero.com/documentation/getting-started-guide/", "https://developer.xero.com/changelog", "https://status.xero.com/", "https://www.xero.com/us/about/our-brands/", "https://www.xero.com/us/media/", "https://www.xero.com/us/legal/terms/"];
            };
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developer.xero.com/documentation/guides/oauth2/auth-flow/", "https://developer.xero.com/documentation/guides/oauth2/scopes/", "https://developer.xero.com/documentation/guides/webhooks/overview/"];
            };
            readonly api: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developer.xero.com/documentation/guides/oauth2/auth-flow/", "https://raw.githubusercontent.com/XeroAPI/Xero-OpenAPI/master/xero_accounting.yaml"];
            };
            readonly events: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developer.xero.com/documentation/guides/webhooks/overview/", "https://raw.githubusercontent.com/XeroAPI/Xero-OpenAPI/master/xero-webhooks.yaml"];
            };
        };
    };
};
export default _default;
