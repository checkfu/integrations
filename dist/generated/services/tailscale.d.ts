declare const _default: {
    readonly format: 1;
    readonly id: "tailscale";
    readonly name: "Tailscale";
    readonly reference: {
        readonly domain: "tailscale.com";
        readonly categories: readonly ["infrastructure"];
        readonly credentials: {
            readonly access_token: {
                readonly type: "secret";
                readonly label: "Tailscale API access token";
                readonly permissions: "The request reads global DNS nameservers for the token's own tailnet. Use a scoped token with dns:read.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Access token";
                    readonly secret: true;
                    readonly help: "Paste a valid access token issued for the tailnet whose DNS settings you want to read.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://tailscale.com/api#tag/dns";
                readonly base_url: "https://api.tailscale.com/api/v2";
                readonly headers: {
                    readonly Accept: "application/json";
                };
                readonly accepts: readonly [{
                    readonly credential: "access_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly examples: readonly [{
                        readonly credential: "access_token";
                        readonly credential_values: {
                            readonly token: "fixture";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://api.tailscale.com/api/v2/tailnet/-/dns/nameservers";
                        };
                        readonly auth_headers: {
                            readonly Authorization: "Bearer fixture";
                        };
                        readonly response: {
                            readonly body: {
                                readonly dns: readonly [];
                            };
                            readonly account: null;
                        };
                        readonly action: "list_nameservers";
                    }];
                    readonly request: "GET /tailnet/-/dns/nameservers";
                    readonly response_fields: readonly ["dns"];
                };
                readonly actions: readonly [{
                    readonly name: "list_nameservers";
                    readonly request: "GET /tailnet/-/dns/nameservers";
                    readonly response_media_type: "application/json";
                    readonly summary: "Read global DNS nameservers in the token's tailnet.";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://tailscale.com/docs/reference/trust-credentials", "https://tailscale.com/docs/features/oauth-clients", "https://github.com/tailscale/tailscale-client-go-v2/blob/9412c90d30928a9d496f3b30a1dde0d67913b3e9/dns.go"];
            };
            readonly events: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://tailscale.com/docs/features/webhooks", "https://github.com/tailscale/tailscale/blob/main/docs/webhooks/example.go"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.tailscale_owner_dns_receipt";
            readonly detail: "Check a scoped credential in a controlled tailnet and verify the empty DNS response where no nameservers are configured.";
        }, {
            readonly surface: "events";
            readonly needs: "events.tailscale_delivery_identity";
            readonly detail: "Establish stable replay identity for members of a signed event batch and verify an owner-authorized lifecycle.";
        }];
    };
};
export default _default;
