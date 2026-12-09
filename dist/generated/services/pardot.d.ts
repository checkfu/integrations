declare const _default: {
    readonly format: 1;
    readonly id: "pardot";
    readonly name: "Salesforce Account Engagement";
    readonly reference: {
        readonly domain: "pardot.com";
        readonly categories: readonly ["marketing"];
        readonly settings: readonly [{
            readonly id: "business_unit_id";
            readonly label: "Account Engagement business unit ID";
            readonly placeholder: "0Uv000000000001AAA";
            readonly pattern: "^[A-Za-z0-9]{18}$";
            readonly help: "Copy the business unit ID from Salesforce Setup in the intended production org.";
        }, {
            readonly id: "campaign_id";
            readonly label: "Account Engagement campaign ID";
            readonly placeholder: "123";
            readonly pattern: "^[0-9]{1,20}$";
            readonly help: "Enter the numeric campaign ID from the selected Account Engagement business unit.";
        }];
        readonly credentials: {
            readonly access_token: {
                readonly type: "secret";
                readonly label: "Salesforce OAuth access token";
                readonly permissions: "The Salesforce user needs API access and permission to view campaigns in the chosen Account Engagement business unit.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Access token";
                    readonly secret: true;
                    readonly help: "Supply an access token issued by Salesforce OAuth for the intended production user.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://pi.pardot.com/api/v5";
                readonly headers: {
                    readonly "Pardot-Business-Unit-Id": "{business_unit_id}";
                };
                readonly accepts: readonly [{
                    readonly credential: "access_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /objects/campaigns/{campaign_id}?fields=id,name";
                    readonly response_fields: readonly ["id", "name"];
                    readonly examples: readonly [{
                        readonly credential: "access_token";
                        readonly settings: {
                            readonly business_unit_id: "0Uv000000000001AAA";
                            readonly campaign_id: "123";
                        };
                        readonly credential_values: {
                            readonly token: "fixture";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://pi.pardot.com/api/v5/objects/campaigns/123?fields=id%2Cname";
                            readonly headers: {
                                readonly "Pardot-Business-Unit-Id": "0Uv000000000001AAA";
                            };
                        };
                        readonly auth_headers: {
                            readonly Authorization: "Bearer fixture";
                        };
                        readonly action: "get_campaign";
                        readonly response: {
                            readonly body: {
                                readonly id: 123;
                                readonly name: "Fixture";
                            };
                            readonly account: null;
                        };
                        readonly refused_responses: readonly [{
                            readonly message: "Invalid business unit";
                        }];
                        readonly rejected_settings: readonly [{
                            readonly setting: "business_unit_id";
                            readonly value: "unknown";
                        }, {
                            readonly setting: "campaign_id";
                            readonly value: "../campaigns";
                        }];
                    }];
                };
                readonly actions: readonly [{
                    readonly name: "get_campaign";
                    readonly request: "GET /objects/campaigns/{campaign_id}?fields=id,name";
                    readonly summary: "Get the ID and name of the selected Account Engagement campaign.";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developer.salesforce.com/docs/marketing/pardot/guide/campaign-v5.html", "https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.html"];
            };
            readonly credentials: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developer.salesforce.com/docs/marketing/pardot/guide/authentication.html"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.owner_salesforce_oauth_receipt";
            readonly detail: "Verify the production campaign read with an owner-supplied Salesforce OAuth token. Managed sign-in and the separate sandbox host need their own verification.";
        }];
    };
};
export default _default;
