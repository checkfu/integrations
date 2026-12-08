declare const _default: {
    readonly format: 1;
    readonly id: "deepgram";
    readonly name: "Deepgram";
    readonly reference: {
        readonly domain: "deepgram.com";
        readonly categories: readonly ["communications"];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Deepgram API key";
                readonly permissions: "The API key carries its configured project and role permissions. This action reads the visible project list.";
                readonly fields: readonly [{
                    readonly id: "key";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "Create an API key in the Deepgram Console with permission to list the relevant projects.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://developers.deepgram.com/reference/manage/projects/list";
                readonly base_url: "https://api.deepgram.com/v1";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Token {key}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /projects";
                    readonly response_fields: readonly ["projects"];
                };
                readonly actions: readonly [{
                    readonly name: "list_projects";
                    readonly request: "GET /projects";
                    readonly summary: "List the projects visible to the Deepgram API key.";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.deepgram.com/guides/fundamentals/authenticating", "https://developers.deepgram.com/reference/manage/projects/list"];
                readonly quote: "Token <apiKey>";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.deepgram.com/reference/manage/projects/list"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.deepgram_owner_read_receipt";
            readonly detail: "An authorized account key and a positive live read receipt remain pending.";
        }];
    };
};
export default _default;
