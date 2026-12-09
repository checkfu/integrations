declare const _default: {
    readonly format: 1;
    readonly id: "wechat";
    readonly name: "WeChat";
    readonly reference: {
        readonly domain: "wechat.com";
        readonly categories: readonly ["communications", "payments"];
        readonly credentials: {};
        readonly surfaces: {
            readonly api: {
                readonly type: "discovery";
                readonly url: "https://pay.wechatpay.cn/doc/v3/partner/4012715700";
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://pay.wechatpay.cn/doc/v3/partner/4012715700", "https://pay.wechatpay.cn/doc/global/v3/en/4012357180", "https://pay.wechatpay.cn/doc/global/v3/en/4012356462"];
            };
            readonly official_accounts: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developers.weixin.qq.com/doc/service/api/base/api_getstableaccesstoken.html"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.merchant_request_signing_and_certificate_custody";
            readonly detail: "The certificate retrieval API requires per-request RSA authentication using a merchant key and serial number. Verify signed requests, platform key trust and certificate rotation before exposing live API setup.";
        }, {
            readonly surface: "events";
            readonly needs: "events.pay_verified_certificate_and_decryption";
            readonly detail: "WeChat Pay notifications require merchant-specific trust and payload decryption. Official Accounts messaging is a separate integration.";
        }];
    };
};
export default _default;
