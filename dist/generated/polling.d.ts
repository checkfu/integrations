export declare const polling: {
    readonly airtable: {
        readonly polls: readonly [{
            readonly id: "webhook_payloads";
            readonly summary: "Read the ordered payloads for an existing Airtable webhook. Reading extends an active webhook.";
            readonly credential: "token";
            readonly request: "GET /v0/bases/{baseId}/webhooks/{webhookId}/payloads";
            readonly inputs: readonly [{
                readonly id: "baseId";
                readonly label: "Base ID";
                readonly pattern: "^app[A-Za-z0-9]{14}$";
            }, {
                readonly id: "webhookId";
                readonly label: "Webhook ID";
                readonly pattern: "^ach[A-Za-z0-9]{14}$";
            }];
            readonly query: {
                readonly limit: 10;
            };
            readonly page_size_parameter: "limit";
            readonly items: "payloads";
            readonly item_id: "baseTransactionNumber";
            readonly occurred_at: {
                readonly unit: "iso";
                readonly value: "timestamp";
            };
            readonly cursor: {
                readonly kind: "sequence";
                readonly parameter: "cursor";
                readonly initial: 1;
                readonly next_field: "cursor";
                readonly more_field: "mightHaveMore";
            };
            readonly examples: readonly [{
                readonly source: "https://airtable.com/developers/web/api/list-webhook-payloads";
                readonly host: "api.airtable.com";
                readonly start: "2022-02-02T00:00:00Z";
                readonly inputs: {
                    readonly baseId: "app00000000000000";
                    readonly webhookId: "ach00000000000000";
                };
                readonly body: {
                    readonly cursor: 5;
                    readonly mightHaveMore: false;
                    readonly payloads: readonly [{
                        readonly actionMetadata: {
                            readonly source: "client";
                            readonly sourceMetadata: {
                                readonly user: {
                                    readonly email: "foo@bar.com";
                                    readonly id: "usr00000000000000";
                                    readonly permissionLevel: "create";
                                };
                            };
                        };
                        readonly baseTransactionNumber: 4;
                        readonly payloadFormat: "v0";
                        readonly timestamp: "2022-02-01T21:25:05.663Z";
                    }];
                };
            }];
        }];
        readonly settings: readonly [];
    };
    readonly "azure-devops": {
        readonly polls: readonly [{
            readonly id: "work_item_revisions";
            readonly summary: "Read new work item revisions in one Azure DevOps project. The request includes the changed time, work item type and state.";
            readonly credential: "personal_access_token";
            readonly request: "GET /{project}/_apis/wit/reporting/workItemRevisions";
            readonly inputs: readonly [{
                readonly id: "project";
                readonly label: "Project name or ID";
                readonly help: "The project name or UUID from Azure DevOps. The personal access token also needs Work Items read.";
                readonly pattern: "^[A-Za-z0-9][A-Za-z0-9_. -]{0,63}$";
            }];
            readonly query: {
                readonly "api-version": "7.1";
                readonly fields: "System.ChangedDate,System.WorkItemType,System.State";
                readonly $maxPageSize: 25;
            };
            readonly page_size_parameter: "$maxPageSize";
            readonly items: "values";
            readonly item_id: "id";
            readonly occurred_at: {
                readonly unit: "iso";
                readonly value: readonly ["fields", "System.ChangedDate"];
            };
            readonly cursor: {
                readonly kind: "opaque";
                readonly initial_parameter: "startDateTime";
                readonly initial_unit: "iso";
                readonly parameter: "continuationToken";
                readonly token_link_field: "nextLink";
                readonly end_field: "isLastBatch";
            };
            readonly examples: readonly [{
                readonly source: "https://learn.microsoft.com/en-us/rest/api/azure/devops/wit/reporting-work-item-revisions/read-reporting-revisions-get?view=azure-devops-rest-7.1";
                readonly inputs: {
                    readonly project: "Fabrikam-Fiber-Git";
                };
                readonly settings: {
                    readonly organization: "fabrikam";
                };
                readonly host: "dev.azure.com";
                readonly start: "2015-06-23T18:25:17Z";
                readonly body: {
                    readonly values: readonly [{
                        readonly id: 3;
                        readonly rev: 8;
                        readonly fields: {
                            readonly "System.ChangedDate": "2015-06-23T18:25:16.137Z";
                        };
                    }];
                    readonly nextLink: "https://dev.azure.com/fabrikam/Fabrikam-Fiber-Git/_apis/wit/reporting/workItemRevisions?continuationToken=813;350;1&includeIdentityRef=true&api-version=2.0";
                    readonly isLastBatch: true;
                };
            }];
        }];
        readonly settings: readonly [{
            readonly id: "organization";
            readonly label: "Azure DevOps organization";
            readonly pattern: "^[A-Za-z0-9][A-Za-z0-9-]{0,47}[A-Za-z0-9]$|^[A-Za-z0-9]$";
            readonly help: "Enter the Azure DevOps Services organization name after dev.azure.com in its URL.";
        }];
    };
    readonly bitbucket: {
        readonly polls: readonly [{
            readonly id: "updated_pull_requests";
            readonly summary: "Read changed pull request IDs, titles, states and timestamps from one Bitbucket Cloud repository.";
            readonly credential: "api_token";
            readonly request: "GET /2.0/repositories/{workspace}/{repo_slug}/pullrequests";
            readonly inputs: readonly [{
                readonly id: "workspace";
                readonly label: "Workspace slug";
                readonly pattern: "^[A-Za-z0-9][A-Za-z0-9_-]*$";
            }, {
                readonly id: "repo_slug";
                readonly label: "Repository slug";
                readonly pattern: "^[A-Za-z0-9][A-Za-z0-9_.-]*$";
            }];
            readonly query: {
                readonly sort: "updated_on";
                readonly pagelen: 10;
                readonly fields: "next,values.id,values.updated_on,values.title,values.state";
            };
            readonly page_size_parameter: "pagelen";
            readonly minimum_page_size: 10;
            readonly items: "values";
            readonly item_id: "id";
            readonly occurred_at: {
                readonly unit: "iso";
                readonly value: "updated_on";
            };
            readonly cursor: {
                readonly kind: "watermark";
                readonly parameter: "q";
                readonly page_parameter: "page";
                readonly precision_ms: 1;
                readonly value_template: "updated_on >= {watermark}";
                readonly next: {
                    readonly link_field: "next";
                };
            };
            readonly examples: readonly [{
                readonly source: "https://api.bitbucket.org/2.0/repositories/atlassian/aui/pullrequests?q=updated_on%20%3E%3D%202014-01-01T00%3A00%3A00.000Z&sort=updated_on&pagelen=10&fields=next%2Cvalues.id%2Cvalues.updated_on%2Cvalues.title%2Cvalues.state";
                readonly inputs: {
                    readonly workspace: "atlassian";
                    readonly repo_slug: "aui";
                };
                readonly host: "api.bitbucket.org";
                readonly start: "2014-01-03T03:18:10.971Z";
                readonly body: {
                    readonly values: readonly [{
                        readonly id: 552;
                        readonly state: "MERGED";
                        readonly updated_on: "2014-01-03T03:18:10.969589+00:00";
                    }];
                    readonly next: "https://api.bitbucket.org/2.0/repositories/atlassian/aui/pullrequests?page=2";
                };
            }];
        }];
        readonly settings: readonly [];
    };
    readonly chargebee: {
        readonly polls: readonly [{
            readonly id: "new_subscriptions";
            readonly summary: "Read new subscription-created events for the selected Chargebee site. Event bodies can contain customer and billing details.";
            readonly credential: "api_key";
            readonly request: "GET /events";
            readonly query: {
                readonly "event_type[is]": "subscription_created";
                readonly "sort_by[asc]": "occurred_at";
                readonly limit: 10;
            };
            readonly page_size_parameter: "limit";
            readonly items: "list";
            readonly item_id: "event.id";
            readonly occurred_at: {
                readonly unit: "s";
                readonly value: "event.occurred_at";
            };
            readonly cursor: {
                readonly kind: "watermark";
                readonly parameter: "occurred_at[after]";
                readonly page_parameter: "offset";
                readonly precision_ms: 1000;
                readonly unit: "s";
                readonly settle_seconds: 300;
                readonly next: {
                    readonly token_field: "next_offset";
                };
            };
            readonly examples: readonly [{
                readonly source: "https://apidocs.chargebee.com/docs/api/events/list-events.md";
                readonly inputs: {};
                readonly settings: {
                    readonly site_host: "sample-test.chargebee.com";
                };
                readonly host: "sample-test.chargebee.com";
                readonly start: "2023-12-15T13:11:42Z";
                readonly body: {
                    readonly list: readonly [{
                        readonly event: {
                            readonly id: "ev_16BPgETyVrQbiGhA";
                            readonly occurred_at: 1702645601;
                            readonly event_type: "subscription_created";
                        };
                    }];
                };
            }];
        }];
        readonly settings: readonly [{
            readonly id: "site_host";
            readonly label: "Chargebee site hostname";
            readonly placeholder: "your-site-test.chargebee.com";
            readonly help: "Enter your Chargebee Billing site's hostname, including its test suffix if applicable. Use the API key from that same site.";
            readonly host: {
                readonly suffixes: readonly ["chargebee.com"];
            };
            readonly pattern: "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\\.chargebee\\.com$";
        }];
    };
    readonly freshdesk: {
        readonly polls: readonly [{
            readonly id: "updated_tickets";
            readonly summary: "Read updated tickets visible to the Freshdesk agent. Freshdesk caps the list at 300 pages.";
            readonly credential: "api_key";
            readonly request: "GET /api/v2/tickets";
            readonly query: {
                readonly order_by: "updated_at";
                readonly order_type: "asc";
                readonly per_page: 25;
            };
            readonly page_size_parameter: "per_page";
            readonly items: "";
            readonly item_id: "id";
            readonly occurred_at: {
                readonly unit: "iso";
                readonly value: "updated_at";
            };
            readonly cursor: {
                readonly parameter: "updated_since";
                readonly page_parameter: "page";
                readonly precision_ms: 1000;
                readonly max_pages: 300;
            };
            readonly examples: readonly [{
                readonly source: "https://developers.freshdesk.com/api/#list_all_tickets";
                readonly inputs: {};
                readonly settings: {
                    readonly subdomain: "acme";
                };
                readonly host: "acme.freshdesk.com";
                readonly start: "2015-08-17T12:02:08Z";
                readonly body: readonly [{
                    readonly id: 17;
                    readonly updated_at: "2015-08-17T12:02:07Z";
                }];
            }];
        }];
        readonly settings: readonly [{
            readonly id: "subdomain";
            readonly label: "Freshdesk subdomain";
            readonly placeholder: "acme";
            readonly help: "The first part of your Freshdesk address. If the address is https://acme.freshdesk.com, enter acme. Freshdesk says custom domains are not supported for the MCP endpoint, so use the freshdesk.com address.";
            readonly pattern: "^[A-Za-z0-9-]+$";
        }];
    };
    readonly github: {
        readonly polls: readonly [{
            readonly id: "updated_issues";
            readonly summary: "Repository issues and pull requests updated after setup";
            readonly credential: "token";
            readonly request: "GET /repos/{owner}/{repo}/issues";
            readonly inputs: readonly [{
                readonly id: "owner";
                readonly label: "Repository owner";
            }, {
                readonly id: "repo";
                readonly label: "Repository name";
            }];
            readonly page_size_parameter: "per_page";
            readonly query: {
                readonly state: "all";
                readonly sort: "updated";
                readonly direction: "asc";
                readonly per_page: 100;
            };
            readonly items: "";
            readonly item_id: "id";
            readonly occurred_at: {
                readonly unit: "iso";
                readonly value: "updated_at";
            };
            readonly cursor: {
                readonly parameter: "since";
                readonly page_parameter: "page";
                readonly precision_ms: 1000;
            };
            readonly examples: readonly [{
                readonly source: "https://docs.github.com/en/rest/issues/issues#list-repository-issues";
                readonly inputs: {
                    readonly owner: "octocat";
                    readonly repo: "Hello-World";
                };
                readonly host: "api.github.com";
                readonly start: "2011-04-22T13:33:49.000Z";
                readonly body: readonly [{
                    readonly id: 1;
                    readonly updated_at: "2011-04-22T13:33:48Z";
                }];
            }];
        }, {
            readonly id: "updated_issue_comments";
            readonly summary: "New and edited issue and pull request conversation comments in a repository";
            readonly credential: "token";
            readonly request: "GET /repos/{owner}/{repo}/issues/comments";
            readonly inputs: readonly [{
                readonly id: "owner";
                readonly label: "Repository owner";
            }, {
                readonly id: "repo";
                readonly label: "Repository name";
            }];
            readonly page_size_parameter: "per_page";
            readonly query: {
                readonly sort: "updated";
                readonly direction: "asc";
                readonly per_page: 100;
            };
            readonly items: "";
            readonly item_id: "id";
            readonly occurred_at: {
                readonly unit: "iso";
                readonly value: "updated_at";
            };
            readonly cursor: {
                readonly parameter: "since";
                readonly page_parameter: "page";
                readonly precision_ms: 1000;
            };
            readonly examples: readonly [{
                readonly source: "https://docs.github.com/en/rest/issues/comments#list-issue-comments-for-a-repository";
                readonly inputs: {
                    readonly owner: "octocat";
                    readonly repo: "Hello-World";
                };
                readonly host: "api.github.com";
                readonly start: "2011-04-14T16:00:50.000Z";
                readonly body: readonly [{
                    readonly id: 1;
                    readonly updated_at: "2011-04-14T16:00:49Z";
                }];
            }];
        }, {
            readonly id: "updated_review_comments";
            readonly summary: "New and edited comments on pull request diffs in a repository";
            readonly credential: "token";
            readonly request: "GET /repos/{owner}/{repo}/pulls/comments";
            readonly inputs: readonly [{
                readonly id: "owner";
                readonly label: "Repository owner";
            }, {
                readonly id: "repo";
                readonly label: "Repository name";
            }];
            readonly page_size_parameter: "per_page";
            readonly query: {
                readonly sort: "updated";
                readonly direction: "asc";
                readonly per_page: 100;
            };
            readonly items: "";
            readonly item_id: "id";
            readonly occurred_at: {
                readonly unit: "iso";
                readonly value: "updated_at";
            };
            readonly cursor: {
                readonly parameter: "since";
                readonly page_parameter: "page";
                readonly precision_ms: 1000;
            };
            readonly examples: readonly [{
                readonly source: "https://docs.github.com/en/rest/pulls/comments#list-review-comments-in-a-repository";
                readonly inputs: {
                    readonly owner: "octocat";
                    readonly repo: "Hello-World";
                };
                readonly host: "api.github.com";
                readonly start: "2011-04-14T16:00:50.000Z";
                readonly body: readonly [{
                    readonly id: 10;
                    readonly updated_at: "2011-04-14T16:00:49Z";
                }];
            }];
        }];
        readonly settings: readonly [];
    };
    readonly gitlab: {
        readonly polls: readonly [{
            readonly id: "updated_issues";
            readonly summary: "Project issues updated after setup";
            readonly credential: "fine_grained_token";
            readonly request: "GET /api/v4/projects/{project_id}/issues";
            readonly inputs: readonly [{
                readonly id: "project_id";
                readonly label: "Numeric project ID";
                readonly pattern: "^[0-9]+$";
            }];
            readonly page_size_parameter: "per_page";
            readonly query: {
                readonly order_by: "updated_at";
                readonly sort: "asc";
                readonly per_page: 100;
            };
            readonly items: "";
            readonly item_id: "id";
            readonly occurred_at: {
                readonly unit: "iso";
                readonly value: "updated_at";
            };
            readonly cursor: {
                readonly parameter: "updated_after";
                readonly page_parameter: "page";
                readonly precision_ms: 1;
            };
            readonly examples: readonly [{
                readonly source: "https://docs.gitlab.com/api/issues/#list-project-issues";
                readonly inputs: {
                    readonly project_id: "4";
                };
                readonly settings: {
                    readonly host: "gitlab.com";
                };
                readonly host: "gitlab.com";
                readonly start: "2016-01-04T15:31:47.176Z";
                readonly body: readonly [{
                    readonly id: 41;
                    readonly updated_at: "2016-01-04T15:31:46.176Z";
                }];
            }];
        }, {
            readonly id: "updated_merge_requests";
            readonly summary: "Project merge requests updated after setup";
            readonly credential: "legacy_token";
            readonly request: "GET /api/v4/projects/{project_id}/merge_requests";
            readonly inputs: readonly [{
                readonly id: "project_id";
                readonly label: "Numeric project ID";
                readonly pattern: "^[0-9]+$";
            }];
            readonly page_size_parameter: "per_page";
            readonly query: {
                readonly order_by: "updated_at";
                readonly sort: "asc";
                readonly per_page: 100;
                readonly scope: "all";
            };
            readonly items: "";
            readonly item_id: "id";
            readonly occurred_at: {
                readonly unit: "iso";
                readonly value: "updated_at";
            };
            readonly cursor: {
                readonly parameter: "updated_after";
                readonly page_parameter: "page";
                readonly precision_ms: 1;
            };
            readonly examples: readonly [{
                readonly source: "https://docs.gitlab.com/api/merge_requests/#list-project-merge-requests";
                readonly inputs: {
                    readonly project_id: "1";
                };
                readonly settings: {
                    readonly host: "gitlab.com";
                };
                readonly host: "gitlab.com";
                readonly start: "2017-04-29T08:46:00.001Z";
                readonly body: readonly [{
                    readonly id: 1;
                    readonly updated_at: "2017-04-29T08:46:00Z";
                }];
            }];
        }, {
            readonly id: "updated_pipelines";
            readonly summary: "Project pipelines updated after setup";
            readonly credential: "legacy_token";
            readonly request: "GET /api/v4/projects/{project_id}/pipelines";
            readonly inputs: readonly [{
                readonly id: "project_id";
                readonly label: "Numeric project ID";
                readonly pattern: "^[0-9]+$";
            }];
            readonly page_size_parameter: "per_page";
            readonly query: {
                readonly order_by: "updated_at";
                readonly sort: "asc";
                readonly per_page: 100;
            };
            readonly items: "";
            readonly item_id: "id";
            readonly occurred_at: {
                readonly unit: "iso";
                readonly value: "updated_at";
            };
            readonly cursor: {
                readonly parameter: "updated_after";
                readonly page_parameter: "page";
                readonly precision_ms: 1;
            };
            readonly examples: readonly [{
                readonly source: "https://docs.gitlab.com/api/pipelines/#list-project-pipelines";
                readonly inputs: {
                    readonly project_id: "1";
                };
                readonly settings: {
                    readonly host: "gitlab.com";
                };
                readonly host: "gitlab.com";
                readonly start: "2016-08-11T11:32:35.170Z";
                readonly body: readonly [{
                    readonly id: 47;
                    readonly updated_at: "2016-08-11T11:32:35.169Z";
                }];
            }];
        }, {
            readonly id: "updated_deployments";
            readonly summary: "Project deployments updated after setup";
            readonly credential: "legacy_token";
            readonly request: "GET /api/v4/projects/{project_id}/deployments";
            readonly inputs: readonly [{
                readonly id: "project_id";
                readonly label: "Numeric project ID";
                readonly pattern: "^[0-9]+$";
            }];
            readonly page_size_parameter: "per_page";
            readonly query: {
                readonly order_by: "updated_at";
                readonly sort: "asc";
                readonly per_page: 100;
            };
            readonly items: "";
            readonly item_id: "id";
            readonly occurred_at: {
                readonly unit: "iso";
                readonly value: "updated_at";
            };
            readonly cursor: {
                readonly parameter: "updated_after";
                readonly page_parameter: "page";
                readonly precision_ms: 1;
            };
            readonly examples: readonly [{
                readonly source: "https://docs.gitlab.com/api/deployments/#list-project-deployments";
                readonly inputs: {
                    readonly project_id: "1";
                };
                readonly settings: {
                    readonly host: "gitlab.com";
                };
                readonly host: "gitlab.com";
                readonly start: "2016-08-11T07:38:12.415Z";
                readonly body: readonly [{
                    readonly id: 41;
                    readonly updated_at: "2016-08-11T07:38:12.414Z";
                }];
            }];
        }, {
            readonly id: "updated_group_issues";
            readonly summary: "Group issues updated after setup";
            readonly credential: "legacy_token";
            readonly request: "GET /api/v4/groups/{group_id}/issues";
            readonly inputs: readonly [{
                readonly id: "group_id";
                readonly label: "Numeric group ID";
                readonly pattern: "^[0-9]+$";
            }];
            readonly page_size_parameter: "per_page";
            readonly query: {
                readonly order_by: "updated_at";
                readonly sort: "asc";
                readonly per_page: 100;
                readonly scope: "all";
            };
            readonly items: "";
            readonly item_id: "id";
            readonly occurred_at: {
                readonly unit: "iso";
                readonly value: "updated_at";
            };
            readonly cursor: {
                readonly parameter: "updated_after";
                readonly page_parameter: "page";
                readonly precision_ms: 1;
            };
            readonly examples: readonly [{
                readonly source: "https://docs.gitlab.com/api/issues/#list-all-group-issues";
                readonly inputs: {
                    readonly group_id: "4";
                };
                readonly settings: {
                    readonly host: "gitlab.com";
                };
                readonly host: "gitlab.com";
                readonly start: "2016-01-04T15:31:47.176Z";
                readonly body: readonly [{
                    readonly id: 41;
                    readonly updated_at: "2016-01-04T15:31:46.176Z";
                }];
            }];
        }, {
            readonly id: "updated_group_milestones";
            readonly summary: "Group milestones updated after setup";
            readonly credential: "legacy_token";
            readonly request: "GET /api/v4/groups/{group_id}/milestones";
            readonly inputs: readonly [{
                readonly id: "group_id";
                readonly label: "Numeric group ID";
                readonly pattern: "^[0-9]+$";
            }];
            readonly page_size_parameter: "per_page";
            readonly query: {
                readonly sort: "updated_asc";
                readonly per_page: 100;
            };
            readonly items: "";
            readonly item_id: "id";
            readonly occurred_at: {
                readonly unit: "iso";
                readonly value: "updated_at";
            };
            readonly cursor: {
                readonly parameter: "updated_after";
                readonly page_parameter: "page";
                readonly precision_ms: 1;
            };
            readonly examples: readonly [{
                readonly source: "https://docs.gitlab.com/api/group_milestones/#list-group-milestones";
                readonly inputs: {
                    readonly group_id: "5";
                };
                readonly settings: {
                    readonly host: "gitlab.com";
                };
                readonly host: "gitlab.com";
                readonly start: "2013-10-02T09:24:19Z";
                readonly body: readonly [{
                    readonly id: 12;
                    readonly updated_at: "2013-10-02T09:24:18Z";
                }];
            }];
        }, {
            readonly id: "updated_project_milestones";
            readonly summary: "Project milestones updated after setup";
            readonly credential: "legacy_token";
            readonly request: "GET /api/v4/projects/{project_id}/milestones";
            readonly inputs: readonly [{
                readonly id: "project_id";
                readonly label: "Numeric project ID";
                readonly pattern: "^[0-9]+$";
            }];
            readonly page_size_parameter: "per_page";
            readonly query: {
                readonly sort: "updated_asc";
                readonly per_page: 100;
            };
            readonly items: "";
            readonly item_id: "id";
            readonly occurred_at: {
                readonly unit: "iso";
                readonly value: "updated_at";
            };
            readonly cursor: {
                readonly parameter: "updated_after";
                readonly page_parameter: "page";
                readonly precision_ms: 1;
            };
            readonly examples: readonly [{
                readonly source: "https://docs.gitlab.com/api/milestones/#list-all-project-milestones";
                readonly inputs: {
                    readonly project_id: "5";
                };
                readonly settings: {
                    readonly host: "gitlab.com";
                };
                readonly host: "gitlab.com";
                readonly start: "2013-10-02T09:24:19Z";
                readonly body: readonly [{
                    readonly id: 12;
                    readonly updated_at: "2013-10-02T09:24:18Z";
                }];
            }];
        }];
        readonly settings: readonly [{
            readonly id: "host";
            readonly label: "GitLab host";
            readonly placeholder: "gitlab.com";
            readonly help: "The host of your GitLab: gitlab.com for GitLab.com, or the host name of your GitLab Self-Managed or GitLab Dedicated instance (your instance URL without https://).";
            readonly host: {
                readonly suffixes: readonly ["gitlab.com"];
                readonly owner_named: true;
            };
            readonly default: "gitlab.com";
        }];
    };
    readonly klaviyo: {
        readonly polls: readonly [{
            readonly id: "new_event_metadata";
            readonly summary: "Read new Klaviyo event identifiers and timestamps across the key's account. The request omits event properties and expanded profiles.";
            readonly credential: "api_key";
            readonly request: "GET /api/events";
            readonly query: {
                readonly sort: "datetime";
                readonly "fields[event]": "datetime";
                readonly "page[size]": 25;
            };
            readonly page_size_parameter: "page[size]";
            readonly items: "data";
            readonly item_id: "id";
            readonly occurred_at: {
                readonly unit: "iso";
                readonly value: "attributes.datetime";
            };
            readonly cursor: {
                readonly kind: "watermark";
                readonly parameter: "filter";
                readonly value_template: "greater-or-equal(datetime,{watermark})";
                readonly page_parameter: "page[cursor]";
                readonly precision_ms: 1;
                readonly next: {
                    readonly link_field: "links.next";
                };
            };
            readonly examples: readonly [{
                readonly source: "https://developers.klaviyo.com/en/reference/get_events";
                readonly inputs: {};
                readonly host: "a.klaviyo.com";
                readonly start: "2022-11-08T01:23:46Z";
                readonly body: {
                    readonly data: readonly [{
                        readonly type: "event";
                        readonly id: "string";
                        readonly attributes: {
                            readonly datetime: "2022-11-08T01:23:45+00:00";
                        };
                    }];
                    readonly links: {
                        readonly next: null;
                    };
                };
            }];
        }];
        readonly settings: readonly [];
    };
    readonly okta: {
        readonly polls: readonly [{
            readonly id: "group_membership_additions";
            readonly summary: "Follow additions to groups in the org System Log.";
            readonly credential: "api_token";
            readonly request: "GET /api/v1/logs";
            readonly query: {
                readonly sortOrder: "ASCENDING";
                readonly filter: "eventType eq \"group.user_membership.add\"";
                readonly limit: 10;
            };
            readonly page_size_parameter: "limit";
            readonly items: "";
            readonly item_id: "uuid";
            readonly occurred_at: {
                readonly unit: "iso";
                readonly value: "published";
            };
            readonly cursor: {
                readonly kind: "opaque";
                readonly parameter: "after";
                readonly initial_parameter: "since";
                readonly initial_unit: "iso";
                readonly stream_link_header: "link";
            };
            readonly examples: readonly [{
                readonly source: "https://developer.okta.com/docs/reference/system-log-query/";
                readonly host: "fixture-tenant.okta.com";
                readonly settings: {
                    readonly host: "fixture-tenant.okta.com";
                };
                readonly inputs: {};
                readonly start: "2026-12-07T12:00:00Z";
                readonly headers: {
                    readonly link: "<https://fixture-tenant.okta.com/api/v1/logs?limit=10&after=1765195198000_1>; rel=\"next\"";
                };
                readonly body: readonly [{
                    readonly uuid: "b1d7f173-4ce8-4b1d-af42-929778933b09";
                    readonly published: "2026-12-07T11:59:58Z";
                    readonly eventType: "group.user_membership.add";
                }];
            }];
        }];
        readonly settings: readonly [{
            readonly id: "host";
            readonly label: "Okta org domain";
            readonly placeholder: "acme.okta.com";
            readonly help: "Your org's whole Okta address, without https://. For https://acme.okta.com enter acme.okta.com. An org on okta.com, oktapreview.com or okta-emea.com can be entered. An org that reaches Okta only through a custom domain, or on another Okta domain, cannot be entered yet: Okta's pages do not say its OAuth sign-in addresses answer on a custom domain.";
            readonly host: {
                readonly suffixes: readonly ["okta.com", "oktapreview.com", "okta-emea.com"];
            };
        }];
    };
    readonly pagerduty: {
        readonly polls: readonly [{
            readonly id: "new_incidents";
            readonly summary: "Read newly created incidents visible to the connected PagerDuty account key.";
            readonly credential: "incident_read_key";
            readonly request: "GET /incidents";
            readonly query: {
                readonly sort_by: "created_at:asc,incident_number:asc";
                readonly time_zone: "UTC";
                readonly limit: 25;
            };
            readonly page_size_parameter: "limit";
            readonly items: "incidents";
            readonly item_id: "id";
            readonly occurred_at: {
                readonly value: "created_at";
                readonly unit: "iso";
            };
            readonly cursor: {
                readonly kind: "window_offset";
                readonly parameter: "since";
                readonly end_parameter: "until";
                readonly page_parameter: "offset";
                readonly precision_ms: 1000;
                readonly max_seconds: 3600;
                readonly max_records: 10000;
                readonly offset_field: "offset";
                readonly limit_field: "limit";
                readonly more_field: "more";
                readonly ordinal_field: "incident_number";
            };
            readonly examples: readonly [{
                readonly source: "https://docs.pagerduty.com/developer/api/reference/rest/incidents/list-incidents";
                readonly inputs: {};
                readonly settings: {
                    readonly host: "pagerduty.com";
                };
                readonly host: "api.pagerduty.com";
                readonly start: "2015-10-06T21:30:42Z";
                readonly max_page_size: 1;
                readonly body: {
                    readonly incidents: readonly [{
                        readonly id: "PT4KHLK";
                        readonly type: "incident";
                        readonly incident_number: 1234;
                        readonly created_at: "2015-10-06T21:30:42Z";
                    }];
                    readonly limit: 1;
                    readonly offset: 0;
                    readonly more: true;
                };
            }];
        }];
        readonly settings: readonly [{
            readonly id: "host";
            readonly label: "PagerDuty service region";
            readonly placeholder: "pagerduty.com";
            readonly pattern: "^(?:eu\\.)?pagerduty\\.com$";
            readonly help: "Enter pagerduty.com if your PagerDuty account is in the US service region, or eu.pagerduty.com if it is in the EU service region. EU-based accounts have eu in their web address, such as your-subdomain.eu.pagerduty.com.";
            readonly host: {
                readonly suffixes: readonly ["pagerduty.com", "eu.pagerduty.com"];
            };
        }];
    };
    readonly pipedrive: {
        readonly polls: readonly [{
            readonly id: "updated_deals";
            readonly summary: "Read changed, non-deleted deals visible to the Pipedrive token. Deal records can contain customer and custom field data.";
            readonly credential: "api_token";
            readonly request: "GET /api/v2/deals";
            readonly query: {
                readonly sort_by: "update_time";
                readonly sort_direction: "asc";
                readonly limit: 10;
            };
            readonly page_size_parameter: "limit";
            readonly items: "data";
            readonly item_id: "id";
            readonly occurred_at: {
                readonly unit: "iso";
                readonly value: "update_time";
            };
            readonly cursor: {
                readonly kind: "watermark";
                readonly parameter: "updated_since";
                readonly page_parameter: "cursor";
                readonly precision_ms: 1;
                readonly next: {
                    readonly token_field: "additional_data.next_cursor";
                };
            };
            readonly examples: readonly [{
                readonly source: "https://developers.pipedrive.com/docs/api/v1/openapi-v2.yaml";
                readonly inputs: {};
                readonly settings: {
                    readonly company: "mycompany";
                };
                readonly host: "mycompany.pipedrive.com";
                readonly start: "2021-01-01T00:00:01Z";
                readonly body: {
                    readonly success: true;
                    readonly data: readonly [{
                        readonly id: 1;
                        readonly title: "Deal Title";
                        readonly update_time: "2021-01-01T00:00:00Z";
                        readonly status: "open";
                    }];
                    readonly additional_data: {
                        readonly next_cursor: "eyJmaWVsZCI6ImlkIiwiZmllbGRWYWx1ZSI6Nywic29ydERpcmVjdGlvbiI6ImFzYyIsImlkIjo3fQ";
                    };
                };
            }];
        }];
        readonly settings: readonly [{
            readonly id: "company";
            readonly label: "Pipedrive company domain";
            readonly placeholder: "mycompany";
            readonly help: "The first part of your Pipedrive address. If the address is https://mycompany.pipedrive.com, enter mycompany.";
            readonly pattern: "^[A-Za-z0-9-]+$";
        }];
    };
    readonly workos: {
        readonly polls: readonly [{
            readonly id: "directory_user_changes";
            readonly summary: "Read created and updated Directory Sync users in the connected WorkOS environment.";
            readonly credential: "environment_key";
            readonly request: "GET /events";
            readonly query: {
                readonly events: "dsync.user.created,dsync.user.updated";
                readonly limit: 10;
            };
            readonly page_size_parameter: "limit";
            readonly items: "data";
            readonly item_id: "id";
            readonly occurred_at: {
                readonly unit: "iso";
                readonly value: "created_at";
            };
            readonly cursor: {
                readonly kind: "opaque";
                readonly parameter: "after";
                readonly initial_parameter: "range_start";
                readonly initial_unit: "iso";
                readonly initial_range: {
                    readonly end_parameter: "range_end";
                    readonly max_seconds: 2592000;
                    readonly lag_seconds: 5;
                };
                readonly token_field: "list_metadata.after";
                readonly token_from_item_id: true;
            };
            readonly examples: readonly [{
                readonly source: "https://workos.com/docs/reference/events.md";
                readonly inputs: {};
                readonly host: "api.workos.com";
                readonly start: "2026-12-07T12:00:00Z";
                readonly body: {
                    readonly object: "list";
                    readonly data: readonly [{
                        readonly object: "event";
                        readonly id: "event_01EHZNVPK3SFK441A1RGBFSHRT";
                        readonly event: "dsync.user.created";
                        readonly created_at: "2021-06-25T19:07:33.155Z";
                        readonly data: {
                            readonly id: "directory_user_01E1JG7J09H96KYP8HM9B0G5SJ";
                            readonly object: "directory_user";
                        };
                    }];
                    readonly list_metadata: {
                        readonly after: "event_01EHZNVPK3SFK441A1RGBFSHRT";
                    };
                };
            }];
        }];
        readonly settings: readonly [];
    };
};
