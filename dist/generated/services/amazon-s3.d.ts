declare const _default: {
    readonly format: 1;
    readonly id: "amazon-s3";
    readonly name: "Amazon S3";
    readonly reference: {
        readonly domain: "aws.amazon.com";
        readonly categories: readonly ["files", "infrastructure"];
        readonly credentials: {};
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://docs.aws.amazon.com/AmazonS3/latest/API/";
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.aws.amazon.com/AmazonS3/latest/API/", "https://docs.aws.amazon.com/AmazonS3/latest/developerguide/sig-v4-authenticating-requests.html", "https://docs.aws.amazon.com/AmazonS3/latest/API/API_HeadObject.html"];
                readonly quote: "Amazon S3 supports Signature Version 4, a protocol for authenticating inbound API requests to AWS services, in all AWS Regions.";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.aws.amazon.com/AmazonS3/latest/userguide/notification-how-to-event-types-and-destinations.html"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.sigv4";
            readonly detail: "Signed S3 requests need SigV4, exact object-key path handling, and the bucket's regional endpoint.";
        }, {
            readonly surface: "events";
            readonly needs: "events.aws_destination";
            readonly detail: "Bucket notifications target SNS, SQS, Lambda, or EventBridge.";
        }];
    };
};
export default _default;
