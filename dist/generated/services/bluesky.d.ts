declare const _default: {
    readonly format: 1;
    readonly id: "bluesky";
    readonly name: "Bluesky";
    readonly reference: {
        readonly domain: "bsky.app";
        readonly categories: readonly ["social"];
        readonly credentials: {
            readonly session_token: {
                readonly type: "secret";
                readonly label: "Bluesky hosted session access token";
                readonly permissions: "The access token inherits permissions of the session established on the Bluesky-hosted account. Catalog requests read the current identity and public repository metadata.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Access token";
                    readonly secret: true;
                    readonly help: "Use accessJwt from a session established with the Bluesky-hosted PDS. Replace it when the session expires.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://endpoints.bsky.app/";
                readonly base_url: "https://bsky.social/xrpc";
                readonly accepts: readonly [{
                    readonly credential: "session_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /com.atproto.server.getSession";
                    readonly account: "{did}";
                    readonly response_fields: readonly ["handle", "did"];
                };
                readonly actions: readonly [{
                    readonly name: "describe_account_repository";
                    readonly request: "GET /com.atproto.repo.describeRepo?repo={repo}";
                    readonly summary: "Read the handle, DID document and record collection identifiers of one accessible repository.";
                    readonly input: {
                        readonly repo: {
                            readonly type: "string";
                            readonly description: "A public Bluesky handle or AT Protocol DID.";
                            readonly required: true;
                        };
                    };
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.bsky.app/docs/tutorials/creating-a-post", "https://raw.githubusercontent.com/bluesky-social/atproto/main/lexicons/com/atproto/server/createSession.json"];
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://raw.githubusercontent.com/bluesky-social/atproto/main/lexicons/com/atproto/server/getSession.json", "https://raw.githubusercontent.com/bluesky-social/atproto/main/lexicons/com/atproto/repo/describeRepo.json"];
                readonly quote: "Get information about the current auth session. Requires auth.";
            };
            readonly oauth: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.bsky.app/blog/account-management", "https://atproto.com/specs/oauth"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.bluesky_owner_session_receipt";
            readonly detail: "The hosted repository endpoint returned metadata for the bsky.app public handle. The session check rejected an anonymous call with AuthMissing, and a live matching access token remains unverified.";
        }, {
            readonly surface: "sign-in";
            readonly needs: "oauth.bluesky_pds_discovery_and_dpop";
            readonly detail: "Interactive AT Protocol OAuth discovers the account's PDS and requires DPoP proof. This definition accepts an existing hosted session token and has no session refresh or independent PDS discovery.";
        }];
    };
};
export default _default;
