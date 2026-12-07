export declare const polling: {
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
