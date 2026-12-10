declare const _default: {
    readonly format: 1;
    readonly id: "docker-hub";
    readonly name: "Docker Hub";
    readonly reference: {
        readonly domain: "docker.com";
        readonly categories: readonly ["infrastructure"];
        readonly settings: readonly [{
            readonly id: "namespace";
            readonly label: "Docker Hub namespace";
            readonly pattern: "^[a-z0-9][a-z0-9_-]{0,127}$";
            readonly placeholder: "library";
            readonly help: "Use the exact account or organization namespace that owns the selected repository.";
        }, {
            readonly id: "repository";
            readonly label: "Docker Hub repository";
            readonly pattern: "^[a-z0-9_-]{2,255}$";
            readonly placeholder: "alpine";
            readonly help: "Use the exact repository name inside the namespace. The credential check requires a private repository.";
        }];
        readonly credentials: {
            readonly access_token: {
                readonly type: "secret";
                readonly label: "Short-lived Docker Hub bearer token";
                readonly permissions: "Use the narrowest Docker Hub token permissions for the selected repository, such as read access only.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Bearer access token";
                    readonly secret: true;
                    readonly help: "Obtain the access token by exchanging a personal or organization token in Docker Hub's Create access token API.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://hub.docker.com";
                readonly accepts: readonly [{
                    readonly credential: "access_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /v2/namespaces/{namespace}/repositories/{repository}";
                    readonly require_anonymous_denial: "include_not_found";
                    readonly response_type: "object";
                    readonly expect: {
                        readonly is_private: true;
                        readonly "permissions.read": true;
                    };
                    readonly account: "{namespace}/{name}";
                    readonly examples: readonly [{
                        readonly credential: "access_token";
                        readonly settings: {
                            readonly namespace: "example-team";
                            readonly repository: "private-image";
                        };
                        readonly credential_values: {
                            readonly token: "fixture-token";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://hub.docker.com/v2/namespaces/example-team/repositories/private-image";
                        };
                        readonly auth_headers: {
                            readonly Authorization: "Bearer fixture-token";
                        };
                        readonly response: {
                            readonly body: {
                                readonly namespace: "example-team";
                                readonly name: "private-image";
                                readonly is_private: true;
                                readonly permissions: {
                                    readonly read: true;
                                };
                            };
                            readonly account: "example-team/private-image";
                        };
                        readonly refused_responses: readonly [{
                            readonly namespace: "example-team";
                            readonly name: "private-image";
                            readonly is_private: false;
                            readonly permissions: {
                                readonly read: true;
                            };
                        }, {
                            readonly namespace: "example-team";
                            readonly name: "private-image";
                            readonly is_private: true;
                            readonly permissions: {
                                readonly read: false;
                            };
                        }];
                        readonly action: "get_repository";
                    }];
                };
                readonly actions: readonly [{
                    readonly name: "get_repository";
                    readonly request: "GET /v2/namespaces/{namespace}/repositories/{repository}";
                    readonly summary: "Read the selected repository's metadata. Private repositories require explicit access.";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-10";
                readonly from: readonly ["https://docs.docker.com/reference/api/hub/latest/operations/GetRepository/", "https://docs.docker.com/docker-hub/repos/create/"];
                readonly quote: "/v2/namespaces/{namespace}/repositories/{repository}";
            };
            readonly credentials: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://docs.docker.com/reference/api/hub/latest/operations/AuthCreateAccessToken/", "https://docs.docker.com/security/access-tokens/reference/"];
                readonly quote: "short-lived access token";
            };
            readonly mcp: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://docs.docker.com/docker-hub/mcp-server/"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "mcp";
            readonly needs: "mcp.docker_hub_remote_endpoint";
            readonly detail: "Docker provides a local stdio server and an MCP Toolkit deployment. The published setup does not provide a hosted remote endpoint.";
        }, {
            readonly surface: "api";
            readonly needs: "api.owner_read_receipt";
            readonly detail: "A live protected read remains pending with an owner-provided read token and private repository. Public repository metadata does not qualify.";
        }, {
            readonly surface: "sign-in";
            readonly needs: "oauth.docker_hub_token_exchange";
            readonly detail: "A managed refresh needs Docker's JSON token exchange before a long-lived personal or organization credential can be held.";
        }];
    };
};
export default _default;
