declare const _default: {
    readonly name: "Upstash";
    readonly mcp: {
        readonly url: "https://mcp.upstash.com/mcp";
        readonly registration: "dynamic";
        readonly accepts: readonly [{
            readonly credential: "sign_in";
        }];
    };
    readonly credentials: {
        readonly sign_in: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in to Upstash";
            readonly permissions: "Choose a read-only grant and the intended account or team during consent.";
            readonly discover: "https://mcp.upstash.com/mcp";
            readonly registration: "dynamic";
        };
    };
    readonly settings: readonly [{
        readonly id: "endpoint";
        readonly label: "Upstash Redis REST hostname";
        readonly host: {
            readonly suffixes: readonly ["upstash.io"];
        };
        readonly pattern: "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\\.upstash\\.io$";
        readonly placeholder: "fixture.upstash.io";
        readonly help: "Copy the hostname alone from your database's HTTPS REST endpoint.";
    }];
};
export default _default;
export declare const preset: {
    readonly name: "Upstash";
    readonly mcp: {
        readonly url: "https://mcp.upstash.com/mcp";
        readonly auth: readonly ["oauth"];
    };
};
