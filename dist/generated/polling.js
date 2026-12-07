export const polling = {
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
