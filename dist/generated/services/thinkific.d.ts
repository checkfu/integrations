declare const _default: {
    readonly format: 1;
    readonly id: "thinkific";
    readonly name: "Thinkific";
    readonly reference: {
        readonly domain: "thinkific.com";
        readonly categories: readonly ["cms", "commerce"];
        readonly settings: readonly [{
            readonly id: "subdomain";
            readonly label: "Thinkific school subdomain";
            readonly placeholder: "example-school";
            readonly pattern: "^[a-z0-9][a-z0-9-]{0,62}$";
            readonly help: "Enter the school subdomain shown in the Thinkific API settings.";
        }];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Thinkific school API key";
                readonly permissions: "Uses the privileges of a school API key on the selected Thinkific site.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "School API key";
                    readonly secret: true;
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://developers.thinkific.com/api/api-documentation/";
                readonly base_url: "https://api.thinkific.com/api/public/v1";
                readonly headers: {
                    readonly Accept: "application/json";
                    readonly "X-Auth-Subdomain": "{subdomain}";
                };
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "X-Auth-API-Key";
                        readonly value: "{token}";
                    };
                }];
                readonly check: {
                    readonly examples: readonly [{
                        readonly credential: "api_key";
                        readonly settings: {
                            readonly subdomain: "example-school";
                        };
                        readonly credential_values: {
                            readonly token: "fixture";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://api.thinkific.com/api/public/v1/courses?limit=1";
                            readonly headers: {
                                readonly "X-Auth-Subdomain": "example-school";
                            };
                        };
                        readonly auth_headers: {
                            readonly "X-Auth-API-Key": "fixture";
                        };
                        readonly response: {
                            readonly body: {
                                readonly items: readonly [];
                                readonly meta: {
                                    readonly pagination: {
                                        readonly current_page: 1;
                                    };
                                };
                            };
                            readonly account: null;
                        };
                        readonly action: "list_first_course";
                    }];
                    readonly request: "GET /courses?limit=1";
                    readonly response_fields: readonly ["items", "meta"];
                };
                readonly actions: readonly [{
                    readonly name: "list_first_course";
                    readonly request: "GET /courses?limit=1";
                    readonly response_media_type: "application/json";
                    readonly summary: "Read metadata for up to one course in the selected school.";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developers.thinkific.com/api/api-documentation/", "https://support.thinkific.dev/hc/en-us/articles/4422657425431-Authorization-using-API-Key", "https://support.thinkific.dev/hc/en-us/articles/4422657182743-REST-API-Response-Format"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.thinkific_owner_course_receipt";
            readonly detail: "Verify course metadata with the selected school's authorized API key.";
        }];
    };
};
export default _default;
