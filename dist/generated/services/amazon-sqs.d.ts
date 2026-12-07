declare const _default: {
    readonly format: 1;
    readonly id: "amazon-sqs";
    readonly name: "Amazon SQS";
    readonly reference: {
        readonly domain: "aws.amazon.com";
        readonly categories: readonly ["messaging", "infrastructure"];
        readonly credentials: {};
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://docs.aws.amazon.com/AWSSimpleQueueService/latest/APIReference/Welcome.html";
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.aws.amazon.com/AWSSimpleQueueService/latest/APIReference/Welcome.html", "https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-api-request-authentication.html", "https://docs.aws.amazon.com/AWSSimpleQueueService/latest/APIReference/API_GetQueueAttributes.html"];
                readonly quote: "When you create new applications that use Amazon SQS, use Signature Version 4.";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.sigv4";
            readonly detail: "Requests need per-request signatures for the queue's region. GetQueueAttributes can check read access on a designated queue.";
        }];
    };
};
export default _default;
