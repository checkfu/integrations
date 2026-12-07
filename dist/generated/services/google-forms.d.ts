declare const _default: {
    readonly format: 1;
    readonly id: "google-forms";
    readonly name: "Google Forms";
    readonly reference: {
        readonly domain: "google.com";
        readonly categories: readonly ["forms"];
        readonly surfaces: {
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "audience";
                }];
                readonly requires: "A Google Cloud project with a Pub/Sub topic that gives publish privileges to forms-notifications@system.gserviceaccount.com, a push subscription on it that uses authentication with a service account, and an OAuth token for a user who can read the form.";
                readonly setup: readonly ["Create a Pub/Sub topic in your project and grant forms-notifications@system.gserviceaccount.com permission to publish to it.", "Create a push subscription on the topic with this endpoint URL: {events_url}", "Turn on authentication for the subscription, choose a service account, and enter an audience. Copy the same audience and the service account's email into the boxes below and connect.", "For each form, call POST https://forms.googleapis.com/v1/forms/FORM_ID/watches with a body holding watch.target.topic.topicName (your topic) and watch.eventType (SCHEMA or RESPONSES).", "A watch lasts seven days. Call POST https://forms.googleapis.com/v1/forms/FORM_ID/watches/WATCH_ID:renew before it expires."];
                readonly by_hand: true;
                readonly verify: {
                    readonly type: "jwt";
                    readonly header: "Authorization";
                    readonly keys: "https://www.googleapis.com/oauth2/v3/certs";
                    readonly algorithm: "RS256";
                    readonly issuer: "https://accounts.google.com";
                    readonly more_issuers: readonly ["accounts.google.com"];
                    readonly claims: {
                        readonly email: "{credential.service_account}";
                        readonly email_verified: true;
                    };
                };
                readonly event_type: "{body.message.attributes.eventType}";
                readonly types: readonly [{
                    readonly type: "SCHEMA";
                    readonly summary: "A watch with this event type will be notified about changes to form content and settings.";
                }, {
                    readonly type: "RESPONSES";
                    readonly summary: "A watch with this event type will be notified when form responses are submitted.";
                }];
            };
        };
        readonly credentials: {
            readonly audience: {
                readonly type: "secret";
                readonly label: "Push subscription audience";
                readonly permissions: "Says which push subscription a request is meant for: a token whose audience differs, or that names another service account, is refused. Grants no access to Google Forms.";
                readonly fields: readonly [{
                    readonly id: "audience";
                    readonly label: "Audience";
                    readonly secret: true;
                    readonly placeholder: "https://example.com/forms-push";
                    readonly help: "The audience you enter as the push authentication audience when you create the subscription.";
                }, {
                    readonly id: "service_account";
                    readonly label: "Push auth service account";
                    readonly placeholder: "push-auth@your-project.iam.gserviceaccount.com";
                    readonly help: "The email of the service account you selected for the push subscription's authentication.";
                }];
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://workspace.google.com/intl/en/products/forms/", "https://developers.google.com/workspace/forms/api/guides", "https://partnermarketinghub.withgoogle.com/brands/google/branding-guidelines/how-to-show-googles-brand/"];
            };
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://docs.cloud.google.com/pubsub/docs/authenticate-push-subscriptions"];
            };
            readonly events: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developers.google.com/workspace/forms/api/guides/push-notifications", "https://developers.google.com/workspace/forms/api/reference/rest/v1/forms.watches", "https://forms.googleapis.com/$discovery/rest?version=v1", "https://docs.cloud.google.com/pubsub/docs/push", "https://docs.cloud.google.com/pubsub/docs/authenticate-push-subscriptions", "https://accounts.google.com/.well-known/openid-configuration"];
            };
        };
    };
};
export default _default;
