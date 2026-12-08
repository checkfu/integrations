declare const _default: {
    readonly format: 1;
    readonly id: "jamf";
    readonly name: "Jamf Pro";
    readonly reference: {
        readonly domain: "jamf.com";
        readonly categories: readonly ["it-service-management"];
        readonly settings: readonly [{
            readonly id: "tenant";
            readonly label: "Jamf Pro Cloud tenant";
            readonly placeholder: "my-company";
            readonly pattern: "^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?$";
            readonly help: "Use the tenant name from your Jamf Pro Cloud hostname, without the .jamfcloud.com suffix.";
        }, {
            readonly id: "building_id";
            readonly label: "Jamf Pro building ID";
            readonly placeholder: "42";
            readonly pattern: "^[1-9][0-9]*$";
            readonly help: "Use the ID of one existing Building record on this tenant.";
        }];
        readonly credentials: {
            readonly client: {
                readonly type: "client_credentials";
                readonly label: "Jamf Pro API client";
                readonly token_url: "https://{tenant}.jamfcloud.com/api/v1/oauth/token";
                readonly client_auth: "client_secret_post";
                readonly permissions: "Give the API client a role with Read Buildings for the targeted Jamf Pro tenant.";
                readonly client: {
                    readonly setup: readonly ["In Jamf Pro, create an API role with Read Buildings. Assign that role to a dedicated API client.", "Copy the client ID and generate a client secret for the selected tenant."];
                };
            };
            readonly access_token: {
                readonly type: "secret";
                readonly label: "Short-lived Jamf Pro API access token";
                readonly permissions: "The token carries the API client or user role. Read Buildings is required for the check.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Bearer access token";
                    readonly secret: true;
                    readonly help: "Exchange the client ID and secret on this tenant's OAuth token endpoint and copy the resulting access token.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://{tenant}.jamfcloud.com/api/v1";
                readonly accepts: readonly [{
                    readonly credential: "client";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {access_token}";
                    };
                }, {
                    readonly credential: "access_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /buildings/{building_id}";
                    readonly response_fields: readonly ["name"];
                };
                readonly actions: readonly [{
                    readonly name: "get_building";
                    readonly request: "GET /buildings/{building_id}";
                    readonly summary: "Read the name and address fields of the selected Jamf Pro building.";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developer.jamf.com/jamf-pro/reference/get_v1-buildings-id.md"];
                readonly quote: "Read Buildings";
            };
            readonly credentials: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developer.jamf.com/jamf-pro/docs/client-credentials", "https://developer.jamf.com/jamf-pro/reference/postoauthtoken", "https://developer.jamf.com/platform-api/reference/move-an-existing-integration-to-the-platform-api-gateway"];
                readonly quote: "/api/v1/oauth/token";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.jamf_owner_building";
            readonly detail: "Verify a token and Building read in an owner tenant with Read Buildings. Guided checks accept the manually exchanged token. Hosted exchange, self-hosted addresses and the separate Platform API gateway remain open.";
        }];
    };
};
export default _default;
