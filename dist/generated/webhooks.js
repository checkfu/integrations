export const webhooks = {
    "clerk": {
        "name": "Clerk",
        "protocol": "svix-hmac",
        "setup": "import"
    },
    "github": {
        "name": "GitHub",
        "protocol": "github-hmac",
        "setup": "generate"
    },
    "linear": {
        "name": "Linear",
        "protocol": "linear-hmac",
        "setup": "import"
    },
    "notion": {
        "name": "Notion",
        "protocol": "notion-hmac",
        "setup": "challenge"
    },
    "paddle": {
        "name": "Paddle",
        "protocol": "paddle-hmac",
        "setup": "import"
    },
    "polar": {
        "name": "Polar",
        "protocol": "polar-hmac",
        "setup": "import"
    },
    "resend": {
        "name": "Resend",
        "protocol": "svix-hmac",
        "setup": "import"
    },
    "stripe": {
        "name": "Stripe",
        "protocol": "stripe-hmac",
        "setup": "import"
    }
};
