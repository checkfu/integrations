declare const _default: {
    readonly name: "Chroma";
    readonly mcp: {
        readonly url: "https://mcp.trychroma.com/package-search/v1";
        readonly accepts: readonly [{
            readonly credential: "package_search_key";
            readonly send: {
                readonly header: "Authorization";
                readonly value: "Bearer {token}";
            };
        }];
    };
    readonly credentials: {
        readonly package_search_key: {
            readonly type: "secret";
            readonly label: "Chroma Package Search API key";
            readonly permissions: "Use the key issued specifically for Package Search. Its tools search and retrieve code from supported public packages.";
            readonly fields: readonly [{
                readonly id: "token";
                readonly label: "Package Search API key";
                readonly secret: true;
                readonly help: "Sign in from Chroma's Package Search page, choose Get API Key, then use the key shown under Other.";
            }];
        };
    };
    readonly settings: readonly [{
        readonly id: "tenant";
        readonly label: "Chroma Cloud tenant UUID";
        readonly placeholder: "00000000-0000-4000-8000-000000000000";
        readonly pattern: "^[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$";
        readonly help: "Copy the tenant UUID from Chroma Cloud.";
    }];
};
export default _default;
export declare const preset: {
    readonly name: "Chroma";
    readonly mcp: {
        readonly url: "https://mcp.trychroma.com/package-search/v1";
        readonly auth: readonly ["bearer"];
    };
};
