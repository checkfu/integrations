export default {
    "format": 1,
    "id": "magento",
    "name": "Magento",
    "reference": {
        "domain": "adobe.com",
        "categories": [
            "commerce"
        ],
        "settings": [
            {
                "id": "host",
                "label": "Magento storefront host",
                "host": {
                    "owner_named": true
                }
            },
            {
                "id": "store_code",
                "label": "Store view code",
                "default": "default",
                "pattern": "^[A-Za-z][A-Za-z0-9_]*$"
            }
        ],
        "credentials": {
            "customer_token": {
                "type": "secret",
                "label": "Magento customer access token",
                "permissions": "Acts as that storefront customer, with the access their account allows.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Customer token",
                        "secret": true
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://{host}/rest/{store_code}",
                "accepts": [
                    {
                        "credential": "customer_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /V1/customers/me?fields=id",
                    "account": "{id}"
                },
                "actions": [
                    {
                        "name": "read_customer_profile",
                        "request": "GET /V1/customers/me?fields=id,firstname,lastname",
                        "summary": "Read the current customer's ID and name."
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://developer.adobe.com/commerce/webapi/get-started/authentication/gs-authentication-token"
                ],
                "quote": "Authorization: Bearer asdf3hjklp5iuytre"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://developer.adobe.com/commerce/webapi/rest/",
                    "https://developer.adobe.com/commerce/webapi/rest/use-rest/retrieve-filtered-responses/",
                    "https://experienceleague.adobe.com/en/docs/commerce-operations/configuration-guide/multi-sites/ms-admin",
                    "https://raw.githubusercontent.com/magento/magento2/2.4-develop/app/code/Magento/Store/Model/Validation/StoreCodeValidator.php"
                ]
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://developer.adobe.com/commerce/extensibility/webhooks/",
                    "https://developer.adobe.com/commerce/extensibility/events/installation"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.adobe_commerce_cloud_service",
                "detail": "The storefront route is for Magento Open Source and Adobe Commerce deployments using that REST framework. Adobe Commerce as a Cloud Service has a different base address and identity system."
            },
            {
                "surface": "events",
                "needs": "events.adobe_commerce_editions",
                "detail": "Adobe Commerce has synchronous webhooks that can affect the transaction and separate asynchronous Adobe I/O Events. They require an eligible Commerce edition and separate setup."
            }
        ]
    }
};
