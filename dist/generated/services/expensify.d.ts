declare const _default: {
    readonly format: 1;
    readonly id: "expensify";
    readonly name: "Expensify";
    readonly reference: {
        readonly domain: "expensify.com";
        readonly categories: readonly ["accounting"];
        readonly credentials: {};
        readonly surfaces: {
            readonly api: {
                readonly type: "discovery";
                readonly url: "https://integrations.expensify.com/Integration-Server/doc/index.html";
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://integrations.expensify.com/Integration-Server/doc/index.html"];
                readonly quote: "OAuth2 partner authentication is currently in private beta.";
            };
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://integrations.expensify.com/Integration-Server/doc/", "https://integrations.expensify.com/Integration-Server/InteractiveExport.html"];
                readonly quote: "requestJobDescription";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.expensify_encoded_job_and_protected_receipt";
            readonly detail: "Integration Server takes form-encoded requestJobDescription JSON. Its nested credentials hold partnerUserID and partnerUserSecret, or a private-beta OAuth authToken. This needs a reusable transport rule for a nested object encoded inside a form field. The policy getter can restrict a read to one policy ID and explicitly requested fields. Verify that read with an owner. Report export generates artifacts and can mark reports as exported.";
        }];
    };
};
export default _default;
