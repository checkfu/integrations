declare const _default: {
    readonly format: 1;
    readonly id: "millionverifier";
    readonly name: "MillionVerifier";
    readonly reference: {
        readonly domain: "millionverifier.com";
        readonly categories: readonly ["email"];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "MillionVerifier API key";
                readonly permissions: "Identifies the MillionVerifier account. The same key can authorize email verification, which can transmit email addresses and consume credits. The documented balance endpoint only reads credit and plan metadata.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "Open your MillionVerifier profile, select Workspace settings, then API Keys, and create or copy a key.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://developer.millionverifier.com/#operation/api-credits";
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developer.millionverifier.com/", "https://help.millionverifier.com/email-verification-api/manage-your-api-keys"];
                readonly quote: "Use your API key to identify your account when making an API call.";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developer.millionverifier.com/#operation/api-credits", "https://help.millionverifier.com/email-verification-api/real-time-api", "https://help.millionverifier.com/payments-credits/credit-information"];
                readonly quote: "Check the amount of available credits";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://help.millionverifier.com/millionverifier/webhook"];
                readonly quote: "Here are the possible notifications you can get in case of using a Webhook URL";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.millionverifier_protected_query_key";
            readonly detail: "GET https://api.millionverifier.com/api/v3/credits requires the API key in the api query parameter. The documented success response contains credits, bulk_credits, renewing_credits, and plan. A request without a key returned HTTP 200 with result error and a missing-key message. A credential check would need to require the documented credit fields and reject error receipts. The balance read remains listed pending protected query credential placement and an owner-key receipt. Single-email and bulk verification are outside the catalog's callable surface.";
        }, {
            readonly surface: "events";
            readonly needs: "events.millionverifier_authenticated_notifications";
            readonly detail: "MillionVerifier documents delivery to a dashboard-configured webhook URL for low credit, no credit, file ready, and file delete notifications. File notifications can include filenames, file IDs, and verification counts. An authenticated delivery contract, a signed fixture, and API-based registration remain unverified.";
        }];
    };
};
export default _default;
