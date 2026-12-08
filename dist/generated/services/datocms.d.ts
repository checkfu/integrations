declare const _default: {
    readonly format: 1;
    readonly id: "datocms";
    readonly name: "DatoCMS";
    readonly reference: {
        readonly domain: "datocms.com";
        readonly categories: readonly ["cms"];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "DatoCMS Content Management API token";
                readonly permissions: "Use a project token that can read the site's Content Management API details.";
                readonly fields: readonly [{
                    readonly id: "key";
                    readonly label: "Content Management API token";
                    readonly secret: true;
                    readonly help: "Use a project API token with Content Management API access.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://www.datocms.com/docs/content-management-api/resources/site/self?language=http";
                readonly base_url: "https://site-api.datocms.com";
                readonly headers: {
                    readonly Accept: "application/json";
                    readonly "X-Api-Version": "3";
                };
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {key}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /site?fields%5Bsite%5D=name";
                    readonly response_fields: readonly ["data.id", "data.attributes.name"];
                };
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://www.datocms.com/docs/content-management-api", "https://www.datocms.com/docs/content-management-api/resources/site/self?language=http"];
                readonly quote: "X-Api-Version: 3";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://www.datocms.com/docs/content-management-api/resources/site/self?language=http"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.datocms_owner_read_receipt";
            readonly detail: "Confirm an owner-issued token returns the site's name using the sparse fieldset. The documented full representation can include unrelated configuration fields.";
        }];
    };
};
export default _default;
