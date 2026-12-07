declare const _default: {
    readonly format: 1;
    readonly id: "wordpress-site";
    readonly name: "WordPress (self-hosted site)";
    readonly reference: {
        readonly domain: "wordpress.org";
        readonly categories: readonly ["website-builder"];
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://{host}";
                readonly accepts: readonly [{
                    readonly credential: "application_password";
                    readonly send: {
                        readonly basic: {
                            readonly username: "{username}";
                            readonly password: "{password}";
                        };
                    };
                }];
                readonly check: {
                    readonly request: "GET /wp-json/wp/v2/users/me";
                    readonly account: "{name}";
                };
            };
        };
        readonly settings: readonly [{
            readonly id: "host";
            readonly label: "Site host";
            readonly placeholder: "example.com";
            readonly help: "The host name of your WordPress site, without https:// and without a path.";
            readonly host: {
                readonly owner_named: true;
            };
        }];
        readonly credentials: {
            readonly application_password: {
                readonly type: "secret";
                readonly label: "Application password";
                readonly permissions: "Everything the WordPress user it was generated for can do through the REST API. Generated from that user's Edit User page in wp-admin, and the site must be served over https.";
                readonly fields: readonly [{
                    readonly id: "username";
                    readonly label: "WordPress username";
                    readonly help: "The username of the user the application password was generated for.";
                }, {
                    readonly id: "password";
                    readonly label: "Application password";
                    readonly secret: true;
                    readonly help: "Generated on the user's Edit User page in wp-admin (Users, then Edit User). It may be entered with or without its spaces.";
                }];
            };
        };
        readonly sources: {
            readonly settings: {
                readonly read: "2026-11-30";
                readonly from: readonly ["https://developer.wordpress.org/rest-api/using-the-rest-api/authentication/"];
            };
            readonly brand: {
                readonly read: "2026-11-30";
                readonly from: readonly ["https://wordpress.org/", "https://wordpress.org/about/logos/", "https://developer.wordpress.org/", "https://developer.wordpress.org/rest-api/"];
            };
            readonly credentials: {
                readonly read: "2026-11-30";
                readonly from: readonly ["https://developer.wordpress.org/rest-api/using-the-rest-api/authentication/", "https://make.wordpress.org/core/2020/11/05/application-passwords-integration-guide/"];
            };
            readonly api: {
                readonly read: "2026-11-30";
                readonly from: readonly ["https://developer.wordpress.org/rest-api/reference/users/", "https://developer.wordpress.org/rest-api/using-the-rest-api/authentication/"];
            };
        };
    };
};
export default _default;
