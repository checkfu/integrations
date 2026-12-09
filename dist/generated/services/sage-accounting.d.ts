declare const _default: {
    readonly format: 1;
    readonly id: "sage-accounting";
    readonly name: "Sage Accounting";
    readonly reference: {
        readonly domain: "sage.com";
        readonly categories: readonly ["accounting"];
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://api.accounting.sage.com/v3.1";
                readonly accepts: readonly [{
                    readonly credential: "access_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /contact_allocations?items_per_page=1";
                    readonly response_fields: readonly ["$items", "$total"];
                    readonly examples: readonly [{
                        readonly credential: "access_token";
                        readonly credential_values: {
                            readonly token: "fixture-token";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://api.accounting.sage.com/v3.1/contact_allocations?items_per_page=1";
                        };
                        readonly auth_headers: {
                            readonly Authorization: "Bearer fixture-token";
                        };
                        readonly response: {
                            readonly body: {
                                readonly $items: readonly [];
                                readonly $total: 0;
                                readonly $page: 1;
                            };
                            readonly account: null;
                        };
                        readonly action: "read_first_contact_allocation";
                    }];
                };
                readonly actions: readonly [{
                    readonly name: "read_first_contact_allocation";
                    readonly request: "GET /contact_allocations?items_per_page=1";
                    readonly summary: "Read one allocation for the lead business of the Sage Accounting user.";
                }];
            };
        };
        readonly credentials: {
            readonly access_token: {
                readonly type: "secret";
                readonly label: "Access token";
                readonly permissions: "Use a Sage Accounting access token with full access in an eligible Sales, Purchases, or Contacts area.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Access token";
                    readonly secret: true;
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developer.sage.com/accounting/apis/sagebusinesscloudaccounting/3.1.0/accounting/groups/payments-and-receipts/tags/contact-allocations/paths/getcontactallocations?tab=A", "https://developer.sage.com/accounting/docs/v1.0.0/guides/learning/authenticating/authentication?tab=A"];
                readonly quote: "Returns all Contact Allocations";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.owner_read_receipt";
            readonly detail: "The documented request and response pass shared conformance. A live receipt requires an owner-issued credential.";
        }];
    };
};
export default _default;
