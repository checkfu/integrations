declare const _default: {
    readonly format: 1;
    readonly id: "magento";
    readonly name: "Magento";
    readonly reference: {
        readonly domain: "adobe.com";
        readonly categories: readonly ["commerce"];
        readonly settings: readonly [{
            readonly id: "host";
            readonly label: "Magento storefront host";
            readonly host: {
                readonly owner_named: true;
            };
        }, {
            readonly id: "store_code";
            readonly label: "Store view code";
            readonly default: "default";
            readonly pattern: "^[A-Za-z][A-Za-z0-9_]*$";
        }];
        readonly credentials: {
            readonly customer_token: {
                readonly type: "secret";
                readonly label: "Magento customer access token";
                readonly permissions: "Acts as that storefront customer, with the access their account allows.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Customer token";
                    readonly secret: true;
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://{host}/rest/{store_code}";
                readonly accepts: readonly [{
                    readonly credential: "customer_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /V1/customers/me?fields=id";
                    readonly account: "{id}";
                };
                readonly actions: readonly [{
                    readonly name: "read_customer_profile";
                    readonly request: "GET /V1/customers/me?fields=id,firstname,lastname";
                    readonly summary: "Read the current customer's ID and name.";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developer.adobe.com/commerce/webapi/get-started/authentication/gs-authentication-token"];
                readonly quote: "Authorization: Bearer asdf3hjklp5iuytre";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developer.adobe.com/commerce/webapi/rest/", "https://developer.adobe.com/commerce/webapi/rest/use-rest/retrieve-filtered-responses/", "https://experienceleague.adobe.com/en/docs/commerce-operations/configuration-guide/multi-sites/ms-admin", "https://raw.githubusercontent.com/magento/magento2/2.4-develop/app/code/Magento/Store/Model/Validation/StoreCodeValidator.php"];
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developer.adobe.com/commerce/extensibility/webhooks/", "https://developer.adobe.com/commerce/extensibility/events/installation"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.adobe_commerce_cloud_service";
            readonly detail: "The storefront route is for Magento Open Source and Adobe Commerce deployments using that REST framework. Adobe Commerce as a Cloud Service has a different base address and identity system.";
        }, {
            readonly surface: "events";
            readonly needs: "events.adobe_commerce_editions";
            readonly detail: "Adobe Commerce has synchronous webhooks that can affect the transaction and separate asynchronous Adobe I/O Events. They require an eligible Commerce edition and separate setup.";
        }];
    };
};
export default _default;
