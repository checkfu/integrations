declare const _default: {
    readonly format: 1;
    readonly id: "adyen";
    readonly name: "Adyen";
    readonly reference: {
        readonly domain: "adyen.com";
        readonly categories: readonly ["payments"];
        readonly settings: readonly [{
            readonly id: "merchant_id";
            readonly label: "Adyen test merchant ID";
            readonly placeholder: "TestMerchant";
            readonly pattern: "^[A-Za-z0-9_-]{1,80}$";
            readonly help: "Enter the account code from the Adyen test Customer Area. This setting accepts ASCII letters, digits, hyphens, and underscores.";
        }];
        readonly credentials: {
            readonly test_account_reader: {
                readonly type: "secret";
                readonly label: "Adyen test Management API key";
                readonly permissions: "Use a test credential with the Management API Account read role and access to the selected merchant. The operation returns merchant configuration and legal entity metadata. It does not read card, payment, or customer records.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Test Management API key";
                    readonly secret: true;
                    readonly help: "Generate an API key for the test environment in the Customer Area.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://management-test.adyen.com/v3";
                readonly url: "https://docs.adyen.com/api-explorer/Management/3/get/merchants/(merchantId)";
                readonly accepts: readonly [{
                    readonly credential: "test_account_reader";
                    readonly send: {
                        readonly header: "X-API-Key";
                        readonly value: "{token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /merchants/{merchant_id}";
                    readonly account: "{id}";
                    readonly response_fields: readonly ["id", "status"];
                };
                readonly actions: readonly [{
                    readonly name: "get_test_merchant";
                    readonly request: "GET /merchants/{merchant_id}";
                    readonly summary: "Read the selected test merchant's status and configuration, including its associated legal entity name, merchant city, and settlement currency when available.";
                    readonly response_media_type: "application/json";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.adyen.com/api-explorer/Management/3/get/merchants/(merchantId)", "https://docs.adyen.com/api-explorer/Management/latest/overview", "https://docs.adyen.com/development-resources/api-credentials/roles"];
                readonly quote: "Your API credential must have access to the merchant account.";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.adyen.com/development-resources/webhooks/secure-webhooks/verify-hmac-signatures", "https://docs.adyen.com/api-explorer/Management/3/get/merchants/(merchantId)/webhooks/(webhookId)"];
                readonly quote: "Each secret HMAC key is linked to one webhook endpoint.";
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.adyen.com/development-resources/mcp-server"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.adyen_owner_test_merchant_receipt";
            readonly detail: "The documented test merchant route returned 401 anonymously. A successful owner-issued test key receipt is pending. Live uses a separate key and host. Broader Management API import, payments, and writes are outside this action.";
        }, {
            readonly surface: "events";
            readonly needs: "events.adyen_standard_item_and_header_variants";
            readonly detail: "The vendor publishes a signed standard notification item. Its nested HMAC covers a fixed sequence of fields, so fields outside that sequence cannot select or authorize a run. Nonstandard header-signed events sign the raw body with a hexadecimal key. Runtime verification and exact registration and removal must be qualified separately for each protocol.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.adyen_local_account_and_tool_policy";
            readonly detail: "The vendor documents a locally installed server using the owner's API key. Available tools include Checkout and Management mutations. The hosted setup, scoped owner authentication, and tool policy remain unqualified.";
        }];
    };
};
export default _default;
