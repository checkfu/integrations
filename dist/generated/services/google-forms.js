export default {
    "format": 1,
    "id": "google-forms",
    "name": "Google Forms",
    "reference": {
        "domain": "google.com",
        "categories": [
            "forms"
        ],
        "surfaces": {
            "events": {
                "accepts": [
                    {
                        "credential": "audience"
                    }
                ],
                "requires": "A Google Cloud project with a Pub/Sub topic that gives publish privileges to forms-notifications@system.gserviceaccount.com, a push subscription on it that uses authentication with a service account, and an OAuth token for a user who can read the form.",
                "setup": [
                    "Create a Pub/Sub topic in your project and grant forms-notifications@system.gserviceaccount.com permission to publish to it.",
                    "Create a push subscription on the topic with this endpoint URL: {events_url}",
                    "Turn on authentication for the subscription, choose a service account, and enter an audience. Copy the same audience and the service account's email into the boxes below and connect.",
                    "For each form, call POST https://forms.googleapis.com/v1/forms/FORM_ID/watches with a body holding watch.target.topic.topicName (your topic) and watch.eventType (SCHEMA or RESPONSES).",
                    "A watch lasts seven days. Call POST https://forms.googleapis.com/v1/forms/FORM_ID/watches/WATCH_ID:renew before it expires."
                ],
                "by_hand": true,
                "verify": {
                    "type": "jwt",
                    "header": "Authorization",
                    "keys": "https://www.googleapis.com/oauth2/v3/certs",
                    "algorithm": "RS256",
                    "issuer": "https://accounts.google.com",
                    "more_issuers": [
                        "accounts.google.com"
                    ],
                    "claims": {
                        "email": "{credential.service_account}",
                        "email_verified": true
                    }
                },
                "event_type": "{body.message.attributes.eventType}",
                "types": [
                    {
                        "type": "SCHEMA",
                        "summary": "A watch with this event type will be notified about changes to form content and settings."
                    },
                    {
                        "type": "RESPONSES",
                        "summary": "A watch with this event type will be notified when form responses are submitted."
                    }
                ]
            }
        },
        "credentials": {
            "audience": {
                "type": "secret",
                "label": "Push subscription audience",
                "permissions": "Says which push subscription a request is meant for: a token whose audience differs, or that names another service account, is refused. Grants no access to Google Forms.",
                "fields": [
                    {
                        "id": "audience",
                        "label": "Audience",
                        "secret": true,
                        "placeholder": "https://example.com/forms-push",
                        "help": "The audience you enter as the push authentication audience when you create the subscription."
                    },
                    {
                        "id": "service_account",
                        "label": "Push auth service account",
                        "placeholder": "push-auth@your-project.iam.gserviceaccount.com",
                        "help": "The email of the service account you selected for the push subscription's authentication."
                    }
                ]
            }
        },
        "sources": {
            "brand": {
                "read": "2026-11-29",
                "from": [
                    "https://workspace.google.com/intl/en/products/forms/",
                    "https://developers.google.com/workspace/forms/api/guides",
                    "https://partnermarketinghub.withgoogle.com/brands/google/branding-guidelines/how-to-show-googles-brand/"
                ]
            },
            "credentials": {
                "read": "2026-11-29",
                "from": [
                    "https://docs.cloud.google.com/pubsub/docs/authenticate-push-subscriptions"
                ]
            },
            "events": {
                "read": "2026-11-29",
                "from": [
                    "https://developers.google.com/workspace/forms/api/guides/push-notifications",
                    "https://developers.google.com/workspace/forms/api/reference/rest/v1/forms.watches",
                    "https://forms.googleapis.com/$discovery/rest?version=v1",
                    "https://docs.cloud.google.com/pubsub/docs/push",
                    "https://docs.cloud.google.com/pubsub/docs/authenticate-push-subscriptions",
                    "https://accounts.google.com/.well-known/openid-configuration"
                ]
            }
        }
    }
};
