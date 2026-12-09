declare const _default: {
    readonly name: "PlanetScale";
    readonly mcp: {
        readonly url: "https://mcp.pscale.dev/mcp/planetscale-insights-only";
        readonly registration: "dynamic";
        readonly accepts: readonly [{
            readonly credential: "insights_sign_in";
        }];
    };
    readonly credentials: {
        readonly insights_sign_in: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in to PlanetScale Insights";
            readonly discover: "https://mcp.pscale.dev/mcp/planetscale-insights-only";
            readonly registration: "dynamic";
            readonly permissions: "Sign in to PlanetScale and grant access only to the organizations, databases, and branches needed for Insights or schema recommendations. A member can grant only what their role allows. Insights can reveal database metadata and query patterns.";
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "PlanetScale";
    readonly mcp: {
        readonly url: "https://mcp.pscale.dev/mcp/planetscale-insights-only";
        readonly auth: readonly ["oauth"];
    };
};
