declare const _default: {
    readonly format: 1;
    readonly id: "amazon-textract";
    readonly name: "Amazon Textract";
    readonly reference: {
        readonly domain: "aws.amazon.com";
        readonly categories: readonly ["documents", "infrastructure"];
        readonly credentials: {};
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://docs.aws.amazon.com/textract/latest/APIReference/welcome.html";
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.aws.amazon.com/textract/latest/APIReference/welcome.html", "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_sigv.html", "https://docs.aws.amazon.com/textract/latest/APIReference/API_ListAdapters.html", "https://docs.aws.amazon.com/general/latest/gr/textract.html"];
                readonly quote: "Authentication information that you send in a request must include a signature.";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.sigv4";
            readonly detail: "Workloads need a region-scoped SigV4 request. In a region that supports adapters, listing one adapter can check read access without submitting a document.";
        }];
    };
};
export default _default;
