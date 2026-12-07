declare const _default: {
    readonly format: 1;
    readonly id: "wikipedia";
    readonly name: "Wikipedia";
    readonly reference: {
        readonly domain: "wikipedia.org";
        readonly categories: readonly ["documentation"];
        readonly credentials: {};
        readonly settings: readonly [{
            readonly id: "client_name";
            readonly label: "Wikimedia client name";
            readonly placeholder: "MetadataReader";
            readonly pattern: "^[A-Za-z][A-Za-z0-9._-]{1,47}$";
            readonly help: "Enter a name that identifies the application making requests.";
        }, {
            readonly id: "contact_url";
            readonly label: "Wikimedia operator contact URL";
            readonly placeholder: "https://example.com/contact";
            readonly pattern: "^https://[a-zA-Z0-9][a-zA-Z0-9.-]{0,252}(?:/[a-zA-Z0-9./_~%+-]{0,160})?$";
            readonly help: "Give a public HTTPS page where Wikimedia can contact the client operator.";
        }];
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://en.wikipedia.org/w/rest.php/v1";
                readonly headers: {
                    readonly Accept: "application/json";
                    readonly "User-Agent": "{client_name}/1.0 ({contact_url})";
                };
                readonly actions: readonly [{
                    readonly name: "read_page_metadata";
                    readonly request: "GET /page/{title}/bare";
                    readonly summary: "Read one public English Wikipedia page's title, latest revision, license, and HTML link. The response contains metadata without the article text.";
                    readonly input: {
                        readonly title: {
                            readonly type: "string";
                            readonly in: "path";
                            readonly required: true;
                            readonly description: "Enter the normalized Wikipedia page title without a slash.";
                        };
                    };
                    readonly response_media_type: "application/json";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://www.mediawiki.org/wiki/API:REST_API/Reference#Get_page", "https://en.wikipedia.org/w/rest.php/v1/page/Jupiter/bare"];
                readonly quote: "/page/{title}/bare";
            };
            readonly client_identification: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://foundation.wikimedia.org/wiki/Policy:Wikimedia_Foundation_User-Agent_Policy"];
                readonly quote: "Scripts should use an informative User-Agent string with contact information";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://www.mediawiki.org/wiki/API:Recent_changes_stream", "https://www.mediawiki.org/wiki/Wikimedia_APIs"];
                readonly quote: "https://stream.wikimedia.org/v2/stream/recentchange";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.wikipedia_guided_action";
            readonly detail: "The public named read has no credential and returned HTTP 200 for Science using an identifying User-Agent. The generated OpenAPI action does not project custom request headers. The route is fixed to English Wikipedia and does not follow redirects for title normalization or links in returned metadata. Encoded slash subpages, private reads, edits and Wikimedia Enterprise are separate.";
        }, {
            readonly surface: "events";
            readonly needs: "events.wikipedia_recent_changes_stream";
            readonly detail: "Wikimedia's recent-changes stream uses Server-Sent Events and delivers a cross-project feed. This requires a persistent consumer and scoped routing before it can act as a Wikipedia trigger.";
        }];
    };
};
export default _default;
