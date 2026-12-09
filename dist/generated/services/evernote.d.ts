declare const _default: {
    readonly format: 1;
    readonly id: "evernote";
    readonly name: "Evernote";
    readonly reference: {
        readonly domain: "evernote.com";
        readonly categories: readonly ["productivity"];
        readonly credentials: {};
        readonly surfaces: {
            readonly api: {
                readonly type: "discovery";
                readonly url: "https://dev.evernote.com/legacy";
            };
        };
        readonly sources: {
            readonly mcp: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://dev.evernote.com/mcp", "https://dev.evernote.com/mcp/clients/any", "https://dev.evernote.com/mcp/authentication", "https://dev.evernote.com/mcp/limitations", "https://mcp.evernote.com/.well-known/oauth-protected-resource", "https://accounts.evernote.com/.well-known/oauth-authorization-server"];
                readonly quote: "Dynamic Client Registration is the only way to register a client today.";
            };
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://dev.evernote.com/legacy", "https://dev.evernote.com/legacy/doc/articles/authentication", "https://dev.evernote.com/legacy/documentation/cloud/chapters/index"];
                readonly quote: "The classic Evernote Developer API";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "mcp";
            readonly needs: "mcp.evernote_exact_resource_and_read_consent";
            readonly detail: "The documented beta Streamable HTTP server is https://mcp.evernote.com/mcp. Its anonymous 401 challenge points to a resource document whose resource is https://mcp.evernote.com, without /mcp. The issuer advertises public dynamic clients and S256. The challenged metadata does not satisfy exact resource matching. Match that resource first and verify read-only consent and a protected list of tools with an enabled Evernote account.";
        }, {
            readonly surface: "api";
            readonly needs: "api.evernote_legacy_thrift_owner_receipt";
            readonly detail: "The deprecated EDAM API uses Thrift RPC over HTTP with OAuth 1.0 for retained integrations.";
        }];
    };
};
export default _default;
