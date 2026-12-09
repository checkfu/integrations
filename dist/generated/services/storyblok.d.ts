declare const _default: {
    readonly format: 1;
    readonly id: "storyblok";
    readonly name: "Storyblok";
    readonly reference: {
        readonly domain: "storyblok.com";
        readonly categories: readonly ["cms"];
        readonly settings: readonly [{
            readonly id: "region";
            readonly label: "Storyblok space region";
            readonly default: "eu";
            readonly choices: readonly [{
                readonly value: "eu";
                readonly label: "European Union";
                readonly hosts: {
                    readonly api: "mapi.storyblok.com";
                };
            }, {
                readonly value: "us";
                readonly label: "United States";
                readonly hosts: {
                    readonly api: "api-us.storyblok.com";
                };
            }, {
                readonly value: "ca";
                readonly label: "Canada";
                readonly hosts: {
                    readonly api: "api-ca.storyblok.com";
                };
            }, {
                readonly value: "ap";
                readonly label: "Australia";
                readonly hosts: {
                    readonly api: "api-ap.storyblok.com";
                };
            }, {
                readonly value: "cn";
                readonly label: "China";
                readonly hosts: {
                    readonly api: "app.storyblokchina.cn";
                };
            }];
        }, {
            readonly id: "space_id";
            readonly label: "Space ID";
            readonly placeholder: "288868932106293";
            readonly pattern: "^[1-9][0-9]{0,19}$";
            readonly help: "Copy the numeric ID of the Storyblok space in the selected region.";
        }];
        readonly credentials: {
            readonly personal_token: {
                readonly type: "secret";
                readonly label: "Storyblok personal access token";
                readonly permissions: "Acts on the spaces the user can access. Changes available to the token depend on the user's role.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Personal access token";
                    readonly secret: true;
                    readonly help: "Use a personal Management API token from your account settings.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://www.storyblok.com/docs/api/management/spaces/retrieve-a-single-space";
                readonly base_url: "https://{region.api}/v1";
                readonly headers: {
                    readonly Accept: "application/json";
                };
                readonly accepts: readonly [{
                    readonly credential: "personal_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "{token}";
                    };
                }];
                readonly check: {
                    readonly examples: readonly [{
                        readonly credential: "personal_token";
                        readonly settings: {
                            readonly region: "ca";
                            readonly space_id: "1234";
                        };
                        readonly credential_values: {
                            readonly token: "fixture";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://api-ca.storyblok.com/v1/spaces/1234";
                        };
                        readonly auth_headers: {
                            readonly Authorization: "fixture";
                        };
                        readonly response: {
                            readonly body: {
                                readonly space: {
                                    readonly id: 1234;
                                };
                            };
                            readonly account: "1234";
                        };
                    }];
                    readonly request: "GET /spaces/{space_id}";
                    readonly account: "{space.id}";
                };
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://www.storyblok.com/docs/api/management", "https://www.storyblok.com/docs/api/management/spaces/retrieve-a-single-space", "https://www.storyblok.com/docs/concepts/access-tokens"];
            };
            readonly events: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://www.storyblok.com/docs/concepts/webhooks", "https://www.storyblok.com/docs/api/management/webhooks/add-a-webhook", "https://www.storyblok.com/docs/api/management/webhooks"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.storyblok_owner_space_receipt";
            readonly detail: "Confirm the selected space with an authorized token in its own region. The credential check returns the space identifier only.";
        }, {
            readonly surface: "events";
            readonly needs: "events.storyblok_delivery_identity";
            readonly detail: "Paid webhook plans support signing. Establish a stable delivery identity, exact signed bytes, and an owner-authorized create and remove lifecycle.";
        }];
    };
};
export default _default;
