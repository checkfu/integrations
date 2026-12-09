declare const _default: {
    readonly format: 1;
    readonly id: "tableau";
    readonly name: "Tableau";
    readonly reference: {
        readonly domain: "tableau.com";
        readonly categories: readonly ["analytics"];
        readonly settings: readonly [{
            readonly id: "host";
            readonly label: "Tableau Cloud pod";
            readonly placeholder: "prod-ca-a.online.tableau.com";
            readonly host: {
                readonly suffixes: readonly ["online.tableau.com"];
            };
            readonly help: "Enter the hostname of the Tableau Cloud pod where your site resides.";
        }, {
            readonly id: "site_id";
            readonly label: "Tableau site ID";
            readonly placeholder: "00000000-0000-4000-8000-000000000000";
            readonly pattern: "^[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$";
            readonly help: "Use the site ID returned by the REST API sign-in response.";
        }];
        readonly credentials: {
            readonly session_token: {
                readonly type: "secret";
                readonly label: "Tableau REST session token";
                readonly permissions: "Uses the signed-in user's project permissions on this site. JWT-backed sessions require tableau:content:read for this operation.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "REST session token";
                    readonly secret: true;
                    readonly help: "Use the credentials token returned by REST API sign-in for this site and pod.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_projects.htm";
                readonly base_url: "https://{host}/api/3.30";
                readonly headers: {
                    readonly Accept: "application/json";
                };
                readonly accepts: readonly [{
                    readonly credential: "session_token";
                    readonly send: {
                        readonly header: "X-Tableau-Auth";
                        readonly value: "{token}";
                    };
                }];
                readonly check: {
                    readonly examples: readonly [{
                        readonly credential: "session_token";
                        readonly settings: {
                            readonly host: "prod-ca-a.online.tableau.com";
                            readonly site_id: "00000000-0000-4000-8000-000000000000";
                        };
                        readonly credential_values: {
                            readonly token: "fixture";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://prod-ca-a.online.tableau.com/api/3.30/sites/00000000-0000-4000-8000-000000000000/projects?pageSize=1&pageNumber=1";
                            readonly headers: {
                                readonly Accept: "application/json";
                            };
                        };
                        readonly auth_headers: {
                            readonly "X-Tableau-Auth": "fixture";
                        };
                        readonly response: {
                            readonly body: {
                                readonly pagination: {
                                    readonly totalAvailable: "0";
                                };
                                readonly projects: {};
                            };
                            readonly account: null;
                        };
                        readonly action: "list_first_project";
                    }];
                    readonly request: "GET /sites/{site_id}/projects?pageSize=1&pageNumber=1";
                    readonly response_fields: readonly ["pagination", "projects"];
                };
                readonly actions: readonly [{
                    readonly name: "list_first_project";
                    readonly request: "GET /sites/{site_id}/projects?pageSize=1&pageNumber=1";
                    readonly response_media_type: "application/json";
                    readonly summary: "Read up to one project available to the signed-in user.";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_projects.htm", "https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_concepts_auth.htm", "https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_authentication.htm"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.tableau_owner_session_receipt";
            readonly detail: "Check an owner-authorized Cloud site including session expiry. Session issuance, refresh and Tableau Server deployments require separate qualification.";
        }];
    };
};
export default _default;
