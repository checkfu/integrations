declare const _default: {
    readonly format: 1;
    readonly id: "snapchat-ads";
    readonly name: "Snapchat Ads";
    readonly reference: {
        readonly domain: "snapchat.com";
        readonly categories: readonly ["marketing"];
        readonly credentials: {
            readonly marketing_token: {
                readonly type: "secret";
                readonly label: "Snapchat Marketing OAuth access token";
                readonly permissions: "Acts in the organizations and ad accounts granted to the user who authorized the Marketing API application.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Marketing OAuth access token";
                    readonly secret: true;
                    readonly help: "Obtain a fresh access token from an authorized Marketing API application using the snapchat-marketing-api scope.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://www.developers.snap.com/marketing-api/Ads-API/organizations";
                readonly base_url: "https://adsapi.snapchat.com/v1";
                readonly headers: {
                    readonly Accept: "application/json";
                };
                readonly accepts: readonly [{
                    readonly credential: "marketing_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /me/organizations";
                    readonly response_fields: readonly ["organizations"];
                    readonly expect: {
                        readonly request_status: "success";
                    };
                };
                readonly actions: readonly [{
                    readonly name: "list_organizations";
                    readonly request: "GET /me/organizations";
                    readonly summary: "List organizations the authorized Snapchat Marketing API user can access.";
                    readonly response_media_type: "application/json";
                }];
            };
        };
        readonly sources: {
            readonly key: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://www.developers.snap.com/marketing-api/Ads-API/authentication"];
            };
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://www.developers.snap.com/marketing-api/Ads-API/organizations"];
                readonly quote: "Get All Organizations";
            };
            readonly mcp: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developers.snap.com/marketing-api/Ads-MCP/Introduction", "https://developers.snap.com/marketing-api/Ads-MCP/connect-an-agent", "https://mcp.snapchat.com/.well-known/oauth-protected-resource/ads", "https://mcp.snapchat.com/.well-known/oauth-authorization-server/ads"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.snapchat_ads_owner_organizations";
            readonly detail: "Verify the authorized organization response with an owner-approved Marketing API application and current token.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.snapchat_ads_registered_client";
            readonly detail: "Snap permits only its allowlisted agent client IDs and their registered callbacks. An additional agent needs a vendor-approved client and organization approval.";
        }];
    };
};
export default _default;
