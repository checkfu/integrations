export default {
    "format": 1,
    "id": "google-bigquery",
    "name": "Google BigQuery",
    "reference": {
        "domain": "cloud.google.com",
        "categories": [
            "analytics",
            "databases"
        ],
        "settings": [
            {
                "id": "project_id",
                "label": "Google Cloud project ID"
            },
            {
                "id": "dataset_id",
                "label": "BigQuery dataset ID"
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
                    "https://www.googleapis.com/auth/bigquery.readonly"
                ],
                "permissions": "The check requires permission to read metadata for the configured dataset. The credential follows the caller's BigQuery role.",
                "client": {
                    "setup": [
                        "Enable BigQuery API and create a web OAuth client.",
                        "Register this callback in the client's redirect URIs: {redirect_url}"
                    ]
                }
            }
        },
        "surfaces": {
            "api": {
                "type": "discovery",
                "description": "https://bigquery.googleapis.com/$discovery/rest?version=v2",
                "base_url": "https://bigquery.googleapis.com/bigquery/v2",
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
                    "request": "GET /projects/{project_id}/datasets/{dataset_id}?datasetView=METADATA&fields=kind,datasetReference",
                    "expect": {
                        "kind": "bigquery#dataset"
                    },
                    "response_fields": [
                        "datasetReference.projectId",
                        "datasetReference.datasetId"
                    ]
                },
                "actions": [
                    {
                        "name": "list_datasets",
                        "request": "GET /projects/{project_id}/datasets?maxResults=25",
                        "summary": "List up to twenty-five datasets visible to the signed-in caller in the selected project."
                    }
                ]
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.google.com/identity/protocols/oauth2/web-server#callinganapi"
                ],
                "quote": "Authorization: Bearer access_token"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.cloud.google.com/bigquery/docs/reference/rest/v2/datasets/get#iam-permissions",
                    "https://docs.cloud.google.com/bigquery/docs/reference/rest/v2/datasets/list",
                    "https://bigquery.googleapis.com/$discovery/rest?version=v2"
                ],
                "quote": "Requires the bigquery.datasets.get permission on the dataset."
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.cloud.google.com/bigquery/docs/use-bigquery-mcp",
                    "https://docs.cloud.google.com/mcp/set-up-authentication-mcp-servers"
                ]
            }
        },
        "gaps": [
            {
                "surface": "mcp",
                "needs": "mcp.stateless_client",
                "detail": "BigQuery documents a remote MCP server with separate OAuth and IAM requirements. Qualify the stateless protocol and write-capable tools before enabling it."
            }
        ]
    }
};
