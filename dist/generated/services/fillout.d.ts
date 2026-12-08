declare const _default: {
    readonly format: 1;
    readonly id: "fillout";
    readonly name: "Fillout";
    readonly reference: {
        readonly domain: "fillout.com";
        readonly categories: readonly ["forms"];
        readonly settings: readonly [{
            readonly id: "region";
            readonly label: "Fillout data region";
            readonly default: "us";
            readonly choices: readonly [{
                readonly value: "us";
                readonly label: "US";
                readonly hosts: {
                    readonly api: "api.fillout.com";
                };
                readonly surfaces: readonly ["api"];
            }, {
                readonly value: "eu";
                readonly label: "EU";
                readonly hosts: {
                    readonly api: "eu-api.fillout.com";
                };
                readonly surfaces: readonly ["api"];
            }];
        }, {
            readonly id: "form_id";
            readonly label: "Form ID";
            readonly placeholder: "fixture-form";
            readonly pattern: "^[A-Za-z0-9_-]{1,128}$";
            readonly help: "Use the public identifier of an existing form in this organization.";
        }];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Fillout organization API key";
                readonly permissions: "The key covers all workspaces in the organization and also grants access to its Database and Build APIs. Organization admins can copy or regenerate it.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Organization API key";
                    readonly secret: true;
                    readonly help: "Open the organization’s Settings, then Developer. Choose Forms API and copy the key. Use the region shown in the API base URL.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://{region.api}/v1/api";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /forms/{form_id}";
                    readonly response_fields: readonly ["id", "questions"];
                };
                readonly actions: readonly [{
                    readonly name: "get_form_metadata";
                    readonly request: "GET /forms/{form_id}";
                    readonly summary: "Read the selected form’s questions and configuration, including calculations, URL parameters, scheduling, payments, and quiz settings when present.";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://www.fillout.com/help/fillout-rest-api.md"];
                readonly quote: "Authorization: Bearer";
            };
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://www.fillout.com/help/api-reference/get-form-metadata.md", "https://www.fillout.com/help/openapi.json"];
            };
            readonly oauth: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://www.fillout.com/help/oauth-applications.md"];
            };
            readonly events: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://www.fillout.com/help/openapi.json"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.fillout_owner_form";
            readonly detail: "Both regional metadata endpoints reject an absent Authorization header. Verify successful access to one selected form with an organization-issued credential and matching data region.";
        }, {
            readonly surface: "sign-in";
            readonly needs: "oauth.fillout_owner_client";
            readonly detail: "A hosted OAuth app requires client registration and its own authorized fixture. The catalog currently offers the organization API key.";
        }, {
            readonly surface: "events";
            readonly needs: "events.fillout_delivery_proof";
            readonly detail: "The API documents creating and deleting a form webhook. An authenticated delivery format and owner registration lifecycle remain unverified.";
        }];
    };
};
export default _default;
