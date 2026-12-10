declare const _default: {
    readonly format: 1;
    readonly id: "google-cloud-storage";
    readonly name: "Google Cloud Storage";
    readonly reference: {
        readonly domain: "cloud.google.com";
        readonly categories: readonly ["storage"];
        readonly settings: readonly [{
            readonly id: "bucket";
            readonly label: "Cloud Storage bucket name";
            readonly pattern: "^(?=[a-z0-9])(?=.{3,222}$)(?:[a-z0-9_-]{1,63}\\.)*[a-z0-9_-]{0,62}[a-z0-9]$";
            readonly help: "Enter the bucket name shown in the Cloud Storage console, without gs:// or an object path.";
        }];
        readonly credentials: {
            readonly google_oauth: {
                readonly type: "oauth";
                readonly label: "Sign in with your Google OAuth client";
                readonly authorization_url: "https://accounts.google.com/o/oauth2/v2/auth";
                readonly token_url: "https://oauth2.googleapis.com/token";
                readonly client_auth: "client_secret_post";
                readonly authorization_params: {
                    readonly access_type: "offline";
                };
                readonly scopes: readonly ["https://www.googleapis.com/auth/devstorage.read_only"];
                readonly permissions: "Use an identity with storage.buckets.get on the selected bucket, such as the bucket-level Storage Bucket Viewer role (roles/storage.bucketViewer, Beta). The OAuth scope limits the access token to reads, and Cloud IAM grants the underlying bucket access.";
                readonly client: {
                    readonly setup: readonly ["Enable Cloud Storage API and create a web OAuth client in Google Cloud.", "Register this callback in the OAuth client redirect URIs: {redirect_url}"];
                };
            };
            readonly mcp_login: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to Cloud Storage MCP";
                readonly discover: "https://storage.googleapis.com/storage/mcp";
                readonly registration: "preregistered";
                readonly permissions: "Requires the Cloud Storage API, roles/mcp.toolUser in the Google Cloud project, and the permissions for the chosen operation. Review the consent scope and use an identity with only the intended operation permissions.";
                readonly client: {
                    readonly setup: readonly ["Create a Google OAuth client for the MCP host.", "Register the MCP host callback in that client: {redirect_url}"];
                };
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://storage.googleapis.com/storage/v1";
                readonly accepts: readonly [{
                    readonly credential: "google_oauth";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /b/{bucket}?projection=noAcl&fields=kind,name,location,storageClass";
                    readonly require_anonymous_denial: true;
                    readonly response_type: "object";
                    readonly expect: {
                        readonly kind: "storage#bucket";
                    };
                    readonly response_fields: readonly ["location", "storageClass"];
                    readonly account: "{name}";
                    readonly examples: readonly [{
                        readonly credential: "google_oauth";
                        readonly settings: {
                            readonly bucket: "owner-example-private-bucket";
                        };
                        readonly credential_values: {
                            readonly token: "fixture-token";
                        };
                        readonly setup_credentials: readonly [];
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://storage.googleapis.com/storage/v1/b/owner-example-private-bucket?projection=noAcl&fields=kind%2Cname%2Clocation%2CstorageClass";
                        };
                        readonly auth_headers: {
                            readonly Authorization: "Bearer fixture-token";
                        };
                        readonly response: {
                            readonly body: {
                                readonly kind: "storage#bucket";
                                readonly name: "owner-example-private-bucket";
                                readonly location: "US";
                                readonly storageClass: "STANDARD";
                            };
                            readonly account: "owner-example-private-bucket";
                        };
                        readonly refused_responses: readonly [{
                            readonly kind: "storage#object";
                            readonly name: "owner-example-private-bucket";
                            readonly location: "US";
                            readonly storageClass: "STANDARD";
                        }];
                        readonly action: "get_bucket_metadata";
                    }];
                };
                readonly actions: readonly [{
                    readonly name: "get_bucket_metadata";
                    readonly request: "GET /b/{bucket}?projection=noAcl&fields=kind,name,location,storageClass";
                    readonly summary: "Read the configured bucket's name, location, and default storage class.";
                }];
            };
            readonly mcp: {
                readonly url: "https://storage.googleapis.com/storage/mcp";
                readonly registration: "preregistered";
                readonly accepts: readonly [{
                    readonly credential: "mcp_login";
                }];
            };
        };
        readonly sources: {
            readonly oauth: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.google.com/identity/protocols/oauth2/web-server"];
                readonly quote: "Authorization: Bearer access_token";
            };
            readonly scope: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.cloud.google.com/storage/docs/oauth-scopes"];
                readonly quote: "Only allows access to read data, including listing buckets.";
            };
            readonly api: {
                readonly read: "2026-12-10";
                readonly from: readonly ["https://docs.cloud.google.com/storage/docs/json_api/v1/buckets/get", "https://docs.cloud.google.com/storage/docs/json_api/v1/buckets", "https://docs.cloud.google.com/storage/docs/json_api/v1/status-codes", "https://docs.cloud.google.com/storage/docs/getting-bucket-metadata", "https://docs.cloud.google.com/storage/docs/buckets", "https://docs.cloud.google.com/storage/docs/access-control/iam-roles"];
                readonly quote: "The authenticated user must have the storage.buckets.get IAM permission to use this method.";
            };
            readonly public_access: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.cloud.google.com/storage/docs/access-public-data", "https://docs.cloud.google.com/storage/docs/json_api/v1/buckets/testIamPermissions"];
            };
            readonly discovery: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://storage.googleapis.com/$discovery/rest?version=v1", "https://docs.cloud.google.com/docs/discovery/apis", "https://docs.cloud.google.com/storage/docs/requester-pays"];
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.cloud.google.com/storage/docs/use-cloud-storage-mcp", "https://docs.cloud.google.com/storage/docs/reference/mcp", "https://docs.cloud.google.com/mcp/authenticate-mcp", "https://storage.googleapis.com/.well-known/oauth-protected-resource/storage/mcp", "https://accounts.google.com/.well-known/oauth-authorization-server"];
                readonly quote: "Google and Google Cloud remote MCP servers don't support Dynamic Client Registration or OAuth Client ID Metadata Documents.";
            };
            readonly cli: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.cloud.google.com/sdk/gcloud/reference/storage/buckets/describe", "https://docs.cloud.google.com/sdk/use-gcloud-mcp"];
            };
            readonly signed_urls: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.cloud.google.com/storage/docs/access-control/signed-urls"];
                readonly quote: "Signed URLs can only be used to access resources in Cloud Storage through XML API endpoints.";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.cloud.google.com/storage/docs/reporting-changes", "https://docs.cloud.google.com/storage/docs/pubsub-notifications", "https://docs.cloud.google.com/storage/docs/json_api/v1/notifications/insert", "https://docs.cloud.google.com/pubsub/docs/authenticate-push-subscriptions", "https://docs.cloud.google.com/eventarc/standard/docs/run/route-trigger-cloud-storage"];
                readonly quote: "sends the JWT in the authorization header of the push request.";
            };
            readonly legacy_events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.cloud.google.com/storage/docs/release-notes"];
                readonly quote: "Object change notification is deprecated on January 30, 2026.";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.owner_read_receipt";
            readonly detail: "A live private bucket read remains pending with an owner-authorized OAuth credential. Catalog API key entry supports static secrets. An OAuth host must use its managed credential path for this check.";
        }, {
            readonly surface: "api";
            readonly needs: "api.google_storage_document_projection";
            readonly detail: "Google's REST Discovery document includes writes. The catalog exposes a named bucket read with a fixed field projection. Requester Pays buckets that require a billing project need a separate setup.";
        }, {
            readonly surface: "api";
            readonly needs: "api.google_storage_signed_urls";
            readonly detail: "Signed URLs grant time-limited access to a specific XML API request and use a separate signing flow. The JSON API uses an OAuth bearer token.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.google_storage_scope_and_consent";
            readonly detail: "Public discovery worked over both compatibility initialization and stateless listing. Protected-resource metadata advertises devstorage.read_write. The vendor guide also lists devstorage.read_only, which still needs an authorized tool call to qualify. Google requires a registered OAuth client and project IAM grants.";
        }, {
            readonly surface: "cli";
            readonly needs: "cli.google_cloud_sdk_install";
            readonly detail: "Google documents gcloud storage buckets describe gs://BUCKET as a separately installed Google Cloud CLI command with its own active identity. The Google Cloud CLI remote MCP server is a separate service from the Cloud Storage MCP endpoint.";
        }, {
            readonly surface: "events";
            readonly needs: "events.google_storage_routed_delivery";
            readonly detail: "POST /storage/v1/b/{bucket}/notificationConfigs requires storage.buckets.update and configures a Pub/Sub topic. Authenticated Pub/Sub HTTP push carries a Google-signed identity token with audience and service-account claims. Eventarc direct Cloud Storage triggers such as google.cloud.storage.object.v1.finalized use a managed route and CloudEvents delivery. Both need qualified setup and delivery evidence. The old direct Object Change Notification feature is deprecated.";
        }];
    };
};
export default _default;
