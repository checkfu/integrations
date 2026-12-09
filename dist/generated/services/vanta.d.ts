declare const _default: {
    readonly format: 1;
    readonly id: "vanta";
    readonly name: "Vanta";
    readonly reference: {
        readonly domain: "vanta.com";
        readonly categories: readonly ["infrastructure", "monitoring"];
        readonly settings: readonly [{
            readonly id: "region";
            readonly label: "Vanta region";
            readonly default: "us";
            readonly choices: readonly [{
                readonly value: "us";
                readonly label: "United States";
                readonly hosts: {
                    readonly api: "api.vanta.com";
                };
            }, {
                readonly value: "eu";
                readonly label: "European Union";
                readonly hosts: {
                    readonly api: "api.eu.vanta.com";
                };
            }, {
                readonly value: "au";
                readonly label: "Australia";
                readonly hosts: {
                    readonly api: "api.aus.vanta.com";
                };
            }, {
                readonly value: "gov";
                readonly label: "Government cloud";
                readonly hosts: {
                    readonly api: "api.vanta-gov.com";
                };
            }];
        }];
        readonly credentials: {
            readonly access_token: {
                readonly type: "secret";
                readonly label: "Vanta OAuth access token";
                readonly permissions: "Use an access token with read access to controls in the selected regional account.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "OAuth access token";
                    readonly secret: true;
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://developer.vanta.com/api-reference/controls/list-controls";
                readonly base_url: "https://{region.api}/v1";
                readonly headers: {
                    readonly Accept: "application/json";
                };
                readonly accepts: readonly [{
                    readonly credential: "access_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly examples: readonly [{
                        readonly credential: "access_token";
                        readonly settings: {
                            readonly region: "eu";
                        };
                        readonly credential_values: {
                            readonly token: "fixture";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://api.eu.vanta.com/v1/controls?pageSize=1";
                        };
                        readonly auth_headers: {
                            readonly Authorization: "Bearer fixture";
                        };
                        readonly response: {
                            readonly body: {
                                readonly results: {
                                    readonly data: readonly [];
                                    readonly pageInfo: {
                                        readonly hasNextPage: false;
                                    };
                                    readonly totalCount: 0;
                                };
                            };
                            readonly account: null;
                        };
                        readonly action: "list_first_control";
                    }];
                    readonly request: "GET /controls?pageSize=1";
                    readonly expect: {
                        readonly "results.pageInfo.hasNextPage": readonly [false, true];
                    };
                    readonly response_fields: readonly ["results.data", "results.totalCount"];
                };
                readonly actions: readonly [{
                    readonly name: "list_first_control";
                    readonly request: "GET /controls?pageSize=1";
                    readonly response_media_type: "application/json";
                    readonly summary: "Read the first page of at most one Vanta control.";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developer.vanta.com/api-reference/controls/list-controls", "https://help.vanta.com/en/articles/17313951-vanta-cli-overview"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.vanta_owner_control_receipt";
            readonly detail: "Verify the bounded response with a read-only token for the owner's Vanta region.";
        }];
    };
};
export default _default;
