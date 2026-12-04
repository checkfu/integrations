export const webhooks = {
    "clerk": {
        "name": "Clerk",
        "protocol": "svix-hmac",
        "setup": "import",
        "events": [
            "user.created",
            "user.updated",
            "user.deleted"
        ]
    },
    "github": {
        "name": "GitHub",
        "protocol": "github-hmac",
        "setup": "generate",
        "events": [
            "issues.opened",
            "issues.closed",
            "pull_request.opened",
            "pull_request.closed"
        ]
    },
    "linear": {
        "name": "Linear",
        "protocol": "linear-hmac",
        "setup": "import",
        "events": [
            "Issue.create",
            "Issue.update"
        ]
    },
    "notion": {
        "name": "Notion",
        "protocol": "notion-hmac",
        "setup": "challenge",
        "events": [
            "page.created",
            "page.content_updated"
        ]
    },
    "paddle": {
        "name": "Paddle",
        "protocol": "paddle-hmac",
        "setup": "import",
        "events": [
            "transaction.completed",
            "transaction.payment_failed",
            "subscription.canceled"
        ]
    },
    "polar": {
        "name": "Polar",
        "protocol": "polar-hmac",
        "setup": "import",
        "events": [
            "order.paid",
            "order.refunded",
            "subscription.canceled"
        ]
    },
    "resend": {
        "name": "Resend",
        "protocol": "svix-hmac",
        "setup": "import",
        "events": [
            "email.received",
            "email.delivered",
            "email.bounced"
        ]
    },
    "stripe": {
        "name": "Stripe",
        "protocol": "stripe-hmac",
        "setup": "import",
        "events": [
            "checkout.session.completed",
            "payment_intent.payment_failed",
            "charge.refunded"
        ]
    }
};
