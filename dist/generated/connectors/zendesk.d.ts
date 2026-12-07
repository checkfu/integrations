declare const _default: {
    readonly name: "Zendesk";
    readonly mcp: {
        readonly url: "https://{subdomain}.zendesk.com/mcp";
        readonly accepts: readonly [{
            readonly credential: "mcp_sign_in";
        }];
    };
    readonly credentials: {
        readonly mcp_sign_in: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in to the Zendesk MCP server (early access)";
            readonly permissions: "The tools an admin assigned to this connection under External AI in Admin Center, used as the Zendesk user who signs in, and only if that user is among the people the admin gave access to the connection. Zendesk says the tools can search, read and analyze Zendesk data and can create or update objects such as tickets and triggers. The sign-in asks for the read and write scopes the server names. This sign-in is used on the MCP server only.";
            readonly discover: "https://{subdomain}.zendesk.com/mcp";
            readonly client: {
                readonly setup: readonly ["The Zendesk MCP server is reached through Zendesk Bridge, which is in an early access program. Join the External AI EAP first.", "In Zendesk Admin Center, click Apps and integrations in the sidebar, then select APIs > OAuth clients, and click Add OAuth client. Enter a Name and leave Scopes empty. Zendesk's article names no Client kind; it has a custom agent use the client's secret, which a Confidential client has.", "Under Redirect URLs enter: {redirect_url}", "Click Save. A Secret field appears; copy its value now, because Zendesk shows it in full only once. Then click Save again.", "In Admin Center, click AI in the sidebar, then select External AI, and click Add connection. Choose Bring your own provider and click Next.", "On the Connection details page, select the OAuth client you created under Authentication, enter a Provider, a Connection name and a Description, and choose who has access. Click Next.", "On the Tools and Zendesk AI agents page, click Add tools and select the tools the agent may use. Click Next, review, and click Save.", "Open the connection's Setup tab and check that the MCP server URL under Tools is https://(your subdomain).zendesk.com/mcp, the address this connection uses.", "Copy the OAuth client's Identifier (the client ID) and Secret into the boxes below."];
            };
        };
    };
    readonly settings: readonly [{
        readonly id: "subdomain";
        readonly label: "Zendesk subdomain";
        readonly placeholder: "mondocam";
        readonly help: "The first part of your Zendesk address. If the address is https://mondocam.zendesk.com, enter mondocam. Use your Zendesk core subdomain, not a host-mapped one.";
        readonly pattern: "^[A-Za-z0-9-]+$";
    }];
};
export default _default;
export declare const preset: {
    readonly name: "Zendesk";
    readonly mcp: {
        readonly url: "https://{subdomain}.zendesk.com/mcp";
        readonly auth: readonly ["oauth"];
    };
};
