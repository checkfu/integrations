export const polling = {
    "airtable": {
        "polls": [
            {
                "id": "webhook_payloads",
                "summary": "Read the ordered payloads for an existing Airtable webhook. Reading extends an active webhook.",
                "credential": "token",
                "request": "GET /v0/bases/{baseId}/webhooks/{webhookId}/payloads",
                "inputs": [
                    {
                        "id": "baseId",
                        "label": "Base ID",
                        "pattern": "^app[A-Za-z0-9]{14}$"
                    },
                    {
                        "id": "webhookId",
                        "label": "Webhook ID",
                        "pattern": "^ach[A-Za-z0-9]{14}$"
                    }
                ],
                "query": {
                    "limit": 10
                },
                "page_size_parameter": "limit",
                "items": "payloads",
                "item_id": "baseTransactionNumber",
                "occurred_at": {
                    "unit": "iso",
                    "value": "timestamp"
                },
                "cursor": {
                    "kind": "sequence",
                    "parameter": "cursor",
                    "initial": 1,
                    "next_field": "cursor",
                    "more_field": "mightHaveMore"
                },
                "examples": [
                    {
                        "source": "https://airtable.com/developers/web/api/list-webhook-payloads",
                        "host": "api.airtable.com",
                        "start": "2022-02-02T00:00:00Z",
                        "inputs": {
                            "baseId": "app00000000000000",
                            "webhookId": "ach00000000000000"
                        },
                        "body": {
                            "cursor": 5,
                            "mightHaveMore": false,
                            "payloads": [
                                {
                                    "actionMetadata": {
                                        "source": "client",
                                        "sourceMetadata": {
                                            "user": {
                                                "email": "foo@bar.com",
                                                "id": "usr00000000000000",
                                                "permissionLevel": "create"
                                            }
                                        }
                                    },
                                    "baseTransactionNumber": 4,
                                    "payloadFormat": "v0",
                                    "timestamp": "2022-02-01T21:25:05.663Z"
                                }
                            ]
                        }
                    }
                ]
            }
        ],
        "settings": []
    },
    "azure-devops": {
        "polls": [
            {
                "id": "work_item_revisions",
                "summary": "Read new work item revisions in one Azure DevOps project. The request includes the changed time, work item type and state.",
                "credential": "personal_access_token",
                "request": "GET /{project}/_apis/wit/reporting/workItemRevisions",
                "inputs": [
                    {
                        "id": "project",
                        "label": "Project name or ID",
                        "help": "The project name or UUID from Azure DevOps. The personal access token also needs Work Items read.",
                        "pattern": "^[A-Za-z0-9][A-Za-z0-9_. -]{0,63}$"
                    }
                ],
                "query": {
                    "api-version": "7.1",
                    "fields": "System.ChangedDate,System.WorkItemType,System.State",
                    "$maxPageSize": 25
                },
                "page_size_parameter": "$maxPageSize",
                "items": "values",
                "item_id": "id",
                "occurred_at": {
                    "unit": "iso",
                    "value": [
                        "fields",
                        "System.ChangedDate"
                    ]
                },
                "cursor": {
                    "kind": "opaque",
                    "initial_parameter": "startDateTime",
                    "initial_unit": "iso",
                    "parameter": "continuationToken",
                    "token_link_field": "nextLink",
                    "end_field": "isLastBatch"
                },
                "examples": [
                    {
                        "source": "https://learn.microsoft.com/en-us/rest/api/azure/devops/wit/reporting-work-item-revisions/read-reporting-revisions-get?view=azure-devops-rest-7.1",
                        "inputs": {
                            "project": "Fabrikam-Fiber-Git"
                        },
                        "settings": {
                            "organization": "fabrikam"
                        },
                        "host": "dev.azure.com",
                        "start": "2015-06-23T18:25:17Z",
                        "body": {
                            "values": [
                                {
                                    "id": 3,
                                    "rev": 8,
                                    "fields": {
                                        "System.ChangedDate": "2015-06-23T18:25:16.137Z"
                                    }
                                }
                            ],
                            "nextLink": "https://dev.azure.com/fabrikam/Fabrikam-Fiber-Git/_apis/wit/reporting/workItemRevisions?continuationToken=813;350;1&includeIdentityRef=true&api-version=2.0",
                            "isLastBatch": true
                        }
                    }
                ]
            }
        ],
        "settings": [
            {
                "id": "organization",
                "label": "Azure DevOps organization",
                "pattern": "^[A-Za-z0-9][A-Za-z0-9-]{0,47}[A-Za-z0-9]$|^[A-Za-z0-9]$",
                "help": "Enter the Azure DevOps Services organization name after dev.azure.com in its URL."
            }
        ]
    },
    "bitbucket": {
        "polls": [
            {
                "id": "updated_pull_requests",
                "summary": "Read changed pull request IDs, titles, states and timestamps from one Bitbucket Cloud repository.",
                "credential": "api_token",
                "request": "GET /2.0/repositories/{workspace}/{repo_slug}/pullrequests",
                "inputs": [
                    {
                        "id": "workspace",
                        "label": "Workspace slug",
                        "pattern": "^[A-Za-z0-9][A-Za-z0-9_-]*$"
                    },
                    {
                        "id": "repo_slug",
                        "label": "Repository slug",
                        "pattern": "^[A-Za-z0-9][A-Za-z0-9_.-]*$"
                    }
                ],
                "query": {
                    "sort": "updated_on",
                    "pagelen": 10,
                    "fields": "next,values.id,values.updated_on,values.title,values.state"
                },
                "page_size_parameter": "pagelen",
                "minimum_page_size": 10,
                "items": "values",
                "item_id": "id",
                "occurred_at": {
                    "unit": "iso",
                    "value": "updated_on"
                },
                "cursor": {
                    "kind": "watermark",
                    "parameter": "q",
                    "page_parameter": "page",
                    "precision_ms": 1,
                    "value_template": "updated_on >= {watermark}",
                    "next": {
                        "link_field": "next"
                    }
                },
                "examples": [
                    {
                        "source": "https://api.bitbucket.org/2.0/repositories/atlassian/aui/pullrequests?q=updated_on%20%3E%3D%202014-01-01T00%3A00%3A00.000Z&sort=updated_on&pagelen=10&fields=next%2Cvalues.id%2Cvalues.updated_on%2Cvalues.title%2Cvalues.state",
                        "inputs": {
                            "workspace": "atlassian",
                            "repo_slug": "aui"
                        },
                        "host": "api.bitbucket.org",
                        "start": "2014-01-03T03:18:10.971Z",
                        "body": {
                            "values": [
                                {
                                    "id": 552,
                                    "state": "MERGED",
                                    "updated_on": "2014-01-03T03:18:10.969589+00:00"
                                }
                            ],
                            "next": "https://api.bitbucket.org/2.0/repositories/atlassian/aui/pullrequests?page=2"
                        }
                    }
                ]
            }
        ],
        "settings": []
    },
    "chargebee": {
        "polls": [
            {
                "id": "new_subscriptions",
                "summary": "Read new subscription-created events for the selected Chargebee site. Event bodies can contain customer and billing details.",
                "credential": "api_key",
                "request": "GET /events",
                "query": {
                    "event_type[is]": "subscription_created",
                    "sort_by[asc]": "occurred_at",
                    "limit": 10
                },
                "page_size_parameter": "limit",
                "items": "list",
                "item_id": "event.id",
                "occurred_at": {
                    "unit": "s",
                    "value": "event.occurred_at"
                },
                "cursor": {
                    "kind": "watermark",
                    "parameter": "occurred_at[after]",
                    "page_parameter": "offset",
                    "precision_ms": 1000,
                    "unit": "s",
                    "settle_seconds": 300,
                    "next": {
                        "token_field": "next_offset"
                    }
                },
                "examples": [
                    {
                        "source": "https://apidocs.chargebee.com/docs/api/events/list-events.md",
                        "inputs": {},
                        "settings": {
                            "site_host": "sample-test.chargebee.com"
                        },
                        "host": "sample-test.chargebee.com",
                        "start": "2023-12-15T13:11:42Z",
                        "body": {
                            "list": [
                                {
                                    "event": {
                                        "id": "ev_16BPgETyVrQbiGhA",
                                        "occurred_at": 1702645601,
                                        "event_type": "subscription_created"
                                    }
                                }
                            ]
                        }
                    }
                ]
            }
        ],
        "settings": [
            {
                "id": "site_host",
                "label": "Chargebee site hostname",
                "placeholder": "your-site-test.chargebee.com",
                "help": "Enter your Chargebee Billing site's hostname, including its test suffix if applicable. Use the API key from that same site.",
                "host": {
                    "suffixes": [
                        "chargebee.com"
                    ]
                },
                "pattern": "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\\.chargebee\\.com$"
            }
        ]
    },
    "freshdesk": {
        "polls": [
            {
                "id": "updated_tickets",
                "summary": "Read updated tickets visible to the Freshdesk agent. Freshdesk caps the list at 300 pages.",
                "credential": "api_key",
                "request": "GET /api/v2/tickets",
                "query": {
                    "order_by": "updated_at",
                    "order_type": "asc",
                    "per_page": 25
                },
                "page_size_parameter": "per_page",
                "items": "",
                "item_id": "id",
                "occurred_at": {
                    "unit": "iso",
                    "value": "updated_at"
                },
                "cursor": {
                    "parameter": "updated_since",
                    "page_parameter": "page",
                    "precision_ms": 1000,
                    "max_pages": 300
                },
                "examples": [
                    {
                        "source": "https://developers.freshdesk.com/api/#list_all_tickets",
                        "inputs": {},
                        "settings": {
                            "subdomain": "acme"
                        },
                        "host": "acme.freshdesk.com",
                        "start": "2015-08-17T12:02:08Z",
                        "body": [
                            {
                                "id": 17,
                                "updated_at": "2015-08-17T12:02:07Z"
                            }
                        ]
                    }
                ]
            }
        ],
        "settings": [
            {
                "id": "subdomain",
                "label": "Freshdesk subdomain",
                "placeholder": "acme",
                "help": "The first part of your Freshdesk address. If the address is https://acme.freshdesk.com, enter acme. Freshdesk says custom domains are not supported for the MCP endpoint, so use the freshdesk.com address.",
                "pattern": "^[A-Za-z0-9-]+$"
            }
        ]
    },
    "github": {
        "polls": [
            {
                "id": "updated_issues",
                "summary": "Repository issues and pull requests updated after setup",
                "credential": "token",
                "request": "GET /repos/{owner}/{repo}/issues",
                "inputs": [
                    {
                        "id": "owner",
                        "label": "Repository owner"
                    },
                    {
                        "id": "repo",
                        "label": "Repository name"
                    }
                ],
                "page_size_parameter": "per_page",
                "query": {
                    "state": "all",
                    "sort": "updated",
                    "direction": "asc",
                    "per_page": 100
                },
                "items": "",
                "item_id": "id",
                "occurred_at": {
                    "unit": "iso",
                    "value": "updated_at"
                },
                "cursor": {
                    "parameter": "since",
                    "page_parameter": "page",
                    "precision_ms": 1000
                },
                "examples": [
                    {
                        "source": "https://docs.github.com/en/rest/issues/issues#list-repository-issues",
                        "inputs": {
                            "owner": "octocat",
                            "repo": "Hello-World"
                        },
                        "host": "api.github.com",
                        "start": "2011-04-22T13:33:49.000Z",
                        "body": [
                            {
                                "id": 1,
                                "updated_at": "2011-04-22T13:33:48Z"
                            }
                        ]
                    }
                ]
            },
            {
                "id": "updated_issue_comments",
                "summary": "New and edited issue and pull request conversation comments in a repository",
                "credential": "token",
                "request": "GET /repos/{owner}/{repo}/issues/comments",
                "inputs": [
                    {
                        "id": "owner",
                        "label": "Repository owner"
                    },
                    {
                        "id": "repo",
                        "label": "Repository name"
                    }
                ],
                "page_size_parameter": "per_page",
                "query": {
                    "sort": "updated",
                    "direction": "asc",
                    "per_page": 100
                },
                "items": "",
                "item_id": "id",
                "occurred_at": {
                    "unit": "iso",
                    "value": "updated_at"
                },
                "cursor": {
                    "parameter": "since",
                    "page_parameter": "page",
                    "precision_ms": 1000
                },
                "examples": [
                    {
                        "source": "https://docs.github.com/en/rest/issues/comments#list-issue-comments-for-a-repository",
                        "inputs": {
                            "owner": "octocat",
                            "repo": "Hello-World"
                        },
                        "host": "api.github.com",
                        "start": "2011-04-14T16:00:50.000Z",
                        "body": [
                            {
                                "id": 1,
                                "updated_at": "2011-04-14T16:00:49Z"
                            }
                        ]
                    }
                ]
            },
            {
                "id": "updated_review_comments",
                "summary": "New and edited comments on pull request diffs in a repository",
                "credential": "token",
                "request": "GET /repos/{owner}/{repo}/pulls/comments",
                "inputs": [
                    {
                        "id": "owner",
                        "label": "Repository owner"
                    },
                    {
                        "id": "repo",
                        "label": "Repository name"
                    }
                ],
                "page_size_parameter": "per_page",
                "query": {
                    "sort": "updated",
                    "direction": "asc",
                    "per_page": 100
                },
                "items": "",
                "item_id": "id",
                "occurred_at": {
                    "unit": "iso",
                    "value": "updated_at"
                },
                "cursor": {
                    "parameter": "since",
                    "page_parameter": "page",
                    "precision_ms": 1000
                },
                "examples": [
                    {
                        "source": "https://docs.github.com/en/rest/pulls/comments#list-review-comments-in-a-repository",
                        "inputs": {
                            "owner": "octocat",
                            "repo": "Hello-World"
                        },
                        "host": "api.github.com",
                        "start": "2011-04-14T16:00:50.000Z",
                        "body": [
                            {
                                "id": 10,
                                "updated_at": "2011-04-14T16:00:49Z"
                            }
                        ]
                    }
                ]
            }
        ],
        "settings": []
    },
    "gitlab": {
        "polls": [
            {
                "id": "updated_issues",
                "summary": "Project issues updated after setup",
                "credential": "fine_grained_token",
                "request": "GET /api/v4/projects/{project_id}/issues",
                "inputs": [
                    {
                        "id": "project_id",
                        "label": "Numeric project ID",
                        "pattern": "^[0-9]+$"
                    }
                ],
                "page_size_parameter": "per_page",
                "query": {
                    "order_by": "updated_at",
                    "sort": "asc",
                    "per_page": 100
                },
                "items": "",
                "item_id": "id",
                "occurred_at": {
                    "unit": "iso",
                    "value": "updated_at"
                },
                "cursor": {
                    "parameter": "updated_after",
                    "page_parameter": "page",
                    "precision_ms": 1
                },
                "examples": [
                    {
                        "source": "https://docs.gitlab.com/api/issues/#list-project-issues",
                        "inputs": {
                            "project_id": "4"
                        },
                        "settings": {
                            "host": "gitlab.com"
                        },
                        "host": "gitlab.com",
                        "start": "2016-01-04T15:31:47.176Z",
                        "body": [
                            {
                                "id": 41,
                                "updated_at": "2016-01-04T15:31:46.176Z"
                            }
                        ]
                    }
                ]
            },
            {
                "id": "updated_merge_requests",
                "summary": "Project merge requests updated after setup",
                "credential": "legacy_token",
                "request": "GET /api/v4/projects/{project_id}/merge_requests",
                "inputs": [
                    {
                        "id": "project_id",
                        "label": "Numeric project ID",
                        "pattern": "^[0-9]+$"
                    }
                ],
                "page_size_parameter": "per_page",
                "query": {
                    "order_by": "updated_at",
                    "sort": "asc",
                    "per_page": 100,
                    "scope": "all"
                },
                "items": "",
                "item_id": "id",
                "occurred_at": {
                    "unit": "iso",
                    "value": "updated_at"
                },
                "cursor": {
                    "parameter": "updated_after",
                    "page_parameter": "page",
                    "precision_ms": 1
                },
                "examples": [
                    {
                        "source": "https://docs.gitlab.com/api/merge_requests/#list-project-merge-requests",
                        "inputs": {
                            "project_id": "1"
                        },
                        "settings": {
                            "host": "gitlab.com"
                        },
                        "host": "gitlab.com",
                        "start": "2017-04-29T08:46:00.001Z",
                        "body": [
                            {
                                "id": 1,
                                "updated_at": "2017-04-29T08:46:00Z"
                            }
                        ]
                    }
                ]
            },
            {
                "id": "updated_pipelines",
                "summary": "Project pipelines updated after setup",
                "credential": "legacy_token",
                "request": "GET /api/v4/projects/{project_id}/pipelines",
                "inputs": [
                    {
                        "id": "project_id",
                        "label": "Numeric project ID",
                        "pattern": "^[0-9]+$"
                    }
                ],
                "page_size_parameter": "per_page",
                "query": {
                    "order_by": "updated_at",
                    "sort": "asc",
                    "per_page": 100
                },
                "items": "",
                "item_id": "id",
                "occurred_at": {
                    "unit": "iso",
                    "value": "updated_at"
                },
                "cursor": {
                    "parameter": "updated_after",
                    "page_parameter": "page",
                    "precision_ms": 1
                },
                "examples": [
                    {
                        "source": "https://docs.gitlab.com/api/pipelines/#list-project-pipelines",
                        "inputs": {
                            "project_id": "1"
                        },
                        "settings": {
                            "host": "gitlab.com"
                        },
                        "host": "gitlab.com",
                        "start": "2016-08-11T11:32:35.170Z",
                        "body": [
                            {
                                "id": 47,
                                "updated_at": "2016-08-11T11:32:35.169Z"
                            }
                        ]
                    }
                ]
            },
            {
                "id": "updated_deployments",
                "summary": "Project deployments updated after setup",
                "credential": "legacy_token",
                "request": "GET /api/v4/projects/{project_id}/deployments",
                "inputs": [
                    {
                        "id": "project_id",
                        "label": "Numeric project ID",
                        "pattern": "^[0-9]+$"
                    }
                ],
                "page_size_parameter": "per_page",
                "query": {
                    "order_by": "updated_at",
                    "sort": "asc",
                    "per_page": 100
                },
                "items": "",
                "item_id": "id",
                "occurred_at": {
                    "unit": "iso",
                    "value": "updated_at"
                },
                "cursor": {
                    "parameter": "updated_after",
                    "page_parameter": "page",
                    "precision_ms": 1
                },
                "examples": [
                    {
                        "source": "https://docs.gitlab.com/api/deployments/#list-project-deployments",
                        "inputs": {
                            "project_id": "1"
                        },
                        "settings": {
                            "host": "gitlab.com"
                        },
                        "host": "gitlab.com",
                        "start": "2016-08-11T07:38:12.415Z",
                        "body": [
                            {
                                "id": 41,
                                "updated_at": "2016-08-11T07:38:12.414Z"
                            }
                        ]
                    }
                ]
            },
            {
                "id": "updated_group_issues",
                "summary": "Group issues updated after setup",
                "credential": "legacy_token",
                "request": "GET /api/v4/groups/{group_id}/issues",
                "inputs": [
                    {
                        "id": "group_id",
                        "label": "Numeric group ID",
                        "pattern": "^[0-9]+$"
                    }
                ],
                "page_size_parameter": "per_page",
                "query": {
                    "order_by": "updated_at",
                    "sort": "asc",
                    "per_page": 100,
                    "scope": "all"
                },
                "items": "",
                "item_id": "id",
                "occurred_at": {
                    "unit": "iso",
                    "value": "updated_at"
                },
                "cursor": {
                    "parameter": "updated_after",
                    "page_parameter": "page",
                    "precision_ms": 1
                },
                "examples": [
                    {
                        "source": "https://docs.gitlab.com/api/issues/#list-all-group-issues",
                        "inputs": {
                            "group_id": "4"
                        },
                        "settings": {
                            "host": "gitlab.com"
                        },
                        "host": "gitlab.com",
                        "start": "2016-01-04T15:31:47.176Z",
                        "body": [
                            {
                                "id": 41,
                                "updated_at": "2016-01-04T15:31:46.176Z"
                            }
                        ]
                    }
                ]
            },
            {
                "id": "updated_group_milestones",
                "summary": "Group milestones updated after setup",
                "credential": "legacy_token",
                "request": "GET /api/v4/groups/{group_id}/milestones",
                "inputs": [
                    {
                        "id": "group_id",
                        "label": "Numeric group ID",
                        "pattern": "^[0-9]+$"
                    }
                ],
                "page_size_parameter": "per_page",
                "query": {
                    "sort": "updated_asc",
                    "per_page": 100
                },
                "items": "",
                "item_id": "id",
                "occurred_at": {
                    "unit": "iso",
                    "value": "updated_at"
                },
                "cursor": {
                    "parameter": "updated_after",
                    "page_parameter": "page",
                    "precision_ms": 1
                },
                "examples": [
                    {
                        "source": "https://docs.gitlab.com/api/group_milestones/#list-group-milestones",
                        "inputs": {
                            "group_id": "5"
                        },
                        "settings": {
                            "host": "gitlab.com"
                        },
                        "host": "gitlab.com",
                        "start": "2013-10-02T09:24:19Z",
                        "body": [
                            {
                                "id": 12,
                                "updated_at": "2013-10-02T09:24:18Z"
                            }
                        ]
                    }
                ]
            },
            {
                "id": "updated_project_milestones",
                "summary": "Project milestones updated after setup",
                "credential": "legacy_token",
                "request": "GET /api/v4/projects/{project_id}/milestones",
                "inputs": [
                    {
                        "id": "project_id",
                        "label": "Numeric project ID",
                        "pattern": "^[0-9]+$"
                    }
                ],
                "page_size_parameter": "per_page",
                "query": {
                    "sort": "updated_asc",
                    "per_page": 100
                },
                "items": "",
                "item_id": "id",
                "occurred_at": {
                    "unit": "iso",
                    "value": "updated_at"
                },
                "cursor": {
                    "parameter": "updated_after",
                    "page_parameter": "page",
                    "precision_ms": 1
                },
                "examples": [
                    {
                        "source": "https://docs.gitlab.com/api/milestones/#list-all-project-milestones",
                        "inputs": {
                            "project_id": "5"
                        },
                        "settings": {
                            "host": "gitlab.com"
                        },
                        "host": "gitlab.com",
                        "start": "2013-10-02T09:24:19Z",
                        "body": [
                            {
                                "id": 12,
                                "updated_at": "2013-10-02T09:24:18Z"
                            }
                        ]
                    }
                ]
            }
        ],
        "settings": [
            {
                "id": "host",
                "label": "GitLab host",
                "placeholder": "gitlab.com",
                "help": "The host of your GitLab: gitlab.com for GitLab.com, or the host name of your GitLab Self-Managed or GitLab Dedicated instance (your instance URL without https://).",
                "host": {
                    "suffixes": [
                        "gitlab.com"
                    ],
                    "owner_named": true
                },
                "default": "gitlab.com"
            }
        ]
    },
    "klaviyo": {
        "polls": [
            {
                "id": "new_event_metadata",
                "summary": "Read new Klaviyo event identifiers and timestamps across the key's account. The request omits event properties and expanded profiles.",
                "credential": "api_key",
                "request": "GET /api/events",
                "query": {
                    "sort": "datetime",
                    "fields[event]": "datetime",
                    "page[size]": 25
                },
                "page_size_parameter": "page[size]",
                "items": "data",
                "item_id": "id",
                "occurred_at": {
                    "unit": "iso",
                    "value": "attributes.datetime"
                },
                "cursor": {
                    "kind": "watermark",
                    "parameter": "filter",
                    "value_template": "greater-or-equal(datetime,{watermark})",
                    "page_parameter": "page[cursor]",
                    "precision_ms": 1,
                    "next": {
                        "link_field": "links.next"
                    }
                },
                "examples": [
                    {
                        "source": "https://developers.klaviyo.com/en/reference/get_events",
                        "inputs": {},
                        "host": "a.klaviyo.com",
                        "start": "2022-11-08T01:23:46Z",
                        "body": {
                            "data": [
                                {
                                    "type": "event",
                                    "id": "string",
                                    "attributes": {
                                        "datetime": "2022-11-08T01:23:45+00:00"
                                    }
                                }
                            ],
                            "links": {
                                "next": null
                            }
                        }
                    }
                ]
            }
        ],
        "settings": []
    },
    "okta": {
        "polls": [
            {
                "id": "group_membership_additions",
                "summary": "Follow additions to groups in the org System Log.",
                "credential": "api_token",
                "request": "GET /api/v1/logs",
                "query": {
                    "sortOrder": "ASCENDING",
                    "filter": "eventType eq \"group.user_membership.add\"",
                    "limit": 10
                },
                "page_size_parameter": "limit",
                "items": "",
                "item_id": "uuid",
                "occurred_at": {
                    "unit": "iso",
                    "value": "published"
                },
                "cursor": {
                    "kind": "opaque",
                    "parameter": "after",
                    "initial_parameter": "since",
                    "initial_unit": "iso",
                    "stream_link_header": "link"
                },
                "examples": [
                    {
                        "source": "https://developer.okta.com/docs/reference/system-log-query/",
                        "host": "fixture-tenant.okta.com",
                        "settings": {
                            "host": "fixture-tenant.okta.com"
                        },
                        "inputs": {},
                        "start": "2026-12-07T12:00:00Z",
                        "headers": {
                            "link": "<https://fixture-tenant.okta.com/api/v1/logs?limit=10&after=1765195198000_1>; rel=\"next\""
                        },
                        "body": [
                            {
                                "uuid": "b1d7f173-4ce8-4b1d-af42-929778933b09",
                                "published": "2026-12-07T11:59:58Z",
                                "eventType": "group.user_membership.add"
                            }
                        ]
                    }
                ]
            }
        ],
        "settings": [
            {
                "id": "host",
                "label": "Okta org domain",
                "placeholder": "acme.okta.com",
                "help": "Your org's whole Okta address, without https://. For https://acme.okta.com enter acme.okta.com. An org on okta.com, oktapreview.com or okta-emea.com can be entered. An org that reaches Okta only through a custom domain, or on another Okta domain, cannot be entered yet: Okta's pages do not say its OAuth sign-in addresses answer on a custom domain.",
                "host": {
                    "suffixes": [
                        "okta.com",
                        "oktapreview.com",
                        "okta-emea.com"
                    ]
                }
            }
        ]
    },
    "pagerduty": {
        "polls": [
            {
                "id": "new_incidents",
                "summary": "Read newly created incidents visible to the connected PagerDuty account key.",
                "credential": "incident_read_key",
                "request": "GET /incidents",
                "query": {
                    "sort_by": "created_at:asc,incident_number:asc",
                    "time_zone": "UTC",
                    "limit": 25
                },
                "page_size_parameter": "limit",
                "items": "incidents",
                "item_id": "id",
                "occurred_at": {
                    "value": "created_at",
                    "unit": "iso"
                },
                "cursor": {
                    "kind": "window_offset",
                    "parameter": "since",
                    "end_parameter": "until",
                    "page_parameter": "offset",
                    "precision_ms": 1000,
                    "max_seconds": 3600,
                    "max_records": 10000,
                    "offset_field": "offset",
                    "limit_field": "limit",
                    "more_field": "more",
                    "ordinal_field": "incident_number"
                },
                "examples": [
                    {
                        "source": "https://docs.pagerduty.com/developer/api/reference/rest/incidents/list-incidents",
                        "inputs": {},
                        "settings": {
                            "host": "pagerduty.com"
                        },
                        "host": "api.pagerduty.com",
                        "start": "2015-10-06T21:30:42Z",
                        "max_page_size": 1,
                        "body": {
                            "incidents": [
                                {
                                    "id": "PT4KHLK",
                                    "type": "incident",
                                    "incident_number": 1234,
                                    "created_at": "2015-10-06T21:30:42Z"
                                }
                            ],
                            "limit": 1,
                            "offset": 0,
                            "more": true
                        }
                    }
                ]
            }
        ],
        "settings": [
            {
                "id": "host",
                "label": "PagerDuty service region",
                "placeholder": "pagerduty.com",
                "pattern": "^(?:eu\\.)?pagerduty\\.com$",
                "help": "Enter pagerduty.com if your PagerDuty account is in the US service region, or eu.pagerduty.com if it is in the EU service region. EU-based accounts have eu in their web address, such as your-subdomain.eu.pagerduty.com.",
                "host": {
                    "suffixes": [
                        "pagerduty.com",
                        "eu.pagerduty.com"
                    ]
                }
            }
        ]
    },
    "pipedrive": {
        "polls": [
            {
                "id": "updated_deals",
                "summary": "Read changed, non-deleted deals visible to the Pipedrive token. Deal records can contain customer and custom field data.",
                "credential": "api_token",
                "request": "GET /api/v2/deals",
                "query": {
                    "sort_by": "update_time",
                    "sort_direction": "asc",
                    "limit": 10
                },
                "page_size_parameter": "limit",
                "items": "data",
                "item_id": "id",
                "occurred_at": {
                    "unit": "iso",
                    "value": "update_time"
                },
                "cursor": {
                    "kind": "watermark",
                    "parameter": "updated_since",
                    "page_parameter": "cursor",
                    "precision_ms": 1,
                    "next": {
                        "token_field": "additional_data.next_cursor"
                    }
                },
                "examples": [
                    {
                        "source": "https://developers.pipedrive.com/docs/api/v1/openapi-v2.yaml",
                        "inputs": {},
                        "settings": {
                            "company": "mycompany"
                        },
                        "host": "mycompany.pipedrive.com",
                        "start": "2021-01-01T00:00:01Z",
                        "body": {
                            "success": true,
                            "data": [
                                {
                                    "id": 1,
                                    "title": "Deal Title",
                                    "update_time": "2021-01-01T00:00:00Z",
                                    "status": "open"
                                }
                            ],
                            "additional_data": {
                                "next_cursor": "eyJmaWVsZCI6ImlkIiwiZmllbGRWYWx1ZSI6Nywic29ydERpcmVjdGlvbiI6ImFzYyIsImlkIjo3fQ"
                            }
                        }
                    }
                ]
            }
        ],
        "settings": [
            {
                "id": "company",
                "label": "Pipedrive company domain",
                "placeholder": "mycompany",
                "help": "The first part of your Pipedrive address. If the address is https://mycompany.pipedrive.com, enter mycompany.",
                "pattern": "^[A-Za-z0-9-]+$"
            }
        ]
    },
    "workos": {
        "polls": [
            {
                "id": "directory_user_changes",
                "summary": "Read created and updated Directory Sync users in the connected WorkOS environment.",
                "credential": "environment_key",
                "request": "GET /events",
                "query": {
                    "events": "dsync.user.created,dsync.user.updated",
                    "limit": 10
                },
                "page_size_parameter": "limit",
                "items": "data",
                "item_id": "id",
                "occurred_at": {
                    "unit": "iso",
                    "value": "created_at"
                },
                "cursor": {
                    "kind": "opaque",
                    "parameter": "after",
                    "initial_parameter": "range_start",
                    "initial_unit": "iso",
                    "initial_range": {
                        "end_parameter": "range_end",
                        "max_seconds": 2592000,
                        "lag_seconds": 5
                    },
                    "token_field": "list_metadata.after",
                    "token_from_item_id": true
                },
                "examples": [
                    {
                        "source": "https://workos.com/docs/reference/events.md",
                        "inputs": {},
                        "host": "api.workos.com",
                        "start": "2026-12-07T12:00:00Z",
                        "body": {
                            "object": "list",
                            "data": [
                                {
                                    "object": "event",
                                    "id": "event_01EHZNVPK3SFK441A1RGBFSHRT",
                                    "event": "dsync.user.created",
                                    "created_at": "2021-06-25T19:07:33.155Z",
                                    "data": {
                                        "id": "directory_user_01E1JG7J09H96KYP8HM9B0G5SJ",
                                        "object": "directory_user"
                                    }
                                }
                            ],
                            "list_metadata": {
                                "after": "event_01EHZNVPK3SFK441A1RGBFSHRT"
                            }
                        }
                    }
                ]
            }
        ],
        "settings": []
    }
};
