declare const _default: {
    readonly format: 1;
    readonly id: "assemblyai";
    readonly name: "AssemblyAI";
    readonly reference: {
        readonly domain: "assemblyai.com";
        readonly categories: readonly ["streaming", "communications"];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "AssemblyAI API key";
                readonly permissions: "Use a key from the intended AssemblyAI project. Hosted MCP can read full transcripts, submit paid processing and delete transcripts. Tools should be allowed for each task.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "Copy a key for the intended project from the AssemblyAI dashboard.";
                }];
            };
            readonly mcp_login: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to AssemblyAI MCP";
                readonly discover: "https://mcp.assemblyai.com/mcp";
                readonly registration: "dynamic";
                readonly permissions: "Sign in to an AssemblyAI account and approve the app. Calls can read transcripts, submit paid processing or delete transcripts under the account's permissions.";
            };
        };
        readonly surfaces: {
            readonly mcp: {
                readonly url: "https://mcp.assemblyai.com/mcp";
                readonly registration: "dynamic";
                readonly accepts: readonly [{
                    readonly credential: "mcp_login";
                }, {
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://www.assemblyai.com/docs/pre-recorded-audio/api-reference/transcripts/list"];
                readonly quote: "Add your AssemblyAI API key as the Authorization header value.";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://www.assemblyai.com/docs/pre-recorded-audio/webhooks"];
                readonly quote: "The webhook payload only contains the";
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://www.assemblyai.com/docs/mcp-server", "https://mcp.assemblyai.com/.well-known/oauth-protected-resource", "https://auth.assemblyai.com/.well-known/oauth-authorization-server"];
                readonly quote: "The REST API takes the raw key, but the MCP server returns";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.assemblyai_private_credential_receipt";
            readonly detail: "The US and EU GET /v2/transcript?limit=1 reads returned 401 anonymously. Even one result can expose the original media URL and error text. There is no account identifier on this response. A credential check that avoids transcript data remains unqualified.";
        }, {
            readonly surface: "events";
            readonly needs: "events.assemblyai_job_bound_callback";
            readonly detail: "A submit request can set webhook_url and a caller-defined authentication header. The header carries a shared token. It does not sign transcript_id or status. The callback is per transcription job and is not a separately registered subscription. Token custody and correlation to a locally authorized job remain unqualified.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.assemblyai_owner_consent_and_tool_access";
            readonly detail: "The hosted product server returned 401 with resource-bound discovery and dynamic client registration. Account consent, Bearer key access and positive tool calls remain unverified. The separate documentation-only MCP accepted an anonymous handshake.";
        }];
    };
};
export default _default;
