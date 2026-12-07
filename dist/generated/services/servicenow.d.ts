declare const _default: {
    readonly format: 1;
    readonly id: "servicenow";
    readonly name: "ServiceNow";
    readonly reference: {
        readonly domain: "servicenow.com";
        readonly categories: readonly ["it-service-management"];
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://{host}";
                readonly accepts: readonly [{
                    readonly credential: "oauth_app";
                }, {
                    readonly credential: "basic";
                    readonly send: {
                        readonly basic: {
                            readonly username: "{username}";
                            readonly password: "{password}";
                        };
                    };
                }];
                readonly headers: {
                    readonly Accept: "application/json";
                };
                readonly check: {
                    readonly request: "GET /api/now/table/sys_user?sysparm_limit=1";
                    readonly account: "{result.0.sys_id}";
                };
                readonly actions: readonly [{
                    readonly name: "list_users";
                    readonly request: "GET /api/now/table/sys_user";
                    readonly summary: "Retrieve multiple records from the sys_user table, the same table the connection check reads.";
                    readonly input: {
                        readonly sysparm_query: {
                            readonly type: "string";
                            readonly description: "Encoded query used to filter the result set.";
                        };
                        readonly sysparm_fields: {
                            readonly type: "string";
                            readonly description: "Comma-separated list of fields to return in the response.";
                        };
                        readonly sysparm_limit: {
                            readonly type: "number";
                            readonly description: "Maximum number of records to return.";
                        };
                    };
                }, {
                    readonly name: "list_records";
                    readonly request: "GET /api/now/table/{tableName}";
                    readonly summary: "Retrieve multiple records from the named table.";
                    readonly input: {
                        readonly sysparm_query: {
                            readonly type: "string";
                            readonly description: "Encoded query used to filter the result set.";
                        };
                        readonly sysparm_fields: {
                            readonly type: "string";
                            readonly description: "Comma-separated list of fields to return in the response.";
                        };
                        readonly sysparm_limit: {
                            readonly type: "number";
                            readonly description: "Maximum number of records to return.";
                        };
                        readonly sysparm_offset: {
                            readonly type: "number";
                            readonly description: "Starting record index for which to begin retrieving records. Use this value to paginate record retrieval.";
                        };
                        readonly sysparm_display_value: {
                            readonly type: "string";
                            readonly description: "Determines the type of data returned, either the actual values from the database or the display values of the fields.";
                            readonly enum: readonly ["true", "false", "all"];
                        };
                    };
                }, {
                    readonly name: "get_record";
                    readonly request: "GET /api/now/table/{tableName}/{sys_id}";
                    readonly summary: "Retrieve the record identified by the sys_id from the named table.";
                    readonly input: {
                        readonly sysparm_fields: {
                            readonly type: "string";
                            readonly description: "Comma-separated list of fields to return in the response.";
                        };
                        readonly sysparm_display_value: {
                            readonly type: "string";
                            readonly description: "Determines the type of data returned, either the actual values from the database or the display values of the fields.";
                            readonly enum: readonly ["true", "false", "all"];
                        };
                    };
                }];
            };
        };
        readonly settings: readonly [{
            readonly id: "host";
            readonly label: "Instance host";
            readonly placeholder: "myinstance.service-now.com";
            readonly help: "The host name of your ServiceNow instance, without https:// and without a path, such as myinstance.service-now.com or the custom domain you set up for it.";
            readonly host: {
                readonly owner_named: true;
                readonly suffixes: readonly ["service-now.com"];
            };
        }];
        readonly credentials: {
            readonly oauth_app: {
                readonly type: "oauth";
                readonly label: "Sign in with your ServiceNow OAuth app";
                readonly permissions: "Whatever the person who approves the sign-in can do through the instance's REST APIs, as that person. The app is one you register on your own instance, and the instance lets the person allow or deny access and revoke the tokens it issued.";
                readonly authorization_url: "https://{host}/oauth_auth.do";
                readonly token_url: "https://{host}/oauth_token.do";
                readonly scopes: readonly [];
                readonly client: {
                    readonly setup: readonly ["On the instance you entered above (register the application on that same instance), activate the OAuth 2.0 plugin and set the system property com.snc.platform.security.oauth.is.active to true.", "Open System OAuth, then Application Registry, click New, and click Create an OAuth API endpoint for external clients.", "Set Redirect URL to {redirect_url} and make sure Active is selected.", "Leave Client Secret blank to have the instance generate one, submit the form, then copy the Client ID and Client Secret it shows (the lock icon displays the secret)."];
                };
            };
            readonly basic: {
                readonly type: "secret";
                readonly label: "User name and password";
                readonly permissions: "Everything the instance user can do through the REST APIs, according to that user's roles. The password is sent with every request.";
                readonly fields: readonly [{
                    readonly id: "username";
                    readonly label: "User name";
                    readonly help: "The user name of an instance user that may call the REST APIs.";
                }, {
                    readonly id: "password";
                    readonly label: "Password";
                    readonly secret: true;
                    readonly help: "That user's password.";
                }];
            };
        };
        readonly sources: {
            readonly settings: {
                readonly read: "2026-11-30";
                readonly from: readonly ["https://www.servicenow.com/docs/api/khub/maps/oL66E_cwDD_tnWQYzYPRdA/topics/PtOrXooh~NtwD5GLDI6RaA/content", "https://www.servicenow.com/docs/api/khub/maps/GOfWgam_hnLy1~sy07BOkA/topics/60K~4vtRjpLbzwFE4Nk5Bg/content"];
            };
            readonly credentials: {
                readonly read: "2026-11-30";
                readonly from: readonly ["https://www.servicenow.com/docs/api/khub/maps/zZBaGIzc7EPkA0ySnMn5eg/topics/iEWwA3AJ~k5FlENWjZrU3g/content", "https://www.servicenow.com/docs/api/khub/maps/oL66E_cwDD_tnWQYzYPRdA/topics/Ylslr8U9Mt8TKYFaw0X8JQ/content", "https://www.servicenow.com/docs/api/khub/maps/zZBaGIzc7EPkA0ySnMn5eg/topics/sdN7s7eThki5zJq6LAmssA/content"];
            };
            readonly api: {
                readonly read: "2026-11-30";
                readonly from: readonly ["https://www.servicenow.com/docs/api/khub/maps/zZBaGIzc7EPkA0ySnMn5eg/topics/sdN7s7eThki5zJq6LAmssA/content", "https://www.servicenow.com/docs/api/khub/maps/zZBaGIzc7EPkA0ySnMn5eg/topics/zBcMrm_L_50lh2HSrk5mhg/content", "https://www.servicenow.com/docs/api/khub/maps/zZBaGIzc7EPkA0ySnMn5eg/topics/Lt8E1KZ6FaQmkukbog4LaA/content"];
            };
            readonly mcp: {
                readonly read: "2026-11-30";
                readonly from: readonly ["https://www.servicenow.com/docs/api/khub/maps/XRgEFx7nPN6ciT_BBIvnbg/topics/Y7MoKV0btfMX_GTIzo7_Qw/content"];
            };
            readonly events: {
                readonly read: "2026-11-30";
                readonly from: readonly ["https://www.servicenow.com/docs/api/khub/maps/sPnEbors95h6DhgBlE~f0A/topics/H0tZcIAl~P7kHehB2i56bA/content"];
            };
        };
    };
};
export default _default;
