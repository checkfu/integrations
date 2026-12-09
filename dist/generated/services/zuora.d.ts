declare const _default: {
    readonly format: 1;
    readonly id: "zuora";
    readonly name: "Zuora";
    readonly reference: {
        readonly domain: "zuora.com";
        readonly categories: readonly ["commerce"];
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://rest.zuora.com";
                readonly accepts: readonly [{
                    readonly credential: "access_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /object-metadata/Account?context=OQ";
                    readonly response_fields: readonly ["type", "title"];
                    readonly expect: {
                        readonly type: "object";
                    };
                    readonly examples: readonly [{
                        readonly credential: "access_token";
                        readonly credential_values: {
                            readonly token: "fixture-token";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://rest.zuora.com/object-metadata/Account?context=OQ";
                        };
                        readonly auth_headers: {
                            readonly Authorization: "Bearer fixture-token";
                        };
                        readonly response: {
                            readonly body: {
                                readonly type: "object";
                                readonly title: "Account";
                                readonly properties: {
                                    readonly id: {
                                        readonly type: "string";
                                    };
                                };
                            };
                            readonly account: null;
                        };
                        readonly action: "get_account_schema";
                    }];
                };
                readonly actions: readonly [{
                    readonly name: "get_account_schema";
                    readonly request: "GET /object-metadata/Account?context=OQ";
                    readonly summary: "Read the Account Object Query schema, including tenant field definitions.";
                }];
            };
        };
        readonly credentials: {
            readonly access_token: {
                readonly type: "secret";
                readonly label: "Access token";
                readonly permissions: "Use a US Production Cloud 2 OAuth access token with read access to Object Query metadata.";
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
                readonly from: readonly ["https://developer.zuora.com/v1-api-reference/api/metadata/retrievemetadataobjectschema", "https://developer.zuora.com/other-api/quickstart-api-intro"];
                readonly quote: "GET /object-metadata/{objectName}";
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
