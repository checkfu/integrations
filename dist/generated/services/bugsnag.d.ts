declare const _default: {
    readonly format: 1;
    readonly id: "bugsnag";
    readonly name: "BugSnag";
    readonly reference: {
        readonly domain: "bugsnag.com";
        readonly categories: readonly ["monitoring"];
        readonly settings: readonly [{
            readonly id: "api_host";
            readonly label: "BugSnag Cloud API host";
            readonly placeholder: "api.bugsnag.com";
            readonly default: "api.bugsnag.com";
            readonly pattern: "^api\\.bugsnag\\.(?:com|smartbear\\.com)$";
            readonly help: "Use api.bugsnag.com for the BugSnag dashboard or api.bugsnag.smartbear.com for the SmartBear dashboard.";
        }, {
            readonly id: "organization_id";
            readonly label: "BugSnag organization ID";
            readonly placeholder: "000000000000000000000000";
            readonly pattern: "^[A-Za-z0-9_-]{1,64}$";
            readonly help: "Use the organization ID from the Data Access API.";
        }];
        readonly credentials: {
            readonly personal_token: {
                readonly type: "secret";
                readonly label: "BugSnag personal auth token";
                readonly permissions: "BugSnag applies the token owner's role and access rights. These calls check access to an organization and list event field metadata for one accessible project.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Personal auth token";
                    readonly secret: true;
                    readonly help: "Generate a token in My account, Personal auth tokens.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://developer.smartbear.com/bugsnag/docs/data-access";
                readonly base_url: "https://{api_host}";
                readonly accepts: readonly [{
                    readonly credential: "personal_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "token {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /organizations/{organization_id}";
                    readonly account: "{id}";
                    readonly response_fields: readonly ["id"];
                };
                readonly actions: readonly [{
                    readonly name: "list_project_event_field_metadata";
                    readonly request: "GET /projects/{project_id}/event_fields?per_page=10";
                    readonly summary: "Read the first page of up to ten event field definitions for a project.";
                    readonly input: {
                        readonly project_id: {
                            readonly type: "string";
                            readonly description: "ID of the BugSnag project accessible to the token owner.";
                            readonly required: true;
                        };
                    };
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developer.smartbear.com/bugsnag/docs/data-access-authentication", "https://docs.bugsnag.com/security/overview/"];
                readonly quote: "Personal Auth Tokens can be generated in the My account";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developer.smartbear.com/bugsnag/docs/data-access-base-server-url", "https://github.com/bugsnag/bugsnag-api-ruby/blob/master/lib/bugsnag/api/client/organizations.rb", "https://github.com/bugsnag/bugsnag-api-ruby/blob/master/lib/bugsnag/api/client/eventfields.rb"];
                readonly quote: "View an Organization";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.bugsnag_owner_organization_receipt";
            readonly detail: "The Data Access and SDK sources describe the hosted token and reads. An authenticated organization check and project event field read remain unverified. Self-hosted API domains require a separate definition.";
        }];
    };
};
export default _default;
