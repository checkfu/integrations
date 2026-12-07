declare const _default: {
    readonly format: 1;
    readonly id: "aws-lambda";
    readonly name: "AWS Lambda";
    readonly reference: {
        readonly domain: "aws.amazon.com";
        readonly categories: readonly ["hosting", "infrastructure"];
        readonly credentials: {};
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://docs.aws.amazon.com/lambda/latest/api/Welcome.html";
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.aws.amazon.com/lambda/latest/api/Welcome.html", "https://docs.aws.amazon.com/lambda/latest/api/API_GetAccountSettings.html", "https://docs.aws.amazon.com/general/latest/gr/lambda-service.html", "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_sigv.html"];
                readonly quote: "When making the API calls, you will need to authenticate your request by providing a signature. Lambda supports signature version 4.";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.sigv4";
            readonly detail: "Requests require SigV4 for the selected region. GetAccountSettings provides a read-only permission check once signed requests are supported.";
        }];
    };
};
export default _default;
