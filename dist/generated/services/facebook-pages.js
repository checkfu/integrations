export default {
    "format": 1,
    "id": "facebook-pages",
    "name": "Facebook Pages",
    "reference": {
        "domain": "facebook.com",
        "categories": [
            "social"
        ],
        "settings": [
            {
                "id": "page_id",
                "label": "Facebook Page ID",
                "placeholder": "123456789",
                "pattern": "^[1-9][0-9]{0,28}$",
                "help": "In Graph API Explorer, obtain a Page access token and use the Page ID returned for that Page."
            }
        ],
        "credentials": {
            "page_token": {
                "type": "secret",
                "label": "Facebook Page access token",
                "permissions": "The Feed endpoint requires pages_read_engagement and pages_read_user_content. Meta lists pages_show_list as a dependency when granting pages_read_user_content. The person obtaining the token needs the CREATE_CONTENT, MANAGE, or MODERATE task on the Page.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Page access token",
                        "secret": true,
                        "help": "In Graph API Explorer choose your app and Page, grant pages_show_list along with pages_read_engagement and pages_read_user_content, then generate a Page access token for the selected Page."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://graph.facebook.com/v27.0",
                "accepts": [
                    {
                        "credential": "page_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /{page_id}/feed?fields=id&limit=1",
                    "response_fields": [
                        "data"
                    ]
                },
                "actions": [
                    {
                        "name": "list_one_feed_post",
                        "request": "GET /{page_id}/feed?fields=id,created_time&limit=1",
                        "summary": "Read the ID and creation time of at most one post visible to the Page token."
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.facebook.com/docs/insights/get-started",
                    "https://developers.facebook.com/documentation/development/permissions",
                    "https://developers.facebook.com/docs/workplace/reference/account-management-api/graph-api"
                ],
                "quote": "Authorization: Bearer {your access token}"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.facebook.com/docs/graph-api/reference/page/",
                    "https://developers.facebook.com/docs/graph-api/reference/page/feed/",
                    "https://developers.facebook.com/docs/graph-api/guides/field-expansion",
                    "https://developers.facebook.com/docs/graph-api/guides/secure-requests"
                ]
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.facebook.com/docs/graph-api/webhooks/getting-started/webhooks-for-pages/",
                    "https://developers.facebook.com/docs/graph-api/webhooks/getting-started"
                ],
                "quote": "include the signature in the request's X-Hub-Signature-256 header, preceded with sha256=."
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.facebook.com/docs/",
                    "https://secure.facebook.com/business/tools/ads-mcp-server"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.meta_appsecret_proof",
                "detail": "Meta can require appsecret_proof for server calls. The catalog request uses a Page bearer token and still needs a host credential mode for the additional proof when required by the app."
            },
            {
                "surface": "api",
                "needs": "api.vendor_openapi",
                "detail": "Meta publishes an interactive Graph API reference. A first-party OpenAPI document for these Page reads remains unverified."
            },
            {
                "surface": "events",
                "needs": "events.facebook_page_setup",
                "detail": "Page deliveries use the app's signed Webhooks product, which requires callback verification and separate installation of the app on the Page before feed notifications arrive. Meta documents pages_manage_metadata and pages_show_list for the feed webhook setup."
            },
            {
                "surface": "mcp",
                "needs": "mcp.facebook_pages_endpoint",
                "detail": "Meta documents an official MCP for ad accounts. A first-party MCP endpoint for organic Page feed reads remains unverified."
            }
        ]
    }
};
