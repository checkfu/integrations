declare const _default: {
    readonly format: 1;
    readonly id: "google-bigquery";
    readonly name: "Google BigQuery";
    readonly reference: {
        readonly domain: "cloud.google.com";
        readonly categories: readonly ["analytics", "databases"];
        readonly settings: readonly [{
            readonly id: "project_id";
            readonly label: "Google Cloud project ID";
        }, {
            readonly id: "dataset_id";
            readonly label: "BigQuery dataset ID";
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
                readonly scopes: readonly ["https://www.googleapis.com/auth/bigquery.readonly"];
                readonly permissions: "The check requires permission to read metadata for the configured dataset. The credential follows the caller's BigQuery role.";
                readonly client: {
                    readonly setup: readonly ["Enable BigQuery API and create a web OAuth client.", "Register this callback in the client's redirect URIs: {redirect_url}"];
                };
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "discovery";
                readonly description: "https://bigquery.googleapis.com/$discovery/rest?version=v2";
                readonly base_url: "https://bigquery.googleapis.com/bigquery/v2";
                readonly accepts: readonly [{
                    readonly credential: "google_oauth";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /projects/{project_id}/datasets/{dataset_id}?datasetView=METADATA&fields=kind,datasetReference";
                    readonly expect: {
                        readonly kind: "bigquery#dataset";
                    };
                    readonly response_fields: readonly ["datasetReference.projectId", "datasetReference.datasetId"];
                };
                readonly actions: readonly [{
                    readonly name: "list_datasets";
                    readonly request: "GET /projects/{project_id}/datasets?maxResults=25";
                    readonly summary: "List up to twenty-five datasets visible to the signed-in caller in the selected project.";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.google.com/identity/protocols/oauth2/web-server#callinganapi"];
                readonly quote: "Authorization: Bearer access_token";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.cloud.google.com/bigquery/docs/reference/rest/v2/datasets/get#iam-permissions", "https://docs.cloud.google.com/bigquery/docs/reference/rest/v2/datasets/list", "https://bigquery.googleapis.com/$discovery/rest?version=v2"];
                readonly quote: "Requires the bigquery.datasets.get permission on the dataset.";
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.cloud.google.com/bigquery/docs/use-bigquery-mcp", "https://docs.cloud.google.com/mcp/set-up-authentication-mcp-servers"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "mcp";
            readonly needs: "mcp.stateless_client";
            readonly detail: "BigQuery documents a remote MCP server with separate OAuth and IAM requirements. Qualify the stateless protocol and write-capable tools before enabling it.";
        }];
    };
};
export default _default;
