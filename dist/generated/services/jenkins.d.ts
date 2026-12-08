declare const _default: {
    readonly format: 1;
    readonly id: "jenkins";
    readonly name: "Jenkins";
    readonly reference: {
        readonly domain: "jenkins.io";
        readonly categories: readonly ["ci-cd"];
        readonly settings: readonly [{
            readonly id: "host";
            readonly label: "Jenkins server hostname";
            readonly placeholder: "ci.example.com";
            readonly host: {
                readonly owner_named: true;
            };
            readonly help: "Enter the hostname of a Jenkins installation served at the root of its own HTTPS address.";
        }];
        readonly credentials: {
            readonly api_token: {
                readonly type: "secret";
                readonly label: "Jenkins user API token";
                readonly permissions: "API authority follows the Jenkins user and its assigned permissions. Use a dedicated user with access limited to the intended controller resources.";
                readonly fields: readonly [{
                    readonly id: "user";
                    readonly label: "Jenkins user ID";
                    readonly secret: false;
                    readonly help: "Use the Jenkins username associated with the token.";
                }, {
                    readonly id: "token";
                    readonly label: "API token";
                    readonly secret: true;
                    readonly help: "Create an API token through the dedicated user's Jenkins account settings.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://{host}";
                readonly accepts: readonly [{
                    readonly credential: "api_token";
                    readonly send: {
                        readonly basic: {
                            readonly username: "{user}";
                            readonly password: "{token}";
                        };
                    };
                }];
                readonly check: {
                    readonly request: "GET /whoAmI/api/json?tree=name,authenticated,anonymous";
                    readonly account: "{name}";
                    readonly expect: {
                        readonly authenticated: true;
                        readonly anonymous: false;
                    };
                };
                readonly actions: readonly [{
                    readonly name: "get_current_user";
                    readonly request: "GET /whoAmI/api/json?tree=name,authenticated,anonymous";
                    readonly summary: "Read the current Jenkins username and authentication state from this controller.";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://www.jenkins.io/doc/book/using/remote-access-api/", "https://www.jenkins.io/doc/book/security/access-control/permissions/", "https://javadoc.jenkins.io/hudson/security/WhoAmI.html", "https://raw.githubusercontent.com/jenkinsci/jenkins/master/core/src/main/java/hudson/security/WhoAmI.java"];
            };
            readonly credentials: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://www.jenkins.io/doc/book/system-administration/authenticating-scripted-clients/"];
                readonly quote: "HTTP BASIC authentication";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.jenkins_owner_controller_token";
            readonly detail: "Verify an actual limited user token against its intended controller. Hosted entry and checks for two-field Basic credentials need separate support. The declared address covers a controller served at the root of its own HTTPS hostname.";
        }];
    };
};
export default _default;
