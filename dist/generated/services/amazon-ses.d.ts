declare const _default: {
    readonly format: 1;
    readonly id: "amazon-ses";
    readonly name: "Amazon SES";
    readonly reference: {
        readonly domain: "aws.amazon.com";
        readonly categories: readonly ["email"];
        readonly credentials: {};
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://docs.aws.amazon.com/ses/latest/APIReference-V2/Welcome.html";
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.aws.amazon.com/ses/latest/APIReference-V2/Welcome.html", "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_sigv.html", "https://docs.aws.amazon.com/ses/latest/APIReference-V2/API_GetConfigurationSet.html", "https://docs.aws.amazon.com/general/latest/gr/ses.html"];
                readonly quote: "Authentication information that you send in a request must include a signature.";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.aws.amazon.com/ses/latest/APIReference-V2/API_CreateConfigurationSetEventDestination.html"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.sigv4";
            readonly detail: "Sign for service ses in the selected region. GetConfigurationSet can check permission on a single known configuration set.";
        }, {
            readonly surface: "events";
            readonly needs: "events.aws_destination";
            readonly detail: "Configuration-set events are published to AWS destinations such as SNS and EventBridge.";
        }];
    };
};
export default _default;
