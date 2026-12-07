declare const _default: {
    readonly name: "Workable";
    readonly mcp: {
        readonly url: "https://mcp.workable.com/mcp";
        readonly registration: "dynamic";
        readonly accepts: readonly [{
            readonly credential: "mcp_sign_in";
        }];
    };
    readonly credentials: {
        readonly mcp_sign_in: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in to Workable";
            readonly discover: "https://mcp.workable.com/mcp";
            readonly registration: "dynamic";
            readonly permissions: "The hosted server offers recruitment and HR reads and writes within the signed-in user's Workable permissions. Review the consent scopes. A callback URI outside the approved list fails until Workable Support adds it.";
        };
    };
    readonly settings: readonly [{
        readonly id: "subdomain";
        readonly label: "Workable account subdomain";
        readonly pattern: "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$";
        readonly help: "Enter the account label before .workable.com without the scheme, domain, or path.";
    }];
};
export default _default;
export declare const preset: {
    readonly name: "Workable";
    readonly mcp: {
        readonly url: "https://mcp.workable.com/mcp";
        readonly auth: readonly ["oauth"];
    };
};
