export default {
    "format": 1,
    "id": "google-cloud-storage",
    "name": "Google Cloud Storage",
    "reference": {
        "domain": "cloud.google.com",
        "categories": [
            "storage"
        ],
        "settings": [
            {
                "id": "bucket",
                "label": "Cloud Storage bucket name",
                "pattern": "^(?=[a-z0-9])(?=.{3,222}$)(?:[a-z0-9_-]{1,63}\\.)*[a-z0-9_-]{0,62}[a-z0-9]$",
                "help": "Enter the bucket name shown in the Cloud Storage console, without gs:// or an object path."
            }
        ],
        "credentials": {
            "google_oauth": {
                "type": "oauth",
                "label": "Sign in with your Google OAuth client",
                "authorization_url": "https://accounts.google.com/o/oauth2/v2/auth",
                "token_url": "https://oauth2.googleapis.com/token",
                "client_auth": "client_secret_post",
                "authorization_params": {
                    "access_type": "offline"
                },
                "scopes": [
                    "https://www.googleapis.com/auth/devstorage.read_only"
                ],
                "permissions": "Use an identity with storage.buckets.get on the selected bucket, such as the bucket-level Storage Bucket Viewer role (roles/storage.bucketViewer, Beta). The OAuth scope limits the access token to reads, and Cloud IAM grants the underlying bucket access.",
                "client": {
                    "setup": [
                        "Enable Cloud Storage API and create a web OAuth client in Google Cloud.",
                        "Register this callback in the OAuth client redirect URIs: {redirect_url}"
                    ]
                }
            },
            "mcp_login": {
                "type": "oauth_discovered",
                "label": "Sign in to Cloud Storage MCP",
                "discover": "https://storage.googleapis.com/storage/mcp",
                "registration": "preregistered",
                "permissions": "Requires the Cloud Storage API, roles/mcp.toolUser in the Google Cloud project, and the permissions for the chosen operation. Review the consent scope and use an identity with only the intended operation permissions.",
                "client": {
                    "setup": [
                        "Create a Google OAuth client for the MCP host.",
                        "Register the MCP host callback in that client: {redirect_url}"
                    ]
                }
            }
        },
        "surfaces": {
            "api": {
                "type": "actions",
                "base_url": "https://storage.googleapis.com/storage/v1",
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
                    "request": "GET /b/{bucket}?projection=noAcl&fields=kind,name,location,storageClass",
                    "require_anonymous_denial": true,
                    "response_type": "object",
                    "expect": {
                        "kind": "storage#bucket"
                    },
                    "response_fields": [
                        "location",
                        "storageClass"
                    ],
                    "account": "{name}",
                    "examples": [
                        {
                            "credential": "google_oauth",
                            "settings": {
                                "bucket": "owner-example-private-bucket"
                            },
                            "credential_values": {
                                "token": "fixture-token"
                            },
                            "setup_credentials": [],
                            "request": {
                                "method": "GET",
                                "url": "https://storage.googleapis.com/storage/v1/b/owner-example-private-bucket?projection=noAcl&fields=kind%2Cname%2Clocation%2CstorageClass"
                            },
                            "auth_headers": {
                                "Authorization": "Bearer fixture-token"
                            },
                            "response": {
                                "body": {
                                    "kind": "storage#bucket",
                                    "name": "owner-example-private-bucket",
                                    "location": "US",
                                    "storageClass": "STANDARD"
                                },
                                "account": "owner-example-private-bucket"
                            },
                            "refused_responses": [
                                {
                                    "kind": "storage#object",
                                    "name": "owner-example-private-bucket",
                                    "location": "US",
                                    "storageClass": "STANDARD"
                                }
                            ],
                            "action": "get_bucket_metadata"
                        }
                    ]
                },
                "actions": [
                    {
                        "name": "get_bucket_metadata",
                        "request": "GET /b/{bucket}?projection=noAcl&fields=kind,name,location,storageClass",
                        "summary": "Read the configured bucket's name, location, and default storage class."
                    }
                ]
            },
            "mcp": {
                "url": "https://storage.googleapis.com/storage/mcp",
                "registration": "preregistered",
                "accepts": [
                    {
                        "credential": "mcp_login"
                    }
                ]
            }
        },
        "sources": {
            "oauth": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.google.com/identity/protocols/oauth2/web-server"
                ],
                "quote": "Authorization: Bearer access_token"
            },
            "scope": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.cloud.google.com/storage/docs/oauth-scopes"
                ],
                "quote": "Only allows access to read data, including listing buckets."
            },
            "api": {
                "read": "2026-12-10",
                "from": [
                    "https://docs.cloud.google.com/storage/docs/json_api/v1/buckets/get",
                    "https://docs.cloud.google.com/storage/docs/json_api/v1/buckets",
                    "https://docs.cloud.google.com/storage/docs/json_api/v1/status-codes",
                    "https://docs.cloud.google.com/storage/docs/getting-bucket-metadata",
                    "https://docs.cloud.google.com/storage/docs/buckets",
                    "https://docs.cloud.google.com/storage/docs/access-control/iam-roles"
                ],
                "quote": "The authenticated user must have the storage.buckets.get IAM permission to use this method."
            },
            "public_access": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.cloud.google.com/storage/docs/access-public-data",
                    "https://docs.cloud.google.com/storage/docs/json_api/v1/buckets/testIamPermissions"
                ]
            },
            "discovery": {
                "read": "2026-12-07",
                "from": [
                    "https://storage.googleapis.com/$discovery/rest?version=v1",
                    "https://docs.cloud.google.com/docs/discovery/apis",
                    "https://docs.cloud.google.com/storage/docs/requester-pays"
                ]
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.cloud.google.com/storage/docs/use-cloud-storage-mcp",
                    "https://docs.cloud.google.com/storage/docs/reference/mcp",
                    "https://docs.cloud.google.com/mcp/authenticate-mcp",
                    "https://storage.googleapis.com/.well-known/oauth-protected-resource/storage/mcp",
                    "https://accounts.google.com/.well-known/oauth-authorization-server"
                ],
                "quote": "Google and Google Cloud remote MCP servers don't support Dynamic Client Registration or OAuth Client ID Metadata Documents."
            },
            "cli": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.cloud.google.com/sdk/gcloud/reference/storage/buckets/describe",
                    "https://docs.cloud.google.com/sdk/use-gcloud-mcp"
                ]
            },
            "signed_urls": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.cloud.google.com/storage/docs/access-control/signed-urls"
                ],
                "quote": "Signed URLs can only be used to access resources in Cloud Storage through XML API endpoints."
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.cloud.google.com/storage/docs/reporting-changes",
                    "https://docs.cloud.google.com/storage/docs/pubsub-notifications",
                    "https://docs.cloud.google.com/storage/docs/json_api/v1/notifications/insert",
                    "https://docs.cloud.google.com/pubsub/docs/authenticate-push-subscriptions",
                    "https://docs.cloud.google.com/eventarc/standard/docs/run/route-trigger-cloud-storage"
                ],
                "quote": "sends the JWT in the authorization header of the push request."
            },
            "legacy_events": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.cloud.google.com/storage/docs/release-notes"
                ],
                "quote": "Object change notification is deprecated on January 30, 2026."
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.owner_read_receipt",
                "detail": "A live private bucket read remains pending with an owner-authorized OAuth credential. Catalog API key entry supports static secrets. An OAuth host must use its managed credential path for this check."
            },
            {
                "surface": "api",
                "needs": "api.google_storage_document_projection",
                "detail": "Google's REST Discovery document includes writes. The catalog exposes a named bucket read with a fixed field projection. Requester Pays buckets that require a billing project need a separate setup."
            },
            {
                "surface": "api",
                "needs": "api.google_storage_signed_urls",
                "detail": "Signed URLs grant time-limited access to a specific XML API request and use a separate signing flow. The JSON API uses an OAuth bearer token."
            },
            {
                "surface": "mcp",
                "needs": "mcp.google_storage_scope_and_consent",
                "detail": "Public discovery worked over both compatibility initialization and stateless listing. Protected-resource metadata advertises devstorage.read_write. The vendor guide also lists devstorage.read_only, which still needs an authorized tool call to qualify. Google requires a registered OAuth client and project IAM grants."
            },
            {
                "surface": "cli",
                "needs": "cli.google_cloud_sdk_install",
                "detail": "Google documents gcloud storage buckets describe gs://BUCKET as a separately installed Google Cloud CLI command with its own active identity. The Google Cloud CLI remote MCP server is a separate service from the Cloud Storage MCP endpoint."
            },
            {
                "surface": "events",
                "needs": "events.google_storage_routed_delivery",
                "detail": "POST /storage/v1/b/{bucket}/notificationConfigs requires storage.buckets.update and configures a Pub/Sub topic. Authenticated Pub/Sub HTTP push carries a Google-signed identity token with audience and service-account claims. Eventarc direct Cloud Storage triggers such as google.cloud.storage.object.v1.finalized use a managed route and CloudEvents delivery. Both need qualified setup and delivery evidence. The old direct Object Change Notification feature is deprecated."
            }
        ]
    }
};
