export default {
    "format": 1,
    "id": "wechat",
    "name": "WeChat",
    "reference": {
        "domain": "wechat.com",
        "categories": [
            "communications",
            "payments"
        ],
        "credentials": {},
        "surfaces": {
            "api": {
                "type": "discovery",
                "url": "https://pay.wechatpay.cn/doc/v3/partner/4012715700"
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://pay.wechatpay.cn/doc/v3/partner/4012715700",
                    "https://pay.wechatpay.cn/doc/global/v3/en/4012357180",
                    "https://pay.wechatpay.cn/doc/global/v3/en/4012356462"
                ]
            },
            "official_accounts": {
                "read": "2026-12-08",
                "from": [
                    "https://developers.weixin.qq.com/doc/service/api/base/api_getstableaccesstoken.html"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.merchant_request_signing_and_certificate_custody",
                "detail": "The certificate retrieval API requires per-request RSA authentication using a merchant key and serial number. Verify signed requests, platform key trust and certificate rotation before exposing live API setup."
            },
            {
                "surface": "events",
                "needs": "events.pay_verified_certificate_and_decryption",
                "detail": "WeChat Pay notifications require merchant-specific trust and payload decryption. Official Accounts messaging is a separate integration."
            }
        ]
    }
};
