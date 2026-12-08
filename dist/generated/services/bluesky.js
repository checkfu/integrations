export default {
    "format": 1,
    "id": "bluesky",
    "name": "Bluesky",
    "reference": {
        "domain": "bsky.app",
        "categories": [
            "social"
        ],
        "credentials": {
            "session_token": {
                "type": "secret",
                "label": "Bluesky hosted session access token",
                "permissions": "The access token inherits permissions of the session established on the Bluesky-hosted account. Catalog requests read the current identity and public repository metadata.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Access token",
                        "secret": true,
                        "help": "Use accessJwt from a session established with the Bluesky-hosted PDS. Replace it when the session expires."
                    }
                ]
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "url": "https://endpoints.bsky.app/",
                "base_url": "https://bsky.social/xrpc",
                "accepts": [
                    {
                        "credential": "session_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "check": {
                    "request": "GET /com.atproto.server.getSession",
                    "account": "{did}",
                    "response_fields": [
                        "handle",
                        "did"
                    ]
                },
                "actions": [
                    {
                        "name": "describe_account_repository",
                        "request": "GET /com.atproto.repo.describeRepo?repo={repo}",
                        "summary": "Read the handle, DID document and record collection identifiers of one accessible repository.",
                        "input": {
                            "repo": {
                                "type": "string",
                                "description": "A public Bluesky handle or AT Protocol DID.",
                                "required": true
                            }
                        }
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.bsky.app/docs/tutorials/creating-a-post",
                    "https://raw.githubusercontent.com/bluesky-social/atproto/main/lexicons/com/atproto/server/createSession.json"
                ]
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://raw.githubusercontent.com/bluesky-social/atproto/main/lexicons/com/atproto/server/getSession.json",
                    "https://raw.githubusercontent.com/bluesky-social/atproto/main/lexicons/com/atproto/repo/describeRepo.json"
                ],
                "quote": "Get information about the current auth session. Requires auth."
            },
            "oauth": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.bsky.app/blog/account-management",
                    "https://atproto.com/specs/oauth"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.bluesky_owner_session_receipt",
                "detail": "The hosted repository endpoint returned metadata for the bsky.app public handle. The session check rejected an anonymous call with AuthMissing, and a live matching access token remains unverified."
            },
            {
                "surface": "sign-in",
                "needs": "oauth.bluesky_pds_discovery_and_dpop",
                "detail": "Interactive AT Protocol OAuth discovers the account's PDS and requires DPoP proof. This definition accepts an existing hosted session token and has no session refresh or independent PDS discovery."
            }
        ]
    }
};
