declare const _default: {
    readonly name: "Gravity Forms";
    readonly mcp: {
        readonly url: "https://{host}/wp-json/mcp/gravityforms";
        readonly accepts: readonly [{
            readonly credential: "app_password";
            readonly send: {
                readonly basic: {
                    readonly username: "{username}";
                    readonly password: "{password}";
                };
            };
        }];
    };
    readonly credentials: {
        readonly app_password: {
            readonly type: "secret";
            readonly label: "WordPress Application Password";
            readonly fields: readonly [{
                readonly id: "username";
                readonly label: "WordPress username";
                readonly secret: false;
            }, {
                readonly id: "password";
                readonly label: "Application Password";
                readonly secret: true;
            }];
        };
    };
    readonly settings: readonly [{
        readonly id: "host";
        readonly label: "WordPress host";
        readonly placeholder: "forms.example.org";
        readonly host: {
            readonly owner_named: true;
        };
    }, {
        readonly id: "form_id";
        readonly label: "Existing form ID";
        readonly placeholder: "1";
        readonly pattern: "^[0-9]+$";
    }];
};
export default _default;
export declare const preset: {
    readonly name: "Gravity Forms";
    readonly mcp: {
        readonly url: "https://{host}/wp-json/mcp/gravityforms";
        readonly auth: readonly [];
    };
};
