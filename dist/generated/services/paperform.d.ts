declare const _default: {
    readonly format: 1;
    readonly id: "paperform";
    readonly name: "Paperform";
    readonly reference: {
        readonly domain: "paperform.com";
        readonly categories: readonly ["forms"];
        readonly settings: readonly [{
            readonly id: "region";
            readonly label: "Paperform API region";
            readonly help: "Select your Paperform region. Australia and Europe are secondary Enterprise regions.";
            readonly choices: readonly [{
                readonly value: "global";
                readonly label: "Global";
                readonly hosts: {
                    readonly api: "api.paperform.co";
                };
                readonly surfaces: readonly ["api"];
            }, {
                readonly value: "au";
                readonly label: "Australia (Enterprise)";
                readonly hosts: {
                    readonly api: "api.au.paperform.co";
                };
                readonly surfaces: readonly ["api"];
            }, {
                readonly value: "eu";
                readonly label: "Europe (Enterprise)";
                readonly hosts: {
                    readonly api: "api.eu.paperform.co";
                };
                readonly surfaces: readonly ["api"];
            }];
        }];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Paperform API access token";
                readonly permissions: "The read uses the Standard API, available on Pro, Business, Enterprise, and legacy Agency plans. Results are limited to forms accessible to the authorized user. The key can also access submissions and other operations granted to the user and plan. Paperform's REST authentication guide describes no form-metadata-only key scope.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API access token";
                    readonly secret: true;
                    readonly help: "Generate an API key under Account settings, Sign-in and security, Access tokens.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://paperform.readme.io/reference/listforms";
                readonly base_url: "https://{region.api}/v1";
                readonly headers: {
                    readonly Accept: "application/json";
                };
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /forms?limit=1&skip=0";
                    readonly expect: {
                        readonly status: "ok";
                        readonly limit: 1;
                        readonly skip: 0;
                    };
                    readonly response_fields: readonly ["results.forms", "total", "has_more"];
                };
                readonly actions: readonly [{
                    readonly name: "list_first_form";
                    readonly request: "GET /forms?limit=1&skip=0";
                    readonly response_media_type: "application/json";
                    readonly summary: "Read metadata for at most one form accessible to the key owner. The receipt can include ID, title, description, slugs, space ID, links, live status, tags, timestamps, account time zone, aggregate submission count, and pagination.";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://paperform.readme.io/reference/getting-started-1.md", "https://paperform.com/help/articles/whats-the-difference-between-account-settings-and-team-settings/", "https://paperform.com/help/articles/paperform-api/", "https://paperform.co/pricing/"];
                readonly quote: "\"Authorization\": \"Bearer";
            };
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://paperform.readme.io/reference/listforms", "https://paperform.readme.io/openapi/628f104209e221006e6c52fc", "https://paperform.co/help/articles/how-do-i-use-the-stepper-http-request-step/"];
                readonly quote: "This endpoint returns a list of forms that are accessible by the authorized user.";
            };
            readonly events: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://paperform.com/help/articles/how-to-use-webhooks/", "https://paperform.readme.io/reference/createformwebhook", "https://paperform.readme.io/reference/deleteformwebhook"];
                readonly quote: "Paperform webhooks support custom headers.";
            };
            readonly mcp: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://paperform.com/help/articles/how-do-i-use-paperforms-mcp/", "https://paperform.com/mcp/", "https://api.paperform.app/.well-known/oauth-protected-resource", "https://api.paperform.app/.well-known/oauth-authorization-server"];
                readonly quote: "https://api.paperform.app/mcp";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.paperform_owner_key";
            readonly detail: "The documented one-item list returned HTTP 401 with status error, error_type authentication, and message Could not authenticate without a key at all three regional hosts. The successful schema has status ok, results.forms, and pagination. An empty form list is a valid result, and form IDs identify resources. The check reports no account ID. An authorized success with an owner key remains pending. The broad vendor OpenAPI includes submissions and mutations. The named read exposes one page of form metadata without submission records or answers.";
        }, {
            readonly surface: "events";
            readonly needs: "events.paperform_unsigned_submission_delivery";
            readonly detail: "The form editor sends submission and partial_submission events with answer values and supports manually configured static headers. A shared header token does not authenticate the body or establish a trusted event ID. The Business API documents form-scoped webhook creation and ID-based deletion. Its create schema takes the URL and triggers and has no header or signing key input. A first-party signed-delivery protocol and a qualified registration remain unverified.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.paperform_forms_only_grant";
            readonly detail: "Public Streamable HTTP initialization returned 401 with matching protected-resource and issuer metadata. The OAuth issuer advertises client ID metadata documents, dynamic registration, S256 and public-client authentication method none. The scope list includes classic:forms:read and also authorizes submission reads, exports, and mutations under separate grants. Setup remains pending confirmation of a forms-metadata-only grant. The current discovered connector description cannot restrict requested scopes. No client registration, owner consent, or tool access was tested.";
        }];
    };
};
export default _default;
