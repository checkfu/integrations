export declare const webhooks: {
    readonly clerk: {
        readonly name: "Clerk";
        readonly protocol: "svix-hmac";
        readonly setup: "import";
    };
    readonly github: {
        readonly name: "GitHub";
        readonly protocol: "github-hmac";
        readonly setup: "generate";
    };
    readonly linear: {
        readonly name: "Linear";
        readonly protocol: "linear-hmac";
        readonly setup: "import";
    };
    readonly notion: {
        readonly name: "Notion";
        readonly protocol: "notion-hmac";
        readonly setup: "challenge";
    };
    readonly paddle: {
        readonly name: "Paddle";
        readonly protocol: "paddle-hmac";
        readonly setup: "import";
    };
    readonly polar: {
        readonly name: "Polar";
        readonly protocol: "polar-hmac";
        readonly setup: "import";
    };
    readonly resend: {
        readonly name: "Resend";
        readonly protocol: "svix-hmac";
        readonly setup: "import";
    };
    readonly stripe: {
        readonly name: "Stripe";
        readonly protocol: "stripe-hmac";
        readonly setup: "import";
    };
};
