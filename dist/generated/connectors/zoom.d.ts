declare const _default: {
    readonly name: "Zoom";
    readonly mcp: {
        readonly url: "https://{region.mcp}/mcp/zoom/streamable";
        readonly accepts: readonly [{
            readonly credential: "oauth_app";
        }];
    };
    readonly credentials: {
        readonly oauth_app: {
            readonly type: "oauth";
            readonly label: "Sign in with your own Zoom app";
            readonly permissions: "Access to Zoom as the person who signs in, limited to the scopes added to the app in the Zoom App Marketplace. Zoom's authorization address carries no scope list, so what the app may do is what its Scopes page grants. This sign-in works on both the MCP server and the API.";
            readonly authorization_url: "https://zoom.us/oauth/authorize";
            readonly token_url: "https://zoom.us/oauth/token";
            readonly scopes: readonly [];
            readonly client_auth: "client_secret_basic";
            readonly refresh: {
                readonly rotates: true;
            };
            readonly client: {
                readonly setup: readonly ["In the Zoom App Marketplace, choose Develop, then Build app, choose General app and create it.", "Under Basic Information, open OAuth Information and add {redirect_url} as the OAuth redirect URL.", "Under Scopes, add the scopes for the Zoom tools and API operations the agent will use.", "Copy the app's client ID and client secret into the boxes below."];
            };
        };
    };
    readonly settings: readonly [{
        readonly id: "region";
        readonly label: "Region";
        readonly choices: readonly [{
            readonly value: "global";
            readonly label: "Global";
            readonly hosts: {
                readonly mcp: "mcp.zoom.us";
                readonly api: "api.zoom.us";
            };
        }, {
            readonly value: "au";
            readonly label: "Australia";
            readonly hosts: {
                readonly mcp: "mcp-au.zoom.us";
                readonly api: "api-au.zoom.us";
            };
        }, {
            readonly value: "ca";
            readonly label: "Canada";
            readonly hosts: {
                readonly mcp: "mcp-ca.zoom.us";
                readonly api: "api-ca.zoom.us";
            };
        }, {
            readonly value: "eu";
            readonly label: "European Union";
            readonly hosts: {
                readonly mcp: "mcp-eu.zoom.us";
                readonly api: "api-eu.zoom.us";
            };
        }, {
            readonly value: "in";
            readonly label: "India";
            readonly hosts: {
                readonly mcp: "mcp-in.zoom.us";
                readonly api: "api-in.zoom.us";
            };
        }, {
            readonly value: "sa";
            readonly label: "Saudi Arabia";
            readonly hosts: {
                readonly mcp: "mcp-sa.zoom.us";
                readonly api: "api-sa.zoom.us";
            };
        }, {
            readonly value: "sg";
            readonly label: "Singapore";
            readonly hosts: {
                readonly mcp: "mcp-sg.zoom.us";
                readonly api: "api-sg.zoom.us";
            };
        }, {
            readonly value: "us";
            readonly label: "United States";
            readonly hosts: {
                readonly mcp: "mcp-us.zoom.us";
                readonly api: "api-us.zoom.us";
            };
        }, {
            readonly value: "uk";
            readonly label: "UK";
            readonly hosts: {
                readonly api: "api-uk.zoom.us";
            };
            readonly surfaces: readonly ["api", "events"];
        }];
    }];
};
export default _default;
export declare const preset: {
    readonly name: "Zoom";
    readonly mcp: {
        readonly url: "https://{region.mcp}/mcp/zoom/streamable";
        readonly auth: readonly [];
    };
};
