declare const _default: {
    readonly name: "Mailjet";
    readonly mcp: {
        readonly url: "https://dev.mailjet.com/mcp";
    };
    readonly credentials: {};
    readonly settings: readonly [{
        readonly id: "region";
        readonly label: "Mailjet API environment";
        readonly help: "Choose US architecture if Mailjet provisioned your account there.";
        readonly default: "standard";
        readonly choices: readonly [{
            readonly value: "standard";
            readonly label: "Standard";
            readonly hosts: {
                readonly api: "api.mailjet.com";
            };
        }, {
            readonly value: "us";
            readonly label: "US architecture";
            readonly hosts: {
                readonly api: "api.us.mailjet.com";
            };
        }];
    }];
};
export default _default;
export declare const preset: {
    readonly name: "Mailjet";
    readonly mcp: {
        readonly url: "https://dev.mailjet.com/mcp";
        readonly auth: readonly [];
    };
};
