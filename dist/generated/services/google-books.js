export default {
    "format": 1,
    "id": "google-books",
    "name": "Google Books",
    "reference": {
        "domain": "books.google.com",
        "categories": [
            "documents"
        ],
        "credentials": {
            "google_oauth": {
                "type": "oauth",
                "label": "Sign in with your Google OAuth client",
                "permissions": "Google publishes a single Books OAuth scope that can manage the user's books. The credential check reads one shelf's metadata. The named action requests public bibliographic fields for one volume.",
                "authorization_url": "https://accounts.google.com/o/oauth2/v2/auth",
                "token_url": "https://oauth2.googleapis.com/token",
                "client_auth": "client_secret_post",
                "authorization_params": {
                    "access_type": "offline"
                },
                "scopes": [
                    "https://www.googleapis.com/auth/books"
                ],
                "client": {
                    "setup": [
                        "Enable the Books API and create a web OAuth client in Google Cloud.",
                        "Register this callback in the OAuth client redirect URIs: {redirect_url}"
                    ]
                }
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://www.googleapis.com/books/v1",
                "url": "https://developers.google.com/books/docs/v1/using",
                "accepts": [
                    {
                        "credential": "google_oauth",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /mylibrary/bookshelves/0",
                    "expect": {
                        "kind": "books#bookshelf",
                        "id": 0
                    }
                },
                "actions": [
                    {
                        "name": "get_volume",
                        "request": "GET /volumes/{volume_id}?fields=kind,id,volumeInfo(title,subtitle,authors,publisher,publishedDate,infoLink)",
                        "summary": "Read one Google Books volume's public bibliographic metadata without personalization fields.",
                        "input": {
                            "volume_id": {
                                "type": "string",
                                "required": true,
                                "description": "Google Books volume identifier."
                            }
                        }
                    }
                ]
            }
        },
        "sources": {
            "oauth": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.google.com/identity/protocols/oauth2/web-server",
                    "https://developers.google.com/books/docs/v1/using",
                    "https://books.googleapis.com/$discovery/rest?version=v1"
                ],
                "quote": "Manage your books"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.google.com/books/docs/v1/reference/volumes",
                    "https://developers.google.com/books/docs/v1/performance",
                    "https://developers.google.com/books/docs/v1/reference/volumes/get",
                    "https://developers.google.com/books/docs/v1/reference/mylibrary/bookshelves/get",
                    "https://developers.google.com/books/docs/v1/reference/bookshelves",
                    "https://developers.google.com/books/docs/v1/getting_started"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.google_books_owner_oauth",
                "detail": "The check addresses the current user's predefined Favorites shelf (ID 0) and carries no account identity. Credential-free access to that route returned 401. Owner OAuth consent and a real authorized read remain unverified."
            },
            {
                "surface": "api",
                "needs": "api.google_books_public_key_and_discovery",
                "detail": "The public volumes API also documents application identification using a key query parameter. The catalog uses OAuth bearer placement and exposes no query key. The first-party REST Discovery document contains writes and is not a scope-limited OpenAPI tool set."
            },
            {
                "surface": "mcp",
                "needs": "mcp.google_books_first_party_endpoint",
                "detail": "Google publishes REST and Books Embedded Viewer documentation. A first-party Google Books MCP endpoint remains unverified."
            },
            {
                "surface": "events",
                "needs": "events.google_books_delivery",
                "detail": "The Books API reference describes public volumes and private library resources. A first-party Google Books change notification or webhook subscription is unverified."
            }
        ]
    }
};
