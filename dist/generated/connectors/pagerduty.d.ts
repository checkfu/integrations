declare const _default: {
    readonly name: "PagerDuty";
    readonly mcp: {
        readonly url: "https://mcp.{host}/mcp";
        readonly accepts: readonly [{
            readonly credential: "sign_in";
        }];
    };
    readonly credentials: {
        readonly sign_in: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in with PagerDuty";
            readonly permissions: "Whatever the PagerDuty user who signs in can do: PagerDuty says agents act with the permissions of that user. Scopes are those of the OAuth app registered in PagerDuty. This sign-in works on the MCP server only.";
            readonly discover: "https://mcp.{host}/mcp";
            readonly registration: "pre_registered";
            readonly client: {
                readonly setup: readonly ["Register an OAuth app in PagerDuty, following PagerDuty's OAuth Functionality page.", "Add this redirect URL to the app: {redirect_url}", "Choose the scopes the agent needs. To use the ai-agents tool group, include pd_advance.write (Scoped OAuth), or enable write access (Classic User OAuth).", "Copy the app's client ID and client secret into the boxes below."];
            };
        };
    };
    readonly settings: readonly [{
        readonly id: "host";
        readonly label: "PagerDuty service region";
        readonly placeholder: "pagerduty.com";
        readonly pattern: "^(?:eu\\.)?pagerduty\\.com$";
        readonly help: "Enter pagerduty.com if your PagerDuty account is in the US service region, or eu.pagerduty.com if it is in the EU service region. EU-based accounts have eu in their web address, such as your-subdomain.eu.pagerduty.com.";
        readonly host: {
            readonly suffixes: readonly ["pagerduty.com", "eu.pagerduty.com"];
        };
    }];
};
export default _default;
export declare const preset: {
    readonly name: "PagerDuty";
    readonly mcp: {
        readonly url: "https://mcp.{host}/mcp";
        readonly auth: readonly ["oauth"];
    };
};
