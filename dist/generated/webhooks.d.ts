export declare const webhooks: {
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
};
