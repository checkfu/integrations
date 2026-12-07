declare const _default: {
    readonly name: "Beehiiv";
    readonly mcp: {
        readonly url: "https://developers.beehiiv.com/_mcp/server";
        readonly registration: "client_id_document";
        readonly accepts: readonly [{
            readonly credential: "docs_oauth";
        }];
    };
    readonly credentials: {
        readonly docs_oauth: {
            readonly type: "oauth_discovered";
            readonly label: "Connect to Beehiiv developer documentation";
            readonly discover: "https://developers.beehiiv.com/_mcp/server";
            readonly registration: "client_id_document";
            readonly permissions: "The documentation server lists four discovery tools for searching, querying, and fetching developer documentation. Publication API credentials and scopes are separate.";
        };
    };
    readonly settings: readonly [{
        readonly id: "publication_id";
        readonly label: "Beehiiv publication ID";
        readonly placeholder: "pub_00000000-0000-4000-8000-000000000000";
        readonly pattern: "^pub_[0-9A-Fa-f-]+$";
        readonly help: "Use the prefixed publication ID for the publication that the key is scoped to.";
    }];
};
export default _default;
export declare const preset: {
    readonly name: "Beehiiv";
    readonly mcp: {
        readonly url: "https://developers.beehiiv.com/_mcp/server";
        readonly auth: readonly ["oauth"];
    };
};
