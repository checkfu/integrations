export default {
    "format": 1,
    "id": "wikipedia",
    "name": "Wikipedia",
    "reference": {
        "domain": "wikipedia.org",
        "categories": [
            "documentation"
        ],
        "credentials": {},
        "settings": [
            {
                "id": "client_name",
                "label": "Wikimedia client name",
                "placeholder": "MetadataReader",
                "pattern": "^[A-Za-z][A-Za-z0-9._-]{1,47}$",
                "help": "Enter a name that identifies the application making requests."
            },
            {
                "id": "contact_url",
                "label": "Wikimedia operator contact URL",
                "placeholder": "https://example.com/contact",
                "pattern": "^https://[a-zA-Z0-9][a-zA-Z0-9.-]{0,252}(?:/[a-zA-Z0-9./_~%+-]{0,160})?$",
                "help": "Give a public HTTPS page where Wikimedia can contact the client operator."
            }
        ],
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://en.wikipedia.org/w/rest.php/v1",
                "headers": {
                    "Accept": "application/json",
                    "User-Agent": "{client_name}/1.0 ({contact_url})"
                },
                "actions": [
                    {
                        "name": "read_page_metadata",
                        "request": "GET /page/{title}/bare",
                        "summary": "Read one public English Wikipedia page's title, latest revision, license, and HTML link. The response contains metadata without the article text.",
                        "input": {
                            "title": {
                                "type": "string",
                                "in": "path",
                                "required": true,
                                "description": "Enter the normalized Wikipedia page title without a slash."
                            }
                        },
                        "response_media_type": "application/json"
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://www.mediawiki.org/wiki/API:REST_API/Reference#Get_page",
                    "https://en.wikipedia.org/w/rest.php/v1/page/Jupiter/bare"
                ],
                "quote": "/page/{title}/bare"
            },
            "client_identification": {
                "read": "2026-12-07",
                "from": [
                    "https://foundation.wikimedia.org/wiki/Policy:Wikimedia_Foundation_User-Agent_Policy"
                ],
                "quote": "Scripts should use an informative User-Agent string with contact information"
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://www.mediawiki.org/wiki/API:Recent_changes_stream",
                    "https://www.mediawiki.org/wiki/Wikimedia_APIs"
                ],
                "quote": "https://stream.wikimedia.org/v2/stream/recentchange"
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.wikipedia_guided_action",
                "detail": "The public named read has no credential and returned HTTP 200 for Science using an identifying User-Agent. The generated OpenAPI action does not project custom request headers. The route is fixed to English Wikipedia and does not follow redirects for title normalization or links in returned metadata. Encoded slash subpages, private reads, edits and Wikimedia Enterprise are separate."
            },
            {
                "surface": "events",
                "needs": "events.wikipedia_recent_changes_stream",
                "detail": "Wikimedia's recent-changes stream uses Server-Sent Events and delivers a cross-project feed. This requires a persistent consumer and scoped routing before it can act as a Wikipedia trigger."
            }
        ]
    }
};
