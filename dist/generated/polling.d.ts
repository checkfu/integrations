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
        }];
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
        }];
    };
};
