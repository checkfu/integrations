declare const _default: {
    readonly format: 1;
    readonly id: "teachable";
    readonly name: "Teachable";
    readonly reference: {
        readonly domain: "teachable.com";
        readonly categories: readonly ["cms", "commerce"];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Teachable school API key";
                readonly permissions: "Uses the key's school permissions. The check and listed action read one course page.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "School API key";
                    readonly secret: true;
                    readonly help: "Use a key issued by the administrator of the intended Teachable school.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://docs.teachable.com/reference/listcourses";
                readonly base_url: "https://developers.teachable.com/v1";
                readonly headers: {
                    readonly Accept: "application/json";
                };
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "apiKey";
                        readonly value: "{token}";
                    };
                }];
                readonly check: {
                    readonly examples: readonly [{
                        readonly credential: "api_key";
                        readonly credential_values: {
                            readonly token: "fixture";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://developers.teachable.com/v1/courses?per=1";
                        };
                        readonly auth_headers: {
                            readonly apiKey: "fixture";
                        };
                        readonly response: {
                            readonly body: {
                                readonly courses: readonly [];
                                readonly meta: {
                                    readonly total: 0;
                                };
                            };
                            readonly account: null;
                        };
                        readonly action: "list_first_course";
                    }];
                    readonly request: "GET /courses?per=1";
                    readonly response_fields: readonly ["courses", "meta"];
                };
                readonly actions: readonly [{
                    readonly name: "list_first_course";
                    readonly request: "GET /courses?per=1";
                    readonly response_media_type: "application/json";
                    readonly summary: "Read metadata for up to one course in the school.";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://docs.teachable.com/reference/listcourses.md", "https://docs.teachable.com/docs/quickstart-guide.md"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.teachable_owner_course_receipt";
            readonly detail: "Verify the bounded course response using an owner-authorized school API key.";
        }];
    };
};
export default _default;
