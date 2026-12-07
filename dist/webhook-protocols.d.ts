export declare const signatureHeaders: {
    readonly "github-hmac": "x-hub-signature-256";
    readonly "linear-hmac": "linear-signature";
    readonly "notion-hmac": "x-notion-signature";
};
export declare const endpointSignature: {
    readonly "stripe-hmac": {
        readonly header: "stripe-signature";
        readonly separator: ",";
        readonly time: "t";
        readonly signature: "v1";
        readonly join: ".";
        readonly tolerance: 300;
    };
    readonly "paddle-hmac": {
        readonly header: "paddle-signature";
        readonly separator: ";";
        readonly time: "ts";
        readonly signature: "h1";
        readonly join: ":";
        readonly tolerance: 5;
    };
};
