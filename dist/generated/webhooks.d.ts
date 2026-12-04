export declare const webhooks: {
    readonly clerk: {
        readonly name: "Clerk";
        readonly protocol: "svix-hmac";
        readonly setup: "import";
        readonly events: readonly ["user.created", "user.updated", "user.deleted"];
    };
    readonly github: {
        readonly name: "GitHub";
        readonly protocol: "github-hmac";
        readonly setup: "generate";
        readonly events: readonly ["issues.opened", "issues.closed", "pull_request.opened", "pull_request.closed"];
    };
    readonly linear: {
        readonly name: "Linear";
        readonly protocol: "linear-hmac";
        readonly setup: "import";
        readonly events: readonly ["Issue.create", "Issue.update"];
    };
    readonly notion: {
        readonly name: "Notion";
        readonly protocol: "notion-hmac";
        readonly setup: "challenge";
        readonly events: readonly ["page.created", "page.content_updated"];
    };
    readonly paddle: {
        readonly name: "Paddle";
        readonly protocol: "paddle-hmac";
        readonly setup: "import";
        readonly events: readonly ["transaction.completed", "transaction.payment_failed", "subscription.canceled"];
    };
    readonly polar: {
        readonly name: "Polar";
        readonly protocol: "polar-hmac";
        readonly setup: "import";
        readonly events: readonly ["order.paid", "order.refunded", "subscription.canceled"];
    };
    readonly resend: {
        readonly name: "Resend";
        readonly protocol: "svix-hmac";
        readonly setup: "import";
        readonly events: readonly ["email.received", "email.delivered", "email.bounced"];
    };
    readonly stripe: {
        readonly name: "Stripe";
        readonly protocol: "stripe-hmac";
        readonly setup: "import";
        readonly events: readonly ["checkout.session.completed", "payment_intent.payment_failed", "charge.refunded"];
    };
};
