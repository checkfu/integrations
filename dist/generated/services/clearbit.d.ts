declare const _default: {
    readonly format: 1;
    readonly id: "clearbit";
    readonly name: "Clearbit";
    readonly reference: {
        readonly domain: "clearbit.com";
        readonly categories: readonly ["sales", "marketing"];
        readonly credentials: {};
        readonly surfaces: {
            readonly api: {
                readonly type: "discovery";
                readonly url: "https://clearbit.com/changelog";
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://help.clearbit.com/hc/en-us/articles/6045527495191-How-Do-I-Access-My-Clearbit-API-Key"];
                readonly quote: "Only account Admins can view API keys";
            };
            readonly lifecycle: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://clearbit.com/changelog", "https://help.clearbit.com/hc/en-us/articles/31990018203031-Clearbit-Free-Tools-Sunset-April-30th-2025", "https://knowledge.hubspot.com/records/get-started-with-data-enrichment"];
            };
            readonly events: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://help.clearbit.com/hc/en-us/articles/360022031574-Set-Up-an-Audience-Webhook-Destination"];
                readonly quote: "enter the URL you want Clearbit to send the JSON payload to";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.clearbit_retained_account_receipt";
            readonly detail: "Existing eligible accounts created in 2023 or earlier can retrieve their key as an account admin. Free tools and the public Logo API have sunset. Paid Company Enrichment and Name to Domain are listed for retained customers. A protected, non-enriching credential check and an owner receipt are still needed. HubSpot offers data enrichment inside eligible HubSpot accounts, with its own subscription and permission requirements.";
        }, {
            readonly surface: "events";
            readonly needs: "events.clearbit_audience_delivery_proof";
            readonly detail: "The audience destination setup documents a JSON delivery URL. Its sender proof, event identity and lifecycle remain unverified.";
        }];
    };
};
export default _default;
