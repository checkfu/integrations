declare const _default: {
    readonly format: 1;
    readonly id: "pdfco";
    readonly name: "PDF.co";
    readonly reference: {
        readonly domain: "pdf.co";
        readonly categories: readonly ["documents"];
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://api.pdf.co/v1";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "x-api-key";
                        readonly value: "{token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /account/credit/balance";
                    readonly response_fields: readonly ["remainingCredits"];
                    readonly examples: readonly [{
                        readonly credential: "api_key";
                        readonly credential_values: {
                            readonly token: "fixture-token";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://api.pdf.co/v1/account/credit/balance";
                        };
                        readonly auth_headers: {
                            readonly "x-api-key": "fixture-token";
                        };
                        readonly response: {
                            readonly body: {
                                readonly remainingCredits: 42;
                            };
                            readonly account: null;
                        };
                        readonly action: "get_credit_balance";
                    }];
                };
                readonly actions: readonly [{
                    readonly name: "get_credit_balance";
                    readonly request: "GET /account/credit/balance";
                    readonly summary: "Read the remaining credits for the API key.";
                }];
            };
        };
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "API key";
                readonly permissions: "Use an API key from the PDF.co dashboard.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API key";
                    readonly secret: true;
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developer.pdf.co/api/account-balance-info"];
                readonly quote: "remainingCredits";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.owner_read_receipt";
            readonly detail: "The documented request and response have shared conformance coverage. An owner-issued credential and a live read receipt are pending.";
        }];
    };
};
export default _default;
